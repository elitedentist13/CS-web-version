@echo off
setlocal
cd /d "%~dp0"
echo Removing the Banana DBSWIN link for this Windows account.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-dbswin-bridge.ps1" -Uninstall
echo.
echo Exit code: %ERRORLEVEL%  (0 = OK)
pause
