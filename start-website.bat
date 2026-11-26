@echo off
title Iron District Launcher
set "ROOT=%~dp0"

echo ======================================================
echo 🏋️‍♂️  STARTING IRON DISTRICT FULL-STACK PLATFORM
echo ======================================================
echo.

echo [1/3] Launching Express Backend API (Port 5000)...
start "Iron District - Backend API" cmd /k "cd /d "%ROOT%backend" && npm run dev"

echo [2/3] Launching Vite Frontend Website (Port 5173)...
start "Iron District - Frontend Website" cmd /k "cd /d "%ROOT%frontend" && npm run dev"

echo [3/3] Waiting 3 seconds for startup...
timeout /t 3 /nobreak >nul

echo Opening website in your default browser...
start http://localhost:5173

echo.
echo ======================================================
echo ✓ The website is now open in your browser!
echo   Keep the two command windows open while browsing.
echo ======================================================
echo.
pause
