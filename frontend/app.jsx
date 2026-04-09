const { useState, useEffect, useRef } = React;

// ============================================================================
// DUMMY DATA & ASSETS
// ============================================================================
const TEST_USER = {
  name: "Alex Carter",
  email: "alex@example.com",
  role: "Frontend Developer",
  readiness: 72,
  skills: ["React", "JavaScript", "HTML/CSS", "Tailwind", "Git"],
  goals: "Become a Full-Stack Engineer",
  experience: "3 years"
};

const JOBS = [
  { id: 1, title: "Full-Stack Engineer", company: "TechCorp", match: 92, salary: "$110k - $140k", reqs: ["Node.js", "React", "MongoDB"] },
  { id: 2, title: "Frontend Lead", company: "CreativeUI", match: 88, salary: "$120k - $150k", reqs: ["React", "TypeScript", "System Design"] },
  { id: 3, title: "UI/UX Developer", company: "Designify", match: 85, salary: "$95k - $125k", reqs: ["Figma", "React", "CSS Animation"] }
];

const SKILL_GAPS = [
  { skill: "Node.js", priority: "high", level: 20 },
  { skill: "MongoDB", priority: "medium", level: 40 },
  { skill: "TypeScript", priority: "high", level: 30 },
  { skill: "System Design", priority: "low", level: 10 }
];

const COURSES = [
  { id: 1, title: "Complete Node.js Developer in 2024", platform: "Udemy", level: "Beginner", duration: "40h", icon: "🟢" },
  { id: 2, title: "System Design Interview Prep", platform: "Coursera", level: "Advanced", duration: "12h", icon: "🔴" },
  { id: 3, title: "MongoDB - The Complete Developer's Guide", platform: "Udemy", level: "Intermediate", duration: "17h", icon: "🟡" }
];

// ============================================================================
// ICONS (Simple SVGs)
// ============================================================================
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconHome = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const IconMap = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="22"></line><line x1="15" y1="3" x2="15" y2="22"></line></svg>;
const IconTarget = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>;
const IconBook = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>;
const IconMessage = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;
const IconBriefcase = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>;
const IconSettings = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;

// ============================================================================
// COMPONENTS
// ============================================================================

const Layout = ({ user, activePage, setActivePage, logout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const navItems = [
    { id: 'dashboard', icon: <IconHome />, label: 'Dashboard' },
    { id: 'path', icon: <IconMap />, label: 'Career Path' },
    { id: 'skills', icon: <IconTarget />, label: 'Skill Gap Analysis' },
    { id: 'learning', icon: <IconBook />, label: 'Learning' },
    { id: 'jobs', icon: <IconBriefcase />, label: 'Job Matching' },
    { id: 'chat', icon: <IconMessage />, label: 'AI Coach' },
    { id: 'admin', icon: <IconSettings />, label: 'Admin Panel' },
  ];

  return (
    <div className="flex h-screen w-full relative">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'sidebar-collapsed'}`}>
        <div className="sidebar-brand flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white font-display">C</div>
            <span className="font-display font-bold text-lg tracking-wide">CareerAI</span>
          </div>
        </div>
        
        <div className="sidebar-nav mt-4 flex-1">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">Menu</div>
          {navItems.map(item => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); setActivePage(item.id); }} className={`sidebar-item ${activePage === item.id ? 'active' : ''}`}>
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
        
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 mb-4 p-2 glass rounded-xl">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500"></div>
            <div>
              <div className="text-sm font-semibold">{user.name}</div>
              <div className="text-xs text-gray-400">{user.role}</div>
            </div>
          </div>
          <button onClick={logout} className="w-full text-left sidebar-item py-2 text-red-400 hover:bg-red-500/10 hover:text-red-300">
            Sign Out
          </button>
        </div>
      </aside>

      {/* Topbar */}
      <header className={`topbar w-full ${sidebarOpen ? 'md:w-[calc(100%-260px)] md:left-[260px]' : 'w-full left-0'}`}>
        <button className="btn-icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <IconMenu />
        </button>
        <div className="flex-1"></div>
        <div className="relative">
          <button className="btn-icon ring-glow relative">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
            <span className="absolute top-0 right-0 notif-dot"></span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className={`main-content flex-1 pt-20 p-6 overflow-y-auto ${!sidebarOpen ? 'sidebar-hidden' : ''}`}>
        <div className="max-w-6xl mx-auto w-full page-enter">
          {activePage === 'dashboard' && <Dashboard user={user} />}
          {activePage === 'path' && <CareerPath />}
          {activePage === 'skills' && <SkillGap />}
          {activePage === 'learning' && <Learning />}
          {activePage === 'jobs' && <Jobs />}
          {activePage === 'chat' && <AIChat />}
          {activePage === 'admin' && <AdminPanel />}
        </div>
      </main>
    </div>
  );
};

// --- Dashboard ---
const Dashboard = ({ user }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl font-display font-bold mb-2">Welcome back, <span className="gradient-text">{user.name.split(' ')[0]}</span> 👋</h1>
        <p className="text-gray-400">Here's your career progress overview.</p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="stat-card glass-card hover:card-glow-purple">
        <h3 className="text-gray-400 text-sm font-semibold uppercase mb-4">Career Readiness</h3>
        <div className="flex items-center gap-6">
          <div className="circular-progress w-20 h-20">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#a855f7" strokeWidth="3" strokeDasharray={`${user.readiness}, 100`} />
            </svg>
            <div className="score-text font-bold text-xl">{user.readiness}%</div>
          </div>
          <div>
            <div className="text-sm text-green-400 font-semibold mb-1">+4% this month</div>
            <p className="text-xs text-gray-500">You're making great progress towards Full-Stack.</p>
          </div>
        </div>
      </div>
      
      <div className="stat-card glass-card hover:card-glow-cyan">
        <h3 className="text-gray-400 text-sm font-semibold uppercase mb-4">Current Skills</h3>
        <div className="flex flex-wrap gap-2">
          {user.skills.map(skill => <span key={skill} className="skill-badge matched">{skill}</span>)}
        </div>
      </div>
      
      <div className="stat-card glass-card hover:card-glow-pink">
        <h3 className="text-gray-400 text-sm font-semibold uppercase mb-4">Upcoming Goals</h3>
        <ul className="space-y-3">
          <li className="flex items-center gap-3 text-sm"><span className="w-2 h-2 rounded-full bg-cyan-400"></span> Learn System Design</li>
          <li className="flex items-center gap-3 text-sm"><span className="w-2 h-2 rounded-full bg-purple-400"></span> Build a microservice</li>
          <li className="flex items-center gap-3 text-sm"><span className="w-2 h-2 rounded-full bg-pink-400"></span> Apply for Lead roles</li>
        </ul>
      </div>
    </div>
  </div>
);

// --- Career Path ---
const CareerPath = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-3xl font-display font-bold mb-2">Your <span className="gradient-text-blue">Career Path</span></h1>
      <p className="text-gray-400">AI-predicted roadmap to reach your goals.</p>
    </div>

    <div className="relative pl-8 pt-4 pb-4">
      <div className="timeline-line"></div>
      
      <div className="relative mb-12 flex gap-6">
        <div className="timeline-dot absolute -left-8 border-4 border-gray-900 z-10 text-xl">🚀</div>
        <div className="glass-card p-6 flex-1 hover:border-purple-500/50 transition">
          <div className="text-sm font-bold text-purple-400 mb-1">Current Role</div>
          <h3 className="text-xl font-bold mb-3">Frontend Developer</h3>
          <p className="text-sm text-gray-400">Solid foundation in UI development and React ecosystems.</p>
        </div>
      </div>

      <div className="relative mb-12 flex gap-6">
        <div className="timeline-dot absolute -left-8 border-4 border-gray-900 z-10 text-xl grayscale blur-[1px]">⚡</div>
        <div className="glass-card p-6 flex-1 opacity-80 border-cyan-500/30">
          <div className="text-sm font-bold text-cyan-400 mb-1">Next Step (3-6 Months)</div>
          <h3 className="text-xl font-bold mb-3">Full-Stack Engineer</h3>
          <p className="text-sm text-gray-400 mb-4">Requires mastery of backend technologies and databases.</p>
          <div className="flex gap-2">
            <span className="skill-badge gap">Node.js</span>
            <span className="skill-badge gap">MongoDB</span>
          </div>
        </div>
      </div>

      <div className="relative flex gap-6">
        <div className="timeline-dot absolute -left-8 border-4 border-gray-900 z-10 text-xl grayscale blur-[2px]">👑</div>
        <div className="glass-card p-6 flex-1 opacity-60 border-pink-500/30">
          <div className="text-sm font-bold text-pink-400 mb-1">Ultimate Goal (1-2 Years)</div>
          <h3 className="text-xl font-bold mb-3">Engineering Manager</h3>
          <p className="text-sm text-gray-400">Focus on system architecture and team leadership.</p>
        </div>
      </div>
    </div>
  </div>
);

// --- Skill Gap Analysis ---
const SkillGap = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-3xl font-display font-bold mb-2">Skill <span className="gradient-text">Analysis</span></h1>
      <p className="text-gray-400">Comparing your profile to Full-Stack Engineer requirements.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-6 flex items-center justify-between">
          <span>Missing Skills Overview</span>
          <span className="text-xs bg-white/10 px-2 py-1 rounded">Target: Full-Stack Engineer</span>
        </h3>
        
        <div className="space-y-6">
          {SKILL_GAPS.map(gap => (
            <div key={gap.skill}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold">{gap.skill}</span>
                <span className={`skill-badge ${gap.priority}`}>{gap.priority.toUpperCase()} Priority</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${gap.level}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
         <div className="w-48 h-48 rounded-full border-[16px] border-gray-800 relative mb-4 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
               <circle cx="50%" cy="50%" r="40%" fill="transparent" stroke="url(#gapGrad)" strokeWidth="16" strokeDasharray="140 250" />
               <defs>
                 <linearGradient id="gapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                   <stop offset="0%" stopColor="#ef4444" />
                   <stop offset="100%" stopColor="#f59e0b" />
                 </linearGradient>
               </defs>
            </svg>
            <div className="text-2xl font-bold font-display">65%</div>
         </div>
         <h4 className="font-bold text-lg">Match Score</h4>
         <p className="text-sm text-gray-400 mt-2">You need to improve Backend and Database skills to reach a 90%+ match score.</p>
      </div>
    </div>
  </div>
);

// --- Learning ---
const Learning = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-3xl font-display font-bold mb-2">Smart <span className="gradient-text-blue">Learning</span></h1>
      <p className="text-gray-400">AI-curated recommendations based on your skill gaps.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {COURSES.map(course => (
        <div key={course.id} className="glass-card flex flex-col h-full hover:card-glow-cyan overflow-hidden group">
          <div className="h-32 bg-gray-900 relative">
             <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 group-hover:scale-105 transition-transform duration-500"></div>
             <div className="absolute bottom-3 left-3 bg-black/60 px-2 py-1 rounded text-xs backdrop-blur font-semibold">
               {course.platform}
             </div>
          </div>
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="font-bold text-lg mb-2 leading-tight">{course.title}</h3>
            <div className="flex gap-3 text-xs text-gray-400 mb-4">
              <span>{course.icon} {course.level}</span>
              <span>⏳ {course.duration}</span>
            </div>
            <div className="mt-auto">
              <button className="w-full btn-primary py-2 text-sm">Start Course</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Jobs ---
const Jobs = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-3xl font-display font-bold mb-2">Job <span className="gradient-text">Matches</span></h1>
      <p className="text-gray-400">Live roles that align with your current and progressing skills.</p>
    </div>

    <div className="space-y-4">
      {JOBS.map(job => (
        <div key={job.id} className="glass-card p-6 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center hover:bg-white/5 transition">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold">{job.title}</h3>
              <span className="text-sm font-semibold text-gray-400">at {job.company}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {job.reqs.map(req => (
                <span key={req} className={`skill-badge ${TEST_USER.skills.includes(req) ? 'matched' : 'gap'}`}>{req}</span>
              ))}
            </div>
            <div className="text-sm text-green-400 font-medium font-mono">{job.salary}</div>
          </div>
          
          <div className="flex flex-col items-end gap-3 w-full md:w-auto">
             <div className="flex items-center gap-3 w-full md:w-48">
               <span className="font-display font-bold text-xl">{job.match}%</span>
               <div className="match-meter flex-1">
                 <div className={`h-full match-fill ${job.match > 90 ? 'high' : 'medium'}`} style={{ width: `${job.match}%` }}></div>
               </div>
             </div>
             <button className="btn-ghost py-2 px-6 w-full md:w-auto">Apply Now</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- AI Chat ---
const AIChat = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi Alex! I'm your Career AI coach. Ready to discuss your transition to Full-Stack Engineering?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      // Try calling the Flask backend
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.response || "I am here to help!" }]);
    } catch (err) {
      // Fallback if backend is offline
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'ai', text: "That's a great question! Based on your profile, you should prioritize learning Node.js first (Mocked Response - Backend Offline)." }]);
      }, 1500);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] glass-card overflow-hidden">
      <div className="p-4 border-b border-white/10 bg-black/20 flex justify-between items-center">
        <h2 className="font-display font-bold flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div> CareerAI Coach <span className="text-xs font-normal text-gray-500 ml-2">(Powered by Flask NLP)</span></h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col scroll-smooth">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg.role}`}>
            {msg.text}
          </div>
        ))}
        {isTyping && (
          <div className="chat-bubble ai flex items-center">
            <div className="typing-dots">
              <div className="typing-dot"></div><div className="typing-dot"></div><div className="typing-dot"></div>
            </div>
          </div>
        )}
      </div>
      
      <form onSubmit={sendMessage} className="p-4 bg-black/30 border-t border-white/5 flex gap-3">
        <input 
          type="text" 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder="Ask me anything... (e.g., 'Best backend language to learn?')"
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:bg-white/10 transition text-sm"
        />
        <button type="submit" className="btn-primary py-3 px-6 rounded-xl flex items-center justify-center p-0 w-14">
           ➔
        </button>
      </form>
    </div>
  );
};

// --- Admin ---
const AdminPanel = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-3xl font-display font-bold mb-2">Admin <span className="gradient-text-pink">Dashboard</span></h1>
      <p className="text-gray-400">Platform analytics and user management.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {[{l:'Users',v:'1,245'},{l:'Active Jobs',v:'342'},{l:'Avg Match Rate',v:'78%'},{l:'AI Queries',v:'45.2k'}].map(stat =>(
         <div key={stat.l} className="glass-card p-5 text-center">
           <div className="text-3xl font-bold mb-1">{stat.v}</div>
           <div className="text-xs text-gray-400 uppercase tracking-widest">{stat.l}</div>
         </div>
      ))}
    </div>

    <div className="glass-card p-1 overflow-hidden">
      <table className="admin-table">
        <thead>
          <tr>
            <th>User</th><th>Role</th><th>Readiness</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><div className="font-semibold">Alex Carter</div><div className="text-xs text-gray-500">alex@example.com</div></td>
            <td>Frontend Dev</td>
            <td>72%</td>
            <td><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">ACTIVE</span></td>
          </tr>
          <tr>
            <td><div className="font-semibold">Sarah Jenkins</div><div className="text-xs text-gray-500">sarah@example.com</div></td>
            <td>Data Analyst</td>
            <td>89%</td>
            <td><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">ACTIVE</span></td>
          </tr>
          <tr>
            <td><div className="font-semibold">Mike Ross</div><div className="text-xs text-gray-500">mike@example.com</div></td>
            <td>Backend Dev</td>
            <td>45%</td>
            <td><span className="bg-gray-500/20 text-gray-400 px-2 py-1 rounded text-xs font-bold">IDLE</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// --- Auth / Landing ---
const Landing = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Real backend integration hook
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: "alex@example.com", password: "password123" })
      });
      const data = await res.json();
      if (res.ok && data.user) {
        onLogin(data.user);
      } else {
        // Fallback to local user if backend is offline
        onLogin(TEST_USER);
      }
    } catch(err) {
      // Backend offline fallback
      onLogin(TEST_USER);
    }
    setLoading(false);
  };

  if (isLogin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="glass-strong p-8 w-full max-w-md rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-green-500"></div>
          <h2 className="text-3xl font-display font-bold text-center mb-8">Welcome Back</h2>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
              <input type="email" defaultValue="alex@example.com" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-500 transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
              <input type="password" defaultValue="password123" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-500 transition" />
            </div>
            <button type="submit" className="w-full btn-primary py-3 mt-4" disabled={loading}>
              {loading ? 'Connecting to Backend...' : 'Sign In to Dashboard'}
            </button>
          </form>
          <div className="text-center mt-6 text-sm text-gray-400">
            Don't have an account? <button onClick={() => setIsLogin(false)} className="text-cyan-400 hover:text-cyan-300 font-bold">Sign up</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center relative z-10">
       <div className="hero-glow"></div>
       <div className="mb-4 inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm font-semibold backdrop-blur-md">
         <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span> Platform v2.0 Live
       </div>
       <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight mb-6 mt-4">
         AI-Powered <br/> <span className="gradient-text">Career Growth</span> Starts Here
       </h1>
       <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
         Navigate your professional path with intelligence. Get personalized recommendations, identify skill gaps, and achieve your goals with an AI mentor.
       </p>
       
       <div className="flex gap-4">
         <button className="btn-primary !px-8 !py-4 text-lg shadow-[0_0_40px_rgba(124,58,237,0.4)]" onClick={() => setIsLogin(true)}>Get Started</button>
         <button className="btn-ghost !px-8 !py-4 text-lg">Learn More</button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 w-full max-w-5xl">
         <div className="feature-card">
           <div className="feature-icon">🎯</div>
           <h3 className="font-bold text-xl mb-2">Smart Analysis</h3>
           <p className="text-sm text-gray-400">AI compares your profile against thousands of job descriptions.</p>
         </div>
         <div className="feature-card border-purple-500/30">
           <div className="feature-icon">🛣️</div>
           <h3 className="font-bold text-xl mb-2">Career Maps</h3>
           <p className="text-sm text-gray-400">Visualize your promotion path point-by-point to your dream role.</p>
         </div>
         <div className="feature-card">
           <div className="feature-icon">🤖</div>
           <h3 className="font-bold text-xl mb-2">24/7 AI Coach</h3>
           <p className="text-sm text-gray-400">Chat with an intelligent assistant to guide your learning.</p>
         </div>
       </div>
    </div>
  );
};


// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
const App = () => {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <>
      <div className="stars-bg">
         {Array.from({length: 50}).map((_, i) => (
           <div key={`star${i}`} className="star" style={{
             left: `${Math.random()*100}%`,
             top: `${Math.random()*100}%`,
             width: `${Math.random()*3}px`,
             height: `${Math.random()*3}px`,
             '--dur': `${2+Math.random()*4}s`,
             '--del': `${Math.random()*2}s`
           }}></div>
         ))}
      </div>
      <div className="nebula" style={{ top: '10%', left: '10%', width: '400px', height: '400px', background: 'rgba(124,58,237,0.15)' }}></div>
      <div className="nebula" style={{ bottom: '10%', right: '10%', width: '500px', height: '500px', background: 'rgba(6,182,212,0.1)' }}></div>
      
      {!user ? (
        <Landing onLogin={(u) => { setUser(u); setActivePage('dashboard'); }} />
      ) : (
        <Layout user={user} activePage={activePage} setActivePage={setActivePage} logout={() => setUser(null)} />
      )}
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
