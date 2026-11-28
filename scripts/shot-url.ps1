# Screenshot any URL with headless Edge: scripts/shot-url.ps1 -Url http://localhost:3000 -Out shot.png -Size 1440,900
param([string]$Url, [string]$Out, [string]$Size = "1440,900", [int]$Budget = 8000)
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$profile = Join-Path $env:TEMP ("edge-cap-" + [guid]::NewGuid().ToString("N"))
if (Test-Path $Out) { Remove-Item $Out -Force }
Start-Process -FilePath $edge -ArgumentList @(
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
  "--user-data-dir=`"$profile`"", "--window-size=$Size", "--virtual-time-budget=$Budget",
  "--screenshot=`"$Out`"", $Url
) | Out-Null
$deadline = (Get-Date).AddSeconds(90); $last = -1
while ((Get-Date) -lt $deadline) {
  Start-Sleep -Seconds 2
  if (Test-Path $Out) { $len = (Get-Item $Out).Length; if ($len -gt 0 -and $len -eq $last) { break }; $last = $len }
}
Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" |
  Where-Object { $_.CommandLine -like "*$profile*" } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Remove-Item $profile -Recurse -Force -ErrorAction SilentlyContinue
"done $Out exists=$(Test-Path $Out)"
