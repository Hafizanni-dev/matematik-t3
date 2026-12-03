# Pembantu Chrome DevTools Protocol (dikongsi oleh shot.ps1 dan uji.ps1). Dot-source: . "$PSScriptRoot\cdp.ps1"
$script:chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$script:EVENTS = New-Object System.Collections.ArrayList
function Start-Cdp([int]$Port, [int]$W = 1400, [int]$H = 900) {
  $prof = Join-Path $env:TEMP "sains-t4-cdp-$Port"
  $script:proc = Start-Process $script:chrome -ArgumentList "--headless=new", "--disable-gpu", "--enable-unsafe-swiftshader", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=$W,$H", "--remote-debugging-port=$Port", "--user-data-dir=$prof", "--disk-cache-size=1", "about:blank" -PassThru
  $ws = $null
  for ($i = 0; $i -lt 60 -and -not $ws; $i++) {
    Start-Sleep -Milliseconds 250
    try { $ws = ((Invoke-RestMethod "http://127.0.0.1:$Port/json") | Where-Object { $_.type -eq 'page' } | Select-Object -First 1).webSocketDebuggerUrl } catch {}
  }
  if (-not $ws) { throw "Chrome tidak bermula pada port $Port" }
  $script:c = New-Object System.Net.WebSockets.ClientWebSocket
  $script:c.ConnectAsync([Uri]$ws, [Threading.CancellationToken]::None).Wait()
  $script:id = 0
}
function Send-Cdp($method, $params = @{}) {
  $script:id++
  $msg = @{ id = $script:id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
  $b = [Text.Encoding]::UTF8.GetBytes($msg)
  $script:c.SendAsync([ArraySegment[byte]]$b, 'Text', $true, [Threading.CancellationToken]::None).Wait()
  while ($true) {
    $sb = New-Object Text.StringBuilder
    do {
      $buf = New-Object byte[] 1048576
      $r = $script:c.ReceiveAsync([ArraySegment[byte]]$buf, [Threading.CancellationToken]::None).Result
      [void]$sb.Append([Text.Encoding]::UTF8.GetString($buf, 0, $r.Count))
    } while (-not $r.EndOfMessage)
    $o = $sb.ToString() | ConvertFrom-Json
    if ($o.id -eq $script:id) { return $o }
    if ($o.method -eq 'Runtime.exceptionThrown') { [void]$script:EVENTS.Add('EXCEPTION: ' + $o.params.exceptionDetails.exception.description + ' @' + $o.params.exceptionDetails.url + ':' + $o.params.exceptionDetails.lineNumber) }
    elseif ($o.method -eq 'Runtime.consoleAPICalled' -and ($o.params.type -eq 'error' -or $o.params.type -eq 'warning')) { [void]$script:EVENTS.Add('CONSOLE ' + $o.params.type + ': ' + (($o.params.args | ForEach-Object { if ($_.value) { $_.value } else { $_.description } }) -join ' ')) }
    elseif ($o.method -eq 'Log.entryAdded' -and $o.params.entry.level -eq 'error') { [void]$script:EVENTS.Add('LOG: ' + $o.params.entry.text + ' ' + $o.params.entry.url) }
  }
}
function Get-CdpValue($expr, [switch]$Await) {
  $o = Send-Cdp 'Runtime.evaluate' @{ expression = $expr; returnByValue = $true; awaitPromise = [bool]$Await }
  if ($o.result.exceptionDetails) { return 'EVAL-ERROR: ' + $o.result.exceptionDetails.exception.description }
  return $o.result.result.value
}
function Wait-Cdp([int]$ms) { $t = [Diagnostics.Stopwatch]::StartNew(); while ($t.ElapsedMilliseconds -lt $ms) { [void](Get-CdpValue '1'); Start-Sleep -Milliseconds 200 } }
function Save-CdpShot($out, $clip = $null) {
  $p = @{ format = 'png'; captureBeyondViewport = $true }; if ($clip) { $p.clip = $clip }
  $o = Send-Cdp 'Page.captureScreenshot' $p
  [IO.File]::WriteAllBytes($out, [Convert]::FromBase64String($o.result.data))
}
function Stop-Cdp { try { [void](Send-Cdp 'Browser.close') } catch {}; & taskkill /PID $script:proc.Id /T /F 2>$null | Out-Null }
function ConvertTo-FileUrl($path) { 'file:///' + (($path -replace '\\', '/') -replace ' ', '%20') }
