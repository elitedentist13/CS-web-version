@echo off
setlocal
cd /d "%~dp0"
echo Installing the Banana DBSWIN link for this Windows account.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-dbswin-bridge.ps1"
echo.
echo Exit code: %ERRORLEVEL%  (0 = OK)
pause
