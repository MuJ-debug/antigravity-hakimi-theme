@echo off
chcp 65001 >nul
setlocal
set "SCRIPT_DIR=%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT_DIR%install-windows-autostart.ps1" -NoPause %*
set "EXIT_CODE=%ERRORLEVEL%"
echo.
if not "%EXIT_CODE%"=="0" (
  echo [Hakimi] 安装未完成（错误码 %EXIT_CODE%），请查看上方错误提示。
)
pause
exit /b %EXIT_CODE%
