$port = 8000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Server running at http://localhost:$port/"
Write-Host "Press Ctrl+C to stop."

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $path = $request.RawUrl -replace '\?.*', ''
        if ($path -eq "/") { $path = "/index.html" }
        
        # Security: prevent directory traversal
        if ($path -match "\.\.") {
            $response.StatusCode = 403
            $response.OutputStream.Close()
            continue
        }

        $localPath = Join-Path -Path $PWD -ChildPath $path.TrimStart('/')
        
        if (Test-Path $localPath -PathType Leaf) {
            $content = [System.IO.File]::ReadAllBytes($localPath)
            $response.ContentLength64 = $content.Length
            
            if ($localPath.EndsWith(".html")) { $response.ContentType = "text/html" }
            elseif ($localPath.EndsWith(".js") -or $localPath.EndsWith(".jsx")) { $response.ContentType = "application/javascript" }
            elseif ($localPath.EndsWith(".css")) { $response.ContentType = "text/css" }
            elseif ($localPath.EndsWith(".svg")) { $response.ContentType = "image/svg+xml" }
            
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            $response.StatusCode = 404
        }
        $response.OutputStream.Close()
    }
}
finally {
    $listener.Stop()
}
