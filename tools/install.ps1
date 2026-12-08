# Packs dist/ into %LOCALAPPDATA%\BetternCM\plugins\amll-lyrics.plugin.
#
#   powershell -ExecutionPolicy Bypass -File tools\install.ps1
#
# The payload extracts every *.plugin file into plugins_runtime\<slug> at boot
# and runs <slug>'s startup_script.js in the renderer, so the archive name has to
# match the manifest slug.

param(
    [string]$DataPath = "$env:LOCALAPPDATA\BetternCM"
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $PSScriptRoot
$bundle = Join-Path $root 'dist\startup_script.js'
if (-not (Test-Path $bundle)) {
    throw "dist\startup_script.js is missing - run 'npm run build' first"
}

$manifest = Join-Path $root 'plugin\manifest.json'
$slug = (Get-Content $manifest -Raw | ConvertFrom-Json).slug
if (-not $slug) {
    throw 'plugin\manifest.json has no slug'
}

$pluginsDir = Join-Path $DataPath 'plugins'
New-Item -ItemType Directory -Path $pluginsDir -Force | Out-Null

$stage = Join-Path $env:TEMP "amll-lyrics-stage-$PID"
Remove-Item $stage -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path $stage -Force | Out-Null
Get-ChildItem (Join-Path $root 'dist') -File | Copy-Item -Destination $stage

# The framework JSON.parses every plugins_runtime\*\manifest.json at boot. A UTF-8
# BOM makes that throw "Unexpected token ﻿ in JSON at position 0", the plugin never
# enters the registry, and it silently disappears from the manager's plugin list -
# so the staged manifest is always written back out without one.
$manifestText = [System.IO.File]::ReadAllText($manifest).TrimStart([char]0xFEFF)
[System.IO.File]::WriteAllText(
    (Join-Path $stage 'manifest.json'),
    $manifestText,
    (New-Object System.Text.UTF8Encoding($false)))

$target = Join-Path $pluginsDir "$slug.plugin"
Remove-Item $target -Force -ErrorAction SilentlyContinue
[System.IO.Compression.ZipFile]::CreateFromDirectory(
    $stage, $target, [System.IO.Compression.CompressionLevel]::Optimal, $false)
Remove-Item $stage -Recurse -Force

# A stale extraction would keep running the old script.
Remove-Item (Join-Path $DataPath "plugins_runtime\$slug") -Recurse -Force -ErrorAction SilentlyContinue

$disableList = Join-Path $DataPath 'disable_list.txt'
if (Test-Path $disableList) {
    $content = Get-Content $disableList -Raw -ErrorAction SilentlyContinue
    if ($content -and $content.Trim().Length -gt 0) {
        Set-Content -Path $disableList -Value '' -NoNewline -Encoding ASCII
    }
}

"installed ${slug}.plugin ($((Get-Item $target).Length) bytes)"
