@echo off
title CareerPath AI - Backend Server
echo Starting CareerPath AI Backend on http://127.0.0.1:8000 (and LAN on port 8000) ...
cd /d "%~dp0"
set PYTHONPATH=backend
if exist "backend\venv\Scripts\python.exe" (
    "backend\venv\Scripts\python.exe" -m uvicorn app.main:app --host 0.0.0.0 --port 8000
) else (
    uvicorn app.main:app --host 0.0.0.0 --port 8000
)
pause
