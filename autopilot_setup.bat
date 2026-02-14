@echo off
cd /d "%~dp0"
echo STARTING_AUTOPILOT > autopilot_log.txt
echo Date: %date% %time% >> autopilot_log.txt

echo [1/4] Cleaning environment... >> autopilot_log.txt
if exist node_modules (
    rmdir /s /q node_modules
)
if exist package-lock.json (
    del package-lock.json
)

echo [2/4] Verifying Node... >> autopilot_log.txt
node -v >> autopilot_log.txt 2>&1
npm -v >> autopilot_log.txt 2>&1

echo [3/4] Installing dependencies... >> autopilot_log.txt
call npm install --no-audit --no-fund --loglevel=verbose >> autopilot_log.txt 2>&1

if %errorlevel% neq 0 (
    echo INSTALL_FAILED >> autopilot_log.txt
    exit /b 1
)

echo INSTALL_SUCCESS >> autopilot_log.txt

echo [4/4] Starting server... >> autopilot_log.txt
REM Start in background so script can exit? No, we want it running.
REM But for automation, we might want to check if it STARTS.
REM We will run build first to verify.

echo Building project... >> autopilot_log.txt
call npm run build >> autopilot_log.txt 2>&1

if %errorlevel% neq 0 (
    echo BUILD_FAILED >> autopilot_log.txt
    exit /b 1
)

echo BUILD_SUCCESS >> autopilot_log.txt
echo READY_TO_SERVE >> autopilot_log.txt

REM We won't actually run 'npm run dev' here because it blocks. 
REM We will report success and then run dev separately.
exit /b 0
