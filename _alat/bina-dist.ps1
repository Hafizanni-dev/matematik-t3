# Bina versi satu fail (CSS dan JS tempatan dimasukkan terus ke dalam HTML):
#   dist\matematik-t3.html            – kuiz + makmal semua unit
#   unit\drag-drop-unitN.html         – satu unit sahaja (data + makmal unit itu)
#   dist\slaid-unitN.html             – slaid setiap unit (satu fail)
# Imej modul TIDAK dibenamkan; fail-fail ini merujuk ..\pdf\halaman\, jadi simpan dalam folder projek.
# Guna:  powershell -ExecutionPolicy Bypass -File _alat\bina-dist.ps1
$root = Split-Path -Parent $PSScriptRoot
$enc = New-Object Text.UTF8Encoding $false
function Read-Src([string]$rel) { [IO.File]::ReadAllText((Join-Path $root $rel), $enc) }
function Inline([string]$html, [string]$base) {
  $html = [regex]::Replace($html, '<link rel="stylesheet" href="([^"]+\.css)">', {
    param($m) $f = Join-Path (Join-Path $root $base) $m.Groups[1].Value
    if (Test-Path $f) { "<style>`n" + [IO.File]::ReadAllText($f, $enc) + "`n</style>" } else { $m.Value } })
  $html = [regex]::Replace($html, '<script src="([^"]+\.js)"></script>', {
    param($m) $f = Join-Path (Join-Path $root $base) $m.Groups[1].Value
    if (Test-Path $f) { "<script>`n" + [IO.File]::ReadAllText($f, $enc).Replace('</script', '<\/script') + "`n</script>" } else { '' } })
  return $html
}
New-Item -ItemType Directory -Force (Join-Path $root 'dist'), (Join-Path $root 'unit') | Out-Null
$src = Read-Src 'index.html'
# laluan imej / PDF / slaid relatif kepada folder dist\ atau unit\
function Fix-Paths([string]$h) { $h.Replace("'pdf/halaman/p'", "'../pdf/halaman/p'").Replace("'pdf/matematik-t3.pdf'", "'../pdf/matematik-t3.pdf'").Replace('href="slaid/index.html"', 'href="../slaid/index.html"').Replace("sl.href=(ONE?'../slaid/':'slaid/')", "sl.href='../slaid/'").Replace('href="guru.html"', 'href="../dist/langsung/guru.html"') }
[IO.File]::WriteAllText((Join-Path $root 'dist\matematik-t3.html'), (Fix-Paths (Inline $src '.')), $enc)
$n = 0
for ($u = 1; $u -le 9; $u++) {
  if (-not (Test-Path (Join-Path $root ('js\0{0}-data-soalan-unit{0}.js' -f $u)))) { continue }
  $h = [regex]::Replace($src, '<script src="js/0(\d)-data-soalan-unit\d\.js"></script>\r?\n?', { param($m) if ([int]$m.Groups[1].Value -eq $u) { $m.Value } else { '' } })
  $h = [regex]::Replace($h, '<script src="js/(\d\d)-makmal-unit(\d)\.js"></script>\r?\n?', { param($m) if ([int]$m.Groups[2].Value -eq $u) { $m.Value } else { '' } })
  $h = $h.Replace('<title>Drag & Drop – Matematik Tahun 3 (Unit 1–9)</title>', "<title>Drag & Drop – Matematik Tahun 3 Unit $u</title>")
  $h = $h.Replace('<script src="js/20-pemuat-unit.js"></script>', "<script>window.__SATU_UNIT=$u;</script>`n<script src=`"js/20-pemuat-unit.js`"></script>")
  [IO.File]::WriteAllText((Join-Path $root "unit\drag-drop-unit$u.html"), (Fix-Paths (Inline $h '.')), $enc); $n++
}
$s = 0
Get-ChildItem (Join-Path $root 'slaid') -Filter 'unit*.html' | ForEach-Object {
  $h = Inline ([IO.File]::ReadAllText($_.FullName, $enc)) 'slaid'
  $h = $h.Replace('href="index.html"', 'href="../slaid/index.html"')
  [IO.File]::WriteAllText((Join-Path $root ('dist\slaid-' + $_.Name)), $h, $enc); $s++
}
# ---- Kuiz Langsung: dist\langsung\index.html (murid: kuiz sahaja, TANPA modul / jawapan / makmal / slaid) + guru.html ----
New-Item -ItemType Directory -Force (Join-Path $root 'dist\langsung') | Out-Null
$m = [regex]::Replace($src, '<script src="js/(2[1-9]|30|36|37|4\d|50)-[^"]+\.js"></script>\r?\n?', '')
$m = $m.Replace('<script src="js/20-pemuat-unit.js"></script>', "<script src=`"js/firebase-config.js`"></script>`n<script src=`"js/60-langsung.js`"></script>`n<script src=`"js/61-langsung-murid.js`"></script>`n<script src=`"js/20-pemuat-unit.js`"></script>")
$m = $m.Replace('<link rel="stylesheet" href="css/susun-atur.css">', "<link rel=`"stylesheet`" href=`"css/susun-atur.css`">`n<link rel=`"stylesheet`" href=`"css/langsung.css`">")
$m = $m.Replace('<html lang="ms">', '<html lang="ms" class="murid">').Replace('<title>Drag & Drop – Matematik Tahun 3 (Unit 1–9)</title>', '<title>Kuiz Langsung – Matematik Tahun 3</title>')
if ($m -match 'pdf/halaman|41-jawapan|36-paparan|37-lapisan') { throw 'Binaan murid masih merujuk modul/jawapan' }
[IO.File]::WriteAllText((Join-Path $root 'dist\langsung\index.html'), (Inline $m '.'), $enc)
$g = (Read-Src 'guru.html').Replace("window.__MURID_REL='dist/langsung/index.html';", "window.__MURID_REL='index.html';")
[IO.File]::WriteAllText((Join-Path $root 'dist\langsung\guru.html'), (Inline $g '.'), $enc)
$kb = [math]::Round((Get-Item (Join-Path $root 'dist\matematik-t3.html')).Length / 1KB)
Write-Output "Siap: dist\matematik-t3.html ($kb KB), $n fail dalam unit\, $s slaid dalam dist\, Kuiz Langsung dalam dist\langsung\ (index.html murid + guru.html)"
