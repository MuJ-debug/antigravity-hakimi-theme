@echo off
setlocal DisableDelayedExpansion
chcp 65001 >nul
if exist "%~dp0stop-windows.ps1" (
  powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0stop-windows.ps1"
  exit /b
)

rem Compatibility with incomplete updates. Pass paths as data, even if they contain apostrophes.
set "HAKIMI_STOP_DIR=%~dp0"
powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop'; $dir=$env:HAKIMI_STOP_DIR; $ts=[DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds();" ^
  "[IO.File]::WriteAllText((Join-Path $dir '.companion-shutdown'),(@{ts=$ts;reason='stop-windows-bat'} | ConvertTo-Json -Compress));" ^
  "$js=[regex]::Escape((Join-Path $dir 'loop-companion.mjs')); $exe=Join-Path $dir 'floating-pet-win.exe';" ^
  "Get-CimInstance Win32_Process -Filter 'Name=''node.exe''' | Where-Object { ([string]$_.CommandLine).Replace('/','\') -match ('^\s*(?:[\x22][^\x22]+[\x22]|\S+)\s+[\x22]?'+$js+'[\x22]?(?:\s|$)') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue };" ^
  "Get-Process -Name 'floating-pet-win' -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $exe } | Stop-Process -Force -ErrorAction SilentlyContinue; exit 0"
