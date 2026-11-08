@echo off
title CareerPath AI - Frontend Server
echo Starting CareerPath AI Frontend on http://127.0.0.1:5173 ...
cd /d "%~dp0frontend"

if exist "%LOCALAPPDATA%\ms-playwright-go\1.57.0\node.exe" (
    "%LOCALAPPDATA%\ms-playwright-go\1.57.0\node.exe" node_modules\vite\bin\vite.js --host 127.0.0.1 --port 5173
) else (
    npm run dev
)
pause
