param(
  [switch]$WithShortcut,
  [switch]$ShortcutOnly,
  [switch]$NoPause
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

function Test-LaunchedByExplorer {
  if ($NoPause -or -not [Environment]::UserInteractive) { return $false }
  try {
    if ([Console]::IsInputRedirected) { return $false }
    $me = Get-CimInstance Win32_Process -Filter ("ProcessId=" + $PID) -ErrorAction SilentlyContinue
    if (-not $me -or -not $me.ParentProcessId) { return $false }
    $parent = Get-CimInstance Win32_Process -Filter ("ProcessId=" + $me.ParentProcessId) -ErrorAction SilentlyContinue
    return ($parent -and $parent.Name -ieq "explorer.exe")
  } catch {
    return $false
  }
}

$ShouldPauseOnExit = Test-LaunchedByExplorer
$ExitCode = 0

try {
  $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
  $SilentVbs = Join-Path $ScriptDir "start-windows-silent.vbs"
  if (-not (Test-Path -LiteralPath $SilentVbs -PathType Leaf)) {
    throw "未找到静默启动脚本: $SilentVbs"
  }

  # Clear Mark-of-the-Web (Zone.Identifier) on extracted GitHub release scripts so wscript/PowerShell won't silently block them.
  try {
    Get-ChildItem -LiteralPath $ScriptDir -File -ErrorAction SilentlyContinue |
      Where-Object { $_.Extension -in @(".ps1", ".vbs", ".bat", ".mjs", ".js", ".cs") } |
      ForEach-Object {
        try { Unblock-File -LiteralPath $_.FullName -ErrorAction SilentlyContinue } catch {}
      }
  } catch {}

  $WscriptExe = Join-Path $env:SystemRoot "System32\wscript.exe"
  if (-not (Test-Path -LiteralPath $WscriptExe -PathType Leaf)) {
    $WscriptExe = "wscript.exe"
  }
  $Wsh = New-Object -ComObject WScript.Shell

  $StartupDir = [Environment]::GetFolderPath("Startup")
  if ([string]::IsNullOrWhiteSpace($StartupDir)) {
    throw "无法获取 Windows 启动目录 (Startup)。"
  }
  if (-not (Test-Path -LiteralPath $StartupDir -PathType Container)) {
    New-Item -ItemType Directory -Path $StartupDir -Force | Out-Null
  }
  $StartupLnk = Join-Path $StartupDir "Antigravity Hakimi Theme.lnk"

  # 1. Windows Startup shortcut (skip or remove when -ShortcutOnly is specified for zero background autostart)
  if ($ShortcutOnly) {
    if (Test-Path -LiteralPath $StartupLnk) {
      Remove-Item -LiteralPath $StartupLnk -Force -ErrorAction SilentlyContinue
      Write-Host "[Hakimi] 已移除开机自启快捷方式（按需启动模式）" -ForegroundColor Yellow
    }
  } else {
    try {
      $sc1 = $Wsh.CreateShortcut($StartupLnk)
      $sc1.TargetPath = $WscriptExe
      $sc1.Arguments = "//B //Nologo `"$SilentVbs`" -CompanionOnly"
      $sc1.WorkingDirectory = $ScriptDir
      $sc1.Description = "Antigravity Hakimi Theme & Pet Companion"
      $sc1.Save()
      if (-not (Test-Path -LiteralPath $StartupLnk -PathType Leaf)) {
        throw "快捷方式未生成，可能被安全软件拦截。"
      }
      Write-Host "[Hakimi] 已安装 Windows 开机静默自启: $StartupLnk" -ForegroundColor Green
    } catch {
      throw "写入开机自启快捷方式失败 ($StartupLnk): $($_.Exception.Message)`n如安装了 360 / 火绒 / Windows Defender 受控文件夹保护，请放行后重试。"
    }
  }

  # 2. Desktop shortcut policy (parity with macOS single-icon mode):
  #    Default autostart mode avoids creating a second duplicate Antigravity icon on Desktop
  #    and cleans up any legacy duplicate "Antigravity (哈基米主题).lnk" shortcut.
  #    Clicking the original Antigravity icon auto-attaches the theme via loop-companion's autoAttachTheme watchdog.
  $DesktopDirs = New-Object System.Collections.Generic.List[string]
  $primaryDesktop = [Environment]::GetFolderPath("Desktop")
  if (-not [string]::IsNullOrWhiteSpace($primaryDesktop)) { $DesktopDirs.Add($primaryDesktop) }
  $fallbackDesktop = Join-Path $env:USERPROFILE "Desktop"
  if (-not [string]::IsNullOrWhiteSpace($fallbackDesktop) -and -not ($DesktopDirs -contains $fallbackDesktop)) {
    $DesktopDirs.Add($fallbackDesktop)
  }

  $CreateDesktopShortcut = $ShortcutOnly -or $WithShortcut
  if ($CreateDesktopShortcut) {
    $DesktopDir = if ($DesktopDirs.Count -gt 0) { $DesktopDirs[0] } else { $fallbackDesktop }
    if (-not (Test-Path -LiteralPath $DesktopDir -PathType Container)) {
      throw "未找到桌面目录: $DesktopDir"
    }
    $DesktopLnk = Join-Path $DesktopDir "Antigravity (哈基米主题).lnk"
    try {
      $sc2 = $Wsh.CreateShortcut($DesktopLnk)
      $sc2.TargetPath = $WscriptExe
      $sc2.Arguments = "//B //Nologo `"$SilentVbs`""
      $sc2.WorkingDirectory = $ScriptDir
      $sc2.Description = "一键同时启动 Antigravity、4K 动态壁纸与哈基米桌宠"

      # Use Antigravity.exe icon if installed in standard path or ANTIGRAVITY_BIN
      $IconCandidates = @(
        $env:ANTIGRAVITY_BIN,
        ([Environment]::GetEnvironmentVariable("ANTIGRAVITY_BIN", "User")),
        (Join-Path $env:LOCALAPPDATA "Programs\Antigravity\Antigravity.exe"),
        (Join-Path $env:LOCALAPPDATA "Antigravity\Antigravity.exe"),
        (Join-Path $env:ProgramFiles "Antigravity\Antigravity.exe")
      )
      foreach ($cand in $IconCandidates) {
        if ($cand -and (Test-Path -LiteralPath $cand -PathType Leaf)) {
          $sc2.IconLocation = "$cand,0"
          break
        }
      }
      $sc2.Save()
      Write-Host "[Hakimi] 已创建桌面一键主题快捷方式: $DesktopLnk" -ForegroundColor Green
    } catch {
      throw "创建桌面快捷方式失败 ($DesktopLnk): $($_.Exception.Message)`n如开启了安全软件桌面保护，请放行后重试。"
    }
  } else {
    # Single-icon default: clean up legacy duplicate shortcut so Desktop only keeps the native Antigravity icon.
    foreach ($dir in $DesktopDirs) {
      $legacyDesktopLnk = Join-Path $dir "Antigravity (哈基米主题).lnk"
      if (Test-Path -LiteralPath $legacyDesktopLnk -PathType Leaf) {
        try {
          Remove-Item -LiteralPath $legacyDesktopLnk -Force
          Write-Host "[Hakimi] 已清理旧版重复桌面图标: $legacyDesktopLnk" -ForegroundColor Yellow
        } catch {
          Write-Host "[Hakimi] 提示: 未能自动删除旧桌面图标 ($legacyDesktopLnk)，可手动删除。" -ForegroundColor Yellow
        }
      }
    }
  }

  if ($ShortcutOnly) {
    Write-Host "[Hakimi] 完成！已配置为无开机自启、按需启动模式：双击桌面快捷方式即可同时启动 Antigravity 与哈基米主题（建议在桌宠设置中开启「随 Antigravity 退出自动关闭」）。" -ForegroundColor Cyan
  } else {
    Write-Host "[Hakimi] 正在立即启动后台服务..." -ForegroundColor Cyan
    $global:LASTEXITCODE = 0
    & (Join-Path $ScriptDir "start-windows.ps1") -CompanionOnly
    if ($LASTEXITCODE -ne 0) {
      throw "后台服务启动失败（退出码 $LASTEXITCODE），请确认已安装 Node.js 22+ 并查看 companion.err.log。"
    }
    if ($WithShortcut) {
      Write-Host "[Hakimi] 完成！已安装开机静默自启并创建桌面主题快捷方式。" -ForegroundColor Cyan
    } else {
      Write-Host "[Hakimi] 完成！以后直接点击原版 Antigravity 图标启动即可，后台会自动挂载 4K 动态主题与哈基米桌宠（不会在桌面产生重复图标）。" -ForegroundColor Cyan
    }
  }
} catch {
  $ExitCode = 1
  Write-Host ("[ERROR] " + $_.Exception.Message) -ForegroundColor Red
} finally {
  if ($ShouldPauseOnExit) {
    Write-Host ""
    try { Read-Host "按回车键关闭窗口" | Out-Null } catch {}
  }
}

exit $ExitCode
