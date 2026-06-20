@echo off
echo Starting AI Career Future Navigator...

:: Start FastAPI Backend
start cmd /k "echo Starting FastAPI Backend... && cd backend && .venv\Scripts\activate.bat && python -m uvicorn app.main:app --reload --port 8000"

:: Start Next.js Frontend (forces Webpack compiler to prevent Turbopack path errors)
start cmd /k "echo Starting Next.js Frontend... && cd frontend && npx next dev --webpack"

echo Both servers are starting up.
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:8000
echo Press any key to exit this script container (servers will remain running).
pause
