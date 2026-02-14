@echo off
cd /d "%~dp0"
title Ved Skin & Dental Clinic - Fix Website
color 0e

echo ==========================================
echo   Ved Skin & Dental Clinic - Repair Tool
echo ==========================================
echo.
echo This script will fix the missing dependencies.
echo.

echo [1/3] cleaning up old files...
if exist node_modules (
    rmdir /s /q node_modules
)
if exist package-lock.json (
    del package-lock.json
)

echo.
echo [2/3] Installing dependencies fresh...
echo       (This may take 3-5 minutes. Please wait.)
echo.

call npm install
if %errorlevel% neq 0 (
    color 0C
    echo.
    echo [ERROR] Installation failed again.
    echo Please check your internet connection.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Fixed! Dependencies installed.
echo.

echo [3/3] Starting website...
echo       Open http://localhost:3000 when ready.
echo.

call npm run dev
pause
