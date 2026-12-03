param(
  [string]$Fail = 'unit1.html',  # fail dalam folder slaid\
  [int]$Slaid = 1,               # nombor slaid (1-based)
  [int]$Langkah = 0,             # bilangan tekanan → (langkah dalam slaid itu)
  [string]$Out = '',             # fail PNG
  [int]$Port = 9470,
  [string]$Tema = 'light',
  [int]$Width = 1400, [int]$Height = 860,
  [int]$WaitMs = 1200
)
# Tangkapan skrin satu slaid + semakan ralat konsol dan limpahan kandungan.
# Contoh: powershell -ExecutionPolicy Bypass -File _alat\slaid.ps1 -Fail unit2.html -Slaid 3 -Langkah 4 -Out C:\tmp\s3.png
. "$PSScriptRoot\cdp.ps1"
$root = Split-Path $PSScriptRoot -Parent
$url = (ConvertTo-FileUrl (Join-Path $root "slaid\$Fail")) + "#$Slaid"
Start-Cdp $Port $Width $Height
try {
  [void](Send-Cdp 'Runtime.enable'); [void](Send-Cdp 'Log.enable')
  [void](Send-Cdp 'Page.navigate' @{ url = $url })
  for ($i = 0; $i -lt 60; $i++) { Start-Sleep -Milliseconds 250; if ((Get-CdpValue "document.readyState==='complete'") -eq $true) { break } }
  [void](Get-CdpValue "document.documentElement.setAttribute('data-theme','$Tema');1")
  Wait-Cdp 500
  if ($Langkah -gt 0) { [void](Get-CdpValue "(()=>{for(let i=0;i<$Langkah;i++)dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));return 1})()") }
  Wait-Cdp $WaitMs
  Write-Output ('SLAID: ' + (Get-CdpValue "document.getElementById('pos').textContent+' | '+document.getElementById('ttl').textContent"))
  # slaid yang kandungannya melimpah keluar daripada kotak 1280×720
  Write-Output ('LIMPAH: ' + (Get-CdpValue "(()=>{const o=[];document.querySelectorAll('.slide').forEach((s,i)=>{const r=s.getBoundingClientRect(),k=r.width/1280;let bad=0;s.querySelectorAll('*').forEach(e=>{if(e.closest('.hint'))return;const b=e.getBoundingClientRect();if(b.width&&b.height&&(b.bottom>r.bottom-6*k||b.right>r.right-6*k||b.left<r.left))bad=1;});if(bad)o.push(i+1);});return o.length?o.join(', '):'tiada'})()"))
  if ($Out) { Save-CdpShot $Out; Write-Output "SHOT $Out" }
  $ev = @($script:EVENTS | Select-Object -Unique)
  if ($ev.Count) { Write-Output '--- RALAT KONSOL ---'; $ev | ForEach-Object { Write-Output $_ } } else { Write-Output 'Tiada ralat konsol.' }
} finally { Stop-Cdp }
