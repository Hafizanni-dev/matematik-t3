param(
  [int]$Dari = 1, [int]$Hingga = 1,   # julat halaman PDF
  [int]$Width = 1400,                   # lebar imej (px)
  [double]$Q = 0.8,                     # kualiti JPEG
  [int]$Port = 9402, [string]$OutDir = ""
)
# Menukar halaman Modul PBD kepada imej pdf/halaman/pNNN.jpg supaya modul dan jawapan
# boleh dipaparkan walaupun index.html dibuka terus (file://) tanpa Live Server.
$root = Split-Path $PSScriptRoot -Parent
$outDir = if ($OutDir) { $OutDir } else { Join-Path $root 'pdf\halaman' }
New-Item -ItemType Directory -Force $outDir | Out-Null
$url = 'file:///' + ((Join-Path $PSScriptRoot 'bina-imej.html') -replace '\\', '/' -replace ' ', '%20')
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$prof = Join-Path $env:TEMP "pbd-imej-$Port"
$p = Start-Process $chrome -ArgumentList "--headless=new","--disable-gpu","--allow-file-access-from-files","--remote-debugging-port=$Port","--user-data-dir=$prof","about:blank" -PassThru
$ws = $null
for ($i = 0; $i -lt 40 -and -not $ws; $i++) {
  Start-Sleep -Milliseconds 250
  try { $ws = ((Invoke-RestMethod "http://127.0.0.1:$Port/json") | Where-Object { $_.type -eq 'page' } | Select-Object -First 1).webSocketDebuggerUrl } catch {}
}
if (-not $ws) { Write-Output "GAGAL: Chrome tidak bermula"; & taskkill /PID $p.Id /T /F 2>$null | Out-Null; exit 1 }
$c = New-Object System.Net.WebSockets.ClientWebSocket
$c.ConnectAsync([Uri]$ws, [Threading.CancellationToken]::None).Wait()
$script:id = 0
function Send($method, $params) {
  $script:id++
  $msg = @{ id = $script:id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
  $b = [Text.Encoding]::UTF8.GetBytes($msg)
  $c.SendAsync([ArraySegment[byte]]$b, 'Text', $true, [Threading.CancellationToken]::None).Wait()
  while ($true) {
    $sb = New-Object Text.StringBuilder
    do {
      $buf = New-Object byte[] 1048576
      $r = $c.ReceiveAsync([ArraySegment[byte]]$buf, [Threading.CancellationToken]::None).Result
      [void]$sb.Append([Text.Encoding]::UTF8.GetString($buf, 0, $r.Count))
    } while (-not $r.EndOfMessage)
    $o = $sb.ToString() | ConvertFrom-Json
    if ($o.id -eq $script:id) { return $o }
  }
}
try {
  [void](Send 'Page.navigate' @{ url = $url })
  $title = ''
  for ($i = 0; $i -lt 240 -and $title -notlike 'siap*' -and $title -notlike 'ralat*'; $i++) {
    Start-Sleep -Milliseconds 500
    $title = (Send 'Runtime.evaluate' @{ expression = 'document.title'; returnByValue = $true }).result.result.value
  }
  if ($title -notlike "siap*") { Write-Output "GAGAL: $title"; exit 1 }; Write-Output "PDF: $title"
  for ($n = $Dari; $n -le $Hingga; $n++) {
    $o = Send 'Runtime.evaluate' @{ expression = "render($n,$Width,$Q)"; returnByValue = $true; awaitPromise = $true }
    $data = $o.result.result.value
    if (-not $data) { Write-Output "GAGAL halaman ${n}: $($o.result.exceptionDetails.text)"; continue }
    $f = Join-Path $outDir ('p{0:000}.jpg' -f $n)
    [IO.File]::WriteAllBytes($f, [Convert]::FromBase64String($data.Substring($data.IndexOf(',') + 1)))
    Write-Output ('p{0:000}.jpg  {1:N0} KB' -f $n, ((Get-Item $f).Length / 1KB))
  }
} finally {
  try { [void](Send 'Browser.close' @{}) } catch {}
  & taskkill /PID $p.Id /T /F 2>$null | Out-Null
}

