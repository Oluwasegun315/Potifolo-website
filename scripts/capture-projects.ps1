# Captures project screenshots with headless Microsoft Edge.
# Edge writes the PNG but often does not exit, so we poll for the file and then kill the process.
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File scripts/capture-projects.ps1 [-Only name,name] [-Mobile] [-Desktop]
param([string[]]$Only, [switch]$Mobile, [switch]$Desktop)

$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root "public\projects"
if (-not $Mobile -and -not $Desktop) { $Mobile = $true; $Desktop = $true }

$sites = [ordered]@{
  "repforge"                 = "https://oluwasegun-reforge.vercel.app/"
  "oluwasegun-clothing-hub"  = "https://oluwasegun-clothing-hub-h1n7.vercel.app/"
  "ace-navigator"            = "https://ace-navigator.vercel.app/"
  "plo-edge"                 = "https://plo-edge.vercel.app/"
  "mavin-poker-bot"          = "https://mavin-poker-bot.vercel.app/"
  "cineverse-stream"         = "https://cineverse-stream.vercel.app/"
  "shadow-heist"             = "https://shadow-heist-orpin.vercel.app/"
}

function Shoot($url, $name, $size) {
  $tmp = Join-Path $env:TEMP ("cap-" + [guid]::NewGuid().ToString("N") + ".png")
  $profile = Join-Path $env:TEMP ("edge-cap-" + [guid]::NewGuid().ToString("N"))
  $p = Start-Process -FilePath $edge -PassThru -ArgumentList @(
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
    "--user-data-dir=`"$profile`"", "--window-size=$size", "--virtual-time-budget=20000",
    "--screenshot=`"$tmp`"", $url
  )
  $deadline = (Get-Date).AddSeconds(100)
  $lastSize = -1
  while ((Get-Date) -lt $deadline) {
    Start-Sleep -Seconds 2
    if (Test-Path $tmp) {
      $len = (Get-Item $tmp).Length
      if ($len -gt 0 -and $len -eq $lastSize) { break }
      $lastSize = $len
    }
  }
  Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" |
    Where-Object { $_.CommandLine -like "*$profile*" } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Start-Sleep -Milliseconds 500
  if ((Test-Path $tmp) -and (Get-Item $tmp).Length -gt 0) {
    Move-Item $tmp (Join-Path $out "$name.png") -Force
    Write-Output "ok   $name ($lastSize bytes)"
  } else {
    Write-Output "FAIL $name"
  }
  Remove-Item $profile -Recurse -Force -ErrorAction SilentlyContinue
}

foreach ($name in $sites.Keys) {
  if ($Only -and ($Only -notcontains $name)) { continue }
  if ($Desktop -and $name -ne "oluwasegun-clothing-hub") { Shoot $sites[$name] $name "1440,900" }
  if ($Mobile) { Shoot $sites[$name] "$name-mobile" "390,844" }
}
Write-Output "DONE"
