param([string]$Root,[string]$Pola,[string]$Out,[int]$Port=9600,[switch]$Gambar,[int]$Lajur=4,[string]$Tema='light')
. "$Root\_alat\cdp.ps1"
$js=@'
(()=>{window.print=()=>{};document.getElementById('print').click();document.documentElement.setAttribute('data-theme','TEMA');
document.querySelectorAll('details').forEach(d=>d.open=true);
const st=document.createElement('style');st.textContent='html,body{height:auto!important;overflow:visible!important}.bar,.hint{display:none!important}.stage{position:static!important;display:block!important}.deck{transform:none!important;width:auto!important;height:auto!important;display:grid!important;grid-template-columns:repeat(LAJUR,1280px);gap:30px;zoom:.375}.slide{position:relative!important;inset:auto!important;width:1280px;height:720px;opacity:1!important;visibility:visible!important;transform:none!important}.slide *{animation:none!important;transition:none!important}.lk{opacity:1!important;transform:none!important}';
document.head.append(st);
const o=[];document.querySelectorAll('.slide').forEach((s,i)=>{const r=s.getBoundingClientRect(),k=r.width/1280;let bad=0;s.querySelectorAll('*').forEach(e=>{if(e.closest('.hint'))return;const b=e.getBoundingClientRect();if(b.width&&b.height){const m=Math.max((b.bottom-r.bottom)/k+6,(b.right-r.right)/k+6,(r.left-b.left)/k);if(m>bad)bad=m;}});if(bad>0.5)o.push((i+1)+' '+s.dataset.title+' ('+Math.round(bad)+'px)');});
return JSON.stringify({n:document.querySelectorAll('.slide').length,h:Math.ceil(document.getElementById('deck').getBoundingClientRect().bottom),o:o});})()
'@
$js=$js.Replace('LAJUR',"$Lajur").Replace('TEMA',$Tema)
Start-Cdp $Port 1970 1500
try{[void](Send-Cdp 'Runtime.enable');[void](Send-Cdp 'Log.enable')
 Get-ChildItem "$Root\slaid" -Filter $Pola|ForEach-Object{$n=$_.BaseName
  [void](Send-Cdp 'Page.navigate' @{url=(ConvertTo-FileUrl $_.FullName)})
  for($i=0;$i -lt 80;$i++){Start-Sleep -Milliseconds 120;if((Get-CdpValue "document.readyState==='complete'&&location.href.includes('$n.')&&document.fonts.status==='loaded'") -eq $true){break}}
  Start-Sleep -Milliseconds 200
  $r=Get-CdpValue $js|ConvertFrom-Json
  if($r.o.Count){Write-Output ("LIMPAH $n : "+($r.o -join '; '))}
  if($Gambar){[void](Send-Cdp 'Emulation.setDeviceMetricsOverride' @{width=1970;height=[int]$r.h+10;deviceScaleFactor=1;mobile=$false});Start-Sleep -Milliseconds 250;Save-CdpShot "$Out\$n.png"}
 }
 $ev=@($script:EVENTS|Select-Object -Unique);if($ev.Count){Write-Output '--- RALAT ---';$ev}else{Write-Output 'Tiada ralat konsol.'}
}finally{Stop-Cdp}
