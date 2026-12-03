param(
  [int]$Unit = 1,             # unit untuk dibuka (index.html#unitN)
  [string]$Scene = '',        # kunci simulasi untuk dipaparkan (pilihan)
  [string]$Opt = '{}',        # pilihan simulasi (JSON), cth. '{"mode":"cpr"}'
  [int]$Soalan = -1,          # indeks soalan (0-based) untuk dipaparkan (pilihan)
  [string]$Out = '',          # fail PNG tangkapan skrin (pilihan)
  [int]$Port = 9450,          # port DevTools (unik bagi setiap pengguna serentak)
  [int]$Width = 1400, [int]$Height = 900,
  [int]$WaitMs = 2500,        # masa menunggu selepas memaparkan simulasi
  [string]$Js = '',           # JavaScript tambahan selepas aktiviti dipapar (cth. klik Langkah 3 kali); hasil dicetak
  [string]$Tema = ''          # 'light' / 'dark' untuk memaksa tema
)
# Ujian tanpa kepala: buka aplikasi, sahkan data soalan unit, laporkan ralat konsol, tangkap skrin.
# Contoh: powershell -ExecutionPolicy Bypass -File _alat\uji.ps1 -Unit 2 -Scene u2mesin -Out C:\tmp\b3.png -Port 9453
. "$PSScriptRoot\cdp.ps1"
$root = Split-Path $PSScriptRoot -Parent
$url = (ConvertTo-FileUrl (Join-Path $root 'index.html')) + "#unit$Unit"
$validate = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'sahkan.js'))
Start-Cdp $Port $Width $Height
try {
  [void](Send-Cdp 'Runtime.enable'); [void](Send-Cdp 'Log.enable')
  [void](Send-Cdp 'Page.navigate' @{ url = $url })
  $ok = $false
  for ($i = 0; $i -lt 80; $i++) { Start-Sleep -Milliseconds 250; if ((Get-CdpValue "document.readyState==='complete'&&!!window.__META") -eq $true) { $ok = $true; break } }
  if (-not $ok) { Write-Output 'GAGAL: halaman tidak dimuatkan' }
  Wait-Cdp 1200
  Write-Output ('UNIT AKTIF: ' + (Get-CdpValue 'window.__META&&window.__META.ch'))
  Write-Output (Get-CdpValue $validate)
  if ($Soalan -ge 0) { [void](Get-CdpValue "(()=>{const b=document.querySelector('.nc[data-i=`"$Soalan`"]');b&&b.click();return 1})()"); Wait-Cdp 600 }
  if ($Scene) {
    $r = Get-CdpValue "(()=>{try{SIM.show('$Scene',$Opt,true);return 'SCENE OK $Scene'}catch(e){return 'SCENE ERROR ${Scene}: '+e.stack}})()"
    Write-Output $r
  }
  if ($Tema) { [void](Get-CdpValue "document.documentElement.setAttribute('data-theme','$Tema');1") }
  if ($Js) { $jr = Get-CdpValue "(async()=>{try{const r=await (async()=>{$Js})();return 'JS OK '+(r===undefined?'':JSON.stringify(r))}catch(e){return 'JS ERROR '+e.stack}})()" -Await ; Write-Output $jr }
  Wait-Cdp $WaitMs
  if ($Out) { Save-CdpShot $Out; Write-Output "SHOT $Out" }
  $ev = @($script:EVENTS | Select-Object -Unique | Where-Object { -not ($_ -match 'ERR_FILE_NOT_FOUND' -and $_ -notmatch "unit$Unit\.js") })
  if ($ev.Count) { Write-Output '--- RALAT KONSOL ---'; $ev | ForEach-Object { Write-Output $_ } } else { Write-Output 'Tiada ralat konsol.' }
} finally { Stop-Cdp }
