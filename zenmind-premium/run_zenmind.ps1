Write-Host "--- ZenMind AI Premium: Initialization ---" -ForegroundColor Cyan

# 1. Check for API Key
if ($env:GROQ_API_KEY -eq $null -and -not (Test-Path "backend\.env")) {
    Write-Host "[!] Warning: GROQ_API_KEY not found. Please create a .env file in the backend folder." -ForegroundColor Yellow
}

# 2. Initialize Database
Write-Host "[*] Initializing Database..." -ForegroundColor Green
cd backend
python init_db.py

# 3. Start Backend
Write-Host "[*] Starting ZenMind Backend on http://localhost:8000" -ForegroundColor Green
Write-Host "[*] Press Ctrl+C to stop." -ForegroundColor Gray
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
