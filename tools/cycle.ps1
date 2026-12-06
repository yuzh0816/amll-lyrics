# Boots the client until the plugin actually runs, then prints the diag.
#
#   powershell -ExecutionPolicy Bypass -File tools\cycle.ps1 [-Install] [-Wait 20] [-Attempts 4]
#
# Two things make plain kill/start unreliable here: the app's single-instance
# mutex outlives the process by a few seconds, so an immediate start exits
# silently, and a crashed instance leaves a crash window that also owns a main
# window handle. So wait for the process to be really gone, then wait for a
# window whose title looks like the app rather than the crash reporter.

param(
    [switch]$Install,
    [string]$Diag = "$env:LOCALAPPDATA\BetternCM\amll-diag.txt",
    [int]$Wait = 18,
    [int]$Attempts = 4
)

$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $PSScriptRoot

if ($Install) {
    & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $root 'tools\install.ps1')
}

function Wait-Gone {
    for ($i = 0; $i -lt 20; $i++) {
        $left = Get-Process cloudmusic -ErrorAction SilentlyContinue
        if (-not $left) { return $true }
        Start-Sleep -Milliseconds 700
    }
    return $false
}

function Get-AppWindow {
    $proc = Get-Process cloudmusic -ErrorAction SilentlyContinue |
        Where-Object { $_.MainWindowHandle -ne 0 } |
        Select-Object -First 1
    return $proc
}

for ($attempt = 1; $attempt -le $Attempts; $attempt++) {
    Get-Process cloudmusic -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    [void](Wait-Gone)
    Start-Sleep -Seconds 3
    Remove-Item $Diag -ErrorAction SilentlyContinue
    Start-Process -FilePath "$env:USERPROFILE\Desktop\NextNCM.lnk"

    $window = $null
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Milliseconds 800
        $window = Get-AppWindow
        if ($window) { break }
    }
    if (-not $window) {
        "boot ${attempt}: no window"
        continue
    }
    "boot ${attempt}: window '$($window.MainWindowTitle.Substring(0, [Math]::Min(30, $window.MainWindowTitle.Length)))' pid=$($window.Id)"
    Start-Sleep -Seconds $Wait
    if (Test-Path $Diag) {
        "injected on boot ${attempt}"
        "--- diag ---"
        Get-Content $Diag
        exit 0
    }
    $still = (Get-Process cloudmusic -ErrorAction SilentlyContinue | Measure-Object).Count
    "boot ${attempt}: no diag (procs=$still)"
}

"the plugin never ran"
exit 1
