param(
  [int]$Page,                 # halaman PDF
  [string]$Out,               # fail PNG output
  [int]$Port = 9470,          # port DevTools (unik bagi setiap pengguna serentak)
  [int]$Width = 1200,         # lebar render (px)
  [double]$Y0 = 0, [double]$Y1 = 1,   # julat pecahan tinggi untuk dipotong
  [double]$X0 = 0, [double]$X1 = 1,   # julat pecahan lebar untuk dipotong
  [switch]$NoGrid, [switch]$NoAns
)
# Tangkapan halaman modul bersama grid 1% dan jawapan (tanpa pelayan; guna file://).
# Contoh: powershell -ExecutionPolicy Bypass -File _alat\shot.ps1 -Page 20 -Out C:\tmp\p20.png -Y0 .4 -Y1 .7
. "$PSScriptRoot\cdp.ps1"
$g = if ($NoGrid) { 0 } else { 1 }; $a = if ($NoAns) { 0 } else { 1 }
$url = (ConvertTo-FileUrl (Join-Path $PSScriptRoot 'semak.html')) + "?p=$Page&w=$Width&grid=$g&ans=$a"
Start-Cdp $Port $Width 1000
try {
  [void](Send-Cdp 'Page.navigate' @{ url = $url })
  $title = ''
  for ($i = 0; $i -lt 120; $i++) { Start-Sleep -Milliseconds 250; $title = Get-CdpValue 'document.title'; if ($title -like 'siap*' -or $title -like 'ralat*') { break } }
  if ($title -notlike 'siap*') { Write-Output "GAGAL: $title" }
  else {
    Start-Sleep -Milliseconds 300
    $H = [int]($title -replace 'siap ', '')
    $clip = @{ x = [math]::Round($X0 * $Width); y = [math]::Round($Y0 * $H); width = [math]::Round(($X1 - $X0) * $Width); height = [math]::Round(($Y1 - $Y0) * $H); scale = 1 }
    Save-CdpShot $Out $clip
    Write-Output "OK $Out (halaman $Page, tinggi $H px)"
  }
} finally { Stop-Cdp }
