from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta
import random

app = Flask(__name__)
# Enable CORS for all routes (to allow React frontend on different port)
CORS(app)

# Dummy Secret Key for JWT
app.config['SECRET_KEY'] = 'super-secret-careerai-key'

# =============================================================================
# MOCK DATABASE (MongoDB Schema Simulation)
# =============================================================================
USERS_DB = {
    "alex@example.com": {
        "id": "u123",
        "name": "Alex Carter",
        "email": "alex@example.com",
        "password": "password123", # In production, use hashed passwords!
        "skills": ["React", "JavaScript", "HTML/CSS", "Tailwind", "Git"],
        "goals": "Become a Full-Stack Engineer",
        "experience": "3 years",
        "role": "Frontend Developer",
        "readiness": 72
    }
}

JOBS_DB = [
    { "id": 1, "title": "Full-Stack Engineer", "company": "TechCorp", "salary": "$110k - $140k", "reqs": ["Node.js", "React", "MongoDB"] },
    { "id": 2, "title": "Frontend Lead", "company": "CreativeUI", "salary": "$120k - $150k", "reqs": ["React", "TypeScript", "System Design"] },
    { "id": 3, "title": "UI/UX Developer", "company": "Designify", "salary": "$95k - $125k", "reqs": ["Figma", "React", "CSS Animation"] }
]

COURSES_DB = [
    { "id": 1, "title": "Complete Node.js Developer in 2024", "platform": "Udemy", "level": "Beginner", "duration": "40h" },
    { "id": 2, "title": "System Design Interview Prep", "platform": "Coursera", "level": "Advanced", "duration": "12h" }
]

# =============================================================================
# ROUTES
# =============================================================================

@app.route('/api/auth/login', methods=['POST'])
def login():
    """Authenticate User and generate Mock JWT"""
    data = request.json
    email = data.get('email')
    password = data.get('password')

    user = USERS_DB.get(email)
    if user and user['password'] == password:
        # Mock JWT Token
        token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_token"
        
        # Remove password from response
        user_data = user.copy()
        del user_data['password']
        
        return jsonify({"message": "Login successful", "token": token, "user": user_data}), 200
    
    return jsonify({"error": "Invalid credentials"}), 401

@app.route('/api/user/profile', methods=['GET'])
def get_profile():
    # In real app, extract Email from JWT Bearer token
    email = request.args.get('email', 'alex@example.com')
    user = USERS_DB.get(email)
    if not user:
        return jsonify({"error": "User not found"}), 404
        
    user_data = user.copy()
    del user_data['password']
    return jsonify(user_data), 200

@app.route('/api/recommendations/jobs', methods=['POST'])
def recommend_jobs():
    """Simple Recommendation Engine"""
    user_skills = set(request.json.get('skills', []))
    
    recommendations = []
    for job in JOBS_DB:
        job_reqs = set(job['reqs'])
        # Simple Jaccard/Overlap logic
        intersection = user_skills.intersection(job_reqs)
        match_percentage = int((len(intersection) / len(job_reqs)) * 100) if job_reqs else 0
        
        # Add random variance for simulation realism
        if match_percentage == 0:
            match_percentage = random.randint(20, 50)
        else:
            match_percentage = min(100, match_percentage + random.randint(5, 15))
            
        rec = job.copy()
        rec['match'] = match_percentage
        recommendations.append(rec)
        
    # Sort by match descending
    recommendations.sort(key=lambda x: x['match'], reverse=True)
    return jsonify({"jobs": recommendations}), 200

@app.route('/api/skills/gap', methods=['POST'])
def skill_gap_analysis():
    """Skill Gap Analysis Logic"""
    user_skills = set(request.json.get('skills', []))
    target_role = request.json.get('target_role', 'Full-Stack Engineer')
    
    # Mock required skills for target role
    target_skills = {"Node.js": "high", "MongoDB": "medium", "React": "high", "Docker": "medium", "System Design": "low"}
    
    gaps = []
    for skill, priority in target_skills.items():
        if skill not in user_skills:
            gaps.append({
                "skill": skill,
                "priority": priority,
                "level": random.randint(10, 40) # simulated current knowledge level
            })
            
    return jsonify({"gaps": gaps, "target": target_role}), 200

@app.route('/api/chat', methods=['POST'])
def ai_chat():
    """NLP Chat Simulation"""
    query = request.json.get('message', '').lower()
    
    if "backend" in query or "node" in query:
        response = "Node.js is an excellent choice for a React developer transitioning to backend. It allows you to use JavaScript everywhere!"
    elif "salary" in query or "pay" in query:
        response = "Based on market data, transitioning from Frontend Developer to Full-Stack Engineer can increase your salary by 20-30%."
    elif "react" in query:
        response = "You have a strong React foundation! To advance, consider looking into Next.js or React Server Components for full-stack capabilities."
    else:
        response = "That's an interesting question. Based on your goal to become a Full-Stack Engineer, I'd suggest focusing on bridging your current frontend skills with server-side logic."
        
    return jsonify({"response": response}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
