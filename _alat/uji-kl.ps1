param(
  [int]$Unit = 1,          # unit Kuizlah (js/7N-kuiz-langsung-unitN.js)
  [string]$Out = '',       # folder untuk tangkapan skrin setiap soalan (pilihan)
  [string]$Soalan = '',    # cth. '1,4,7' (nombor soalan, mula 1) untuk tangkap skrin soalan tertentu sahaja
  [switch]$Jawab,          # tangkap juga skrin selepas menjawab dengan betul (maklum balas)
  [int]$Port = 9700,       # port DevTools (unik bagi setiap pengguna serentak)
  [int]$Width = 412,       # lebar skrin telefon
  [int]$Modul = 1          # modul Kuizlah (1–5)
)
# Ujian Kuizlah tanpa kepala: sahkan data, jawab setiap soalan dengan kunci (mesti BETUL) dan dengan jawapan salah
# (mesti SALAH), laporkan ralat konsol, dan (jika -Out) tangkap skrin setiap soalan pada lebar telefon.
# Contoh: powershell -ExecutionPolicy Bypass -File _alat\uji-kl.ps1 -Unit 3 -Out C:\tmp\u3 -Port 9703
. "$PSScriptRoot\cdp.ps1"
$root = Split-Path $PSScriptRoot -Parent
$url = (ConvertTo-FileUrl (Join-Path $root 'langsung.html')) + "?pratonton=$Unit&modul=$Modul"
Start-Cdp $Port $Width 900
try {
  [void](Send-Cdp 'Runtime.enable'); [void](Send-Cdp 'Log.enable')
  [void](Send-Cdp 'Emulation.setDeviceMetricsOverride' @{ width = $Width; height = 900; deviceScaleFactor = 1; mobile = $true })
  [void](Send-Cdp 'Page.navigate' @{ url = $url })
  $ok = $false
  for ($i = 0; $i -lt 80; $i++) { Start-Sleep -Milliseconds 250; if ((Get-CdpValue "document.readyState==='complete'&&!!(window.QUIZ&&QUIZ.__uji)") -eq $true) { $ok = $true; break } }
  if (-not $ok) { Write-Output 'GAGAL: halaman tidak dimuatkan'; return }
  [void](Get-CdpValue "sessionStorage.clear();QUIZ.__uji.reset();1")
  Wait-Cdp 500
  $v = Get-CdpValue "JSON.stringify(QUIZ.__uji.validate())"
  Write-Output "SAHKAN: $v"
  $r = Get-CdpValue @"
(()=>{const U=QUIZ.__uji,out=[];U.Q.forEach((q,i)=>{try{
  U.reset();U.isi(i,U.keyAnswer(q));const a=U.semak();
  U.reset();const w=U.wrongAnswer(q);U.isi(i,w);const b=U.semak();
  if(a!==1)out.push('S'+(i+1)+' kunci dinilai SALAH');if(b!==0)out.push('S'+(i+1)+' jawapan salah dinilai '+(b===1?'BETUL':'tidak lengkap')+' '+JSON.stringify(w));
}catch(e){out.push('S'+(i+1)+' RALAT '+e.message);}});U.reset();U.goto(0);return out.length?out.join('\n'):'Semua '+U.Q.length+' soalan: kunci BETUL, jawapan salah SALAH.';})()
"@
  Write-Output "JAWAB: $r"
  if ($Out) {
    New-Item -ItemType Directory -Force $Out | Out-Null
    $n = [int](Get-CdpValue "QUIZ.__uji.Q.length")
    $want = if ($Soalan) { $Soalan -split ',' | ForEach-Object { [int]$_ } } else { 1..$n }
    foreach ($k in $want) {
      $i = $k - 1
      [void](Get-CdpValue "QUIZ.__uji.reset();QUIZ.__uji.goto($i);window.scrollTo(0,0);1"); Wait-Cdp 350
      $h = [int](Get-CdpValue "Math.ceil(document.documentElement.scrollHeight)")
      Save-CdpShot (Join-Path $Out ('s{0:D2}.png' -f $k)) @{ x = 0; y = 0; width = $Width; height = $h; scale = 1 }
      if ($Jawab) {
        [void](Get-CdpValue "QUIZ.__uji.isi($i,QUIZ.__uji.keyAnswer(QUIZ.__uji.Q[$i]));QUIZ.__uji.semak();window.scrollTo(0,0);1"); Wait-Cdp 350
        $h = [int](Get-CdpValue "Math.ceil(document.documentElement.scrollHeight)")
        Save-CdpShot (Join-Path $Out ('s{0:D2}-jawab.png' -f $k)) @{ x = 0; y = 0; width = $Width; height = $h; scale = 1 }
      }
    }
    [void](Get-CdpValue "QUIZ.__uji.reset();1")
    Write-Output "SHOT $Out ($($want.Count) soalan)"
  }
  $ev = @($script:EVENTS | Select-Object -Unique | Where-Object { $_ -notmatch 'ERR_FILE_NOT_FOUND|kuiz-langsung-unit\d\.js|fonts\.g' })
  if ($ev.Count) { Write-Output '--- RALAT KONSOL ---'; $ev | ForEach-Object { Write-Output $_ } } else { Write-Output 'Tiada ralat konsol.' }
} finally { Stop-Cdp }
