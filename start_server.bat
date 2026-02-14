@echo off
cd /d "%~dp0"
title Ved Skin & Dental Clinic - Setup
color 0F

echo ==========================================
echo   Ved Skin & Dental Clinic - Setup Script
echo ==========================================
echo.

REM Check for Node.js
echo [1/3] Checking environment...
node -v > nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo.
    echo [ERROR] Node.js is not installed or not in your PATH.
    echo Please install Node.js (LTS version) from: https://nodejs.org/
    echo After installing, restart your computer and run this script again.
    pause
    exit /b 1
)
echo Node.js detected.

REM Install dependencies
echo.
echo [2/3] Installing dependencies...
echo       (This may take 1-2 minutes. Please wait.)
echo.
call npm install
if %errorlevel% neq 0 (
    color 0C
    echo.
    echo [ERROR] 'npm install' failed.
    echo Please check your internet connection.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Dependencies installed!
echo.

REM Start server
echo [3/3] Starting development server...
echo.
echo Please open your browser to: http://localhost:3000
echo (Press Ctrl+C to stop the server)
echo.

call npm run dev
pause
