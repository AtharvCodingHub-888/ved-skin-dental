@echo off
cd /d "%~dp0"
echo Starting installation at %date% %time% > infrastructure_log.txt
echo Node version: >> infrastructure_log.txt
node -v >> infrastructure_log.txt 2>&1
echo NPM version: >> infrastructure_log.txt
npm -v >> infrastructure_log.txt 2>&1

echo Attempting npm install...
npm install --no-audit --prefer-offline --verbose > npm_install_verbose.log 2>&1

if %errorlevel% neq 0 (
    echo INSTALL_FAILED >> infrastructure_log.txt
) else (
    echo INSTALL_SUCCESS >> infrastructure_log.txt
)
echo Done at %date% %time% >> infrastructure_log.txt
