param(
  [switch]$PetOnly,
  [ValidateRange(1, 65535)][int]$Port = 19829,
  [ValidateSet("stop-windows-bat", "script-restart", "uninstall")][string]$Reason = "stop-windows-bat"
)

$ErrorActionPreference = "Stop"
$CompanionJs = Join-Path $PSScriptRoot "loop-companion.mjs"
$PetExe = Join-Path $PSScriptRoot "floating-pet-win.exe"

function Test-HakimiProcess($proc) {
  $cmd = ([string]$proc.CommandLine).Replace('/', '\')
  if ($proc.Name -eq "floating-pet-win.exe") {
    if ($proc.ExecutablePath -ne $PetExe) { return $false }
    if (-not $PetOnly) { return $true }
    return ($cmd -match ('(?:^|\s)"?--port"?\s+"?' + $Port + '"?(?:\s|$)'))
  }
  # Match the script argument itself. Editors, diagnostic commands and other installs
  # can all mention loop-companion.mjs elsewhere in their command line.
  if ($PetOnly -or $proc.Name -ne "node.exe") { return $false }
  return ($cmd -match ('^\s*(?:"[^"]+"|[^\s"]+)\s+(?:--\s+)?"?' +
    [regex]::Escape($CompanionJs) + '"?(?:\s|$)'))
}

function Stop-HakimiProcess([string]$name) {
  foreach ($proc in Get-CimInstance Win32_Process -Filter "Name='$name'") {
    if (-not (Test-HakimiProcess $proc)) { continue }
    $target = Get-Process -Id $proc.ProcessId -ErrorAction SilentlyContinue
    if (-not $target -or $target.ProcessName + ".exe" -ne $name) { continue }
    try {
      Stop-Process -InputObject $target -Force
      if (-not $target.WaitForExit(2000)) { throw "Timed out stopping PID=$($target.Id)" }
      Write-Host "Stopped Hakimi $name PID=$($target.Id)"
    } catch {
      if (-not $target.HasExited) { throw }
    } finally {
      $target.Dispose()
    }
  }
}

if (-not $PetOnly) {
  # Stop the parent first so its watcher cannot respawn the pet mid-shutdown.
  $marker = @{ ts = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds(); reason = $Reason }
  [IO.File]::WriteAllText((Join-Path $PSScriptRoot ".companion-shutdown"),
    ($marker | ConvertTo-Json -Compress) + "`n", [Text.UTF8Encoding]::new($false))
  Stop-HakimiProcess "node.exe"
}
Stop-HakimiProcess "floating-pet-win.exe"
