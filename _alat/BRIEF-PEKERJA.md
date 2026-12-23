# Brief for unit workers (Matematik Tahun 3: drag & drop quiz + Makmal Matematik + slides)

Project root: `C:\Users\User\Project\Matematik\Sekolah Rendah\Tahun 3\matematik-t3` (call it ROOT).
Malay-language (Bahasa Melayu) KSSR **Matematik Tahun 3** app for 8–9 year-old children, built from the teacher's
earlier science projects (same quiz engine). Unlike the science projects, the simulation panel is a **2D "Makmal
Matematik"** (HTML + SVG, no three.js): big friendly number controls, a + − × ÷ picker where relevant, random new
examples, step-by-step working, and a "Cuba sendiri" answer pad with stars. The shared core is already built and tested.
You build one or more UNITS. Other workers build other units in parallel, so **only create/edit your own files**
(listed below). Do NOT edit index.html, css/, js/20, 21, 35, 36, slaid/slaid.css, slaid/slaid.js, slaid/index.html,
_alat/. If you find a bug or missing feature in a shared file, work around it in your own file and describe it in your report.

Environment: Windows, PowerShell + Git Bash. No node, no python (perl exists). Headless Chrome is used by the test
scripts. Use only YOUR ports (given in your task) for every script call; other workers run at the same time.

## Source material
`ROOT\pdf\halaman\pNNN.jpg` = pages of *Modul Masteri PBD Matematik Tahun 3* (Pelangi, KSSR Semakan), 1400 px wide.
**Book page n = PDF page n+2.** Read your unit's pages with the Read tool (each page: "Nota Genius" summary first, then
"Modul PBD" exercises with SP codes like `SP 2.1.1` and TP labels, "Main dan Belajar", KBAT). Answers: J1–J8 = PDF 93–100
(read them to check your understanding and note which J pages hold your unit's answers).

| Unit | Title | PDF pages |
|---|---|---|
| 1 | Nombor hingga 10 000 | 3–14 |
| 2 | Tambah, Tolak, Darab dan Bahagi | 15–32 |
| 3 | Pecahan, Perpuluhan dan Peratus | 35–44 |
| 4 | Wang | 45–52 |
| 5 | Masa dan Waktu | 56–63 |
| 6 | Panjang, Jisim dan Isi Padu Cecair | 64–71 |
| 7 | Bentuk | 74–78 |
| 8 | Kedudukan | 79–82 |
| 9 | Data | 83–89 |
Ujian Progresif (mixed tests, good UASA-style source): PDF 33–34 (U1–2), 53–55 (U3–4), 72–73 (U5–6), 90–92 (U7–9).

## Deliverables per unit N (exact file names)
1. `ROOT\js\0N-data-soalan-unitN.js` – quiz questions.
2. `ROOT\js\{21+N}-makmal-unitN.js` – Makmal activities (unit 1 → 22-makmal-unit1.js … unit 9 → 30-makmal-unit9.js).
3. `ROOT\slaid\unitN.html` – teaching slide deck for the unit.

### 1. Question data
File shape (must match; the loader `js\20-pemuat-unit.js` calls `window.__CH[N]()`):
```js
window.__CH=window.__CH||{};window.__CH[N]=function(){
/* ================= SOALAN (n) UNIT N: <tajuk> =================
   Rujukan: Modul Masteri PBD Matematik Tahun 3, Unit N (halaman buku a–b). */
const Q = [
{s:'N.1',k:'N.1.1',lv:'S',tp:'TP2',sc:'uNkunci',so:{...},t:'fill',text:'2 487 + 3 643 = {0}',q:'Soalan',z:[[null,['a']]],c:{a:'6 130',x:'6 120',y:'5 130'},h:'Petunjuk (rujuk makmal)',ex:'Penerangan / jalan kira ringkas'},
...
];
const SUBS=[['N.1','N.1 Label pendek'],...];
const SCENE_NAMES={uNkunci:'Nama tab makmal',...};
const INFO='Standard Kandungan: ... (one short paragraph for the Info panel)';
Q.forEach(q=>{ q.zones=q.z.map(([l,ok,cap])=>({l,ok,cap:cap||(q.t==='bucket'?ok.length:1)})); });
return {Q:Q,SUBS:SUBS,SCENE_NAMES:SCENE_NAMES,INFO:INFO};};
```
- Reference for the format: `C:\Users\User\Project\Sains\Sekolah Rendah\Tahun 4\drag-drop-sains-t4-tumbuhan\js\01-data-soalan-unit4.js`
  and its README (types `match`, `seq`, `fill`, `bucket`; distractor cards `x`,`y`,`w` – max 3).
- **About 36 questions per unit** (units 7 and 8 may have ~28): ~26 subtopic questions covering every subtopic/SP of the
  module in proportion to its pages, ordered by subtopic, then **10 "Gaya UASA"** at the end (`s:'UASA'`): 5 with
  `p:'K1'` (Kertas 1 objective style: one slot, 3–4 options) then 5 with `p:'K2'` (Kertas 2 structured: several slots,
  working steps, word problems). About 30–40% `lv:'K'` (KBAT / problem solving). Set `tp` from the module's TP labels
  (TP1–TP6) where the matching exercise has one; otherwise omit `tp` (the loader estimates it).
- `k` = SP code printed in the module (e.g. 2.1.1). Every `sc` must be one of your scene keys; `so` = options your
  activity's `setOpt` understands, so clicking a question shows the matching example in the Makmal (e.g. the same numbers).
- Mathematics MUST be correct. Numbers use a space as thousands separator like the book: `7 635`, `RM1 250.50`.
  Use `−` (U+2212) for minus in text, `×`, `÷`. Answer cards are short (numbers, words like "kumpul semula", "baki 3").
- Make it kid-friendly: short simple sentences, Malaysian names and contexts (kedai runcit, kantin, guli, kuih, durian,
  Hari Sukan…). Rewrite in your own words; do not copy module questions verbatim (similar numbers/contexts are fine).
- Use all four types; matching numbers↔words, ordering numbers/steps, fill-in working, sorting into buckets
  (e.g. "lebih daripada 5 000 / kurang daripada 5 000", "nombor genap / ganjil", "bentuk 2D / 3D").
- `ex` should show the short working (e.g. "6 + 7 = 13, tulis 3 kumpul semula 1 …").

### 2. Makmal Matematik activities (the important part)
Read `ROOT\js\21-teras-makmal.js` fully (the kit, `window.__MK` = `K`) and the reference activity
`ROOT\js\23-makmal-unit2.js` (`u2mesin`: Mesin Operasi). File shape:
```js
/* ================= MAKMAL UNIT N: <tajuk> ================= (list scenes + their so options here) */
(function(){'use strict';const SC=window.__SCENES;if(!SC)return;
SC.uNkunci=function(opt,K){
  /* build into K.root (scrollable, centred column, kid font); scene controls into K.ctl (bottom bar) */
  return {setOpt(o){}, random(){}, step(){}, reset(){}, challenge(){}, dispose(){}};  /* all optional except setOpt */
};
})();
```
- 3 to 6 activities per unit; **every key starts with `uN`** (e.g. `u3piza`). Tab order = key order of SCENE_NAMES.
- Global buttons call your methods: 🎲 *Contoh baharu* → `random()` (new random numbers/example — teachers want MANY
  varied examples), 👣 *Langkah* → `step()` (reveal the next step of the working/animation), ↺ *Ulang* → `reset()`,
  ✏️ *Cuba sendiri* → `challenge()` (use `K.ask`; give `next:()=>api.challenge()`, a hint, and `onReveal` that loads the
  same problem into the activity so the child sees the working). A button is disabled if you don't provide the method.
- **Every activity must let the child change the numbers** (`K.stepper`, with sensible min/max for Tahun 3) and see the
  result update immediately with a visual model. Where the topic has operations (units 2, 3, 4, 5, 6 and data totals),
  offer the **+ − × ÷ picker** (`K.ops`) for the operations that make sense in that topic and in DSKP Tahun 3 limits.
- Visual, concrete, kid-friendly: base-ten blocks, number lines with hopping arcs, coins and notes, clocks, rulers /
  scales / measuring jugs, fraction pizzas and bars, hundred grids, 2D/3D shapes, grids with a character, pictographs
  and bar charts that grow. Big touch targets, bright colours (use the CSS variables `--pv-ribu/ratus/puluh/sa`,
  `--op-add/sub/mul/div`, `--paper`, `--card`, `--paper-ink`, `--paper-muted`, `--card-line`; they switch for dark theme),
  simple Malay, the owl mascot speaking via `K.say(html, 'yes'|'no')` (one or two short sentences: what to do / what
  happened). Celebrate correct answers (`K.ask` already does stars + confetti).
- Use kit components instead of re-inventing: `K.lazim` (+ − × ÷ column working with steps, carries, borrowing,
  long division with baki, `dp:2, pre:'RM'` for money), `K.stepsBox`, `K.eq`, `K.blocks`, `K.pvTable`, `K.numberLine`,
  `K.items`, `K.groups`, `K.card`, `K.row`, `K.col`, `K.words` (number in Malay words), `K.fmt`, `K.rm`, `K.tween`,
  `K.wait`, `K.run` (async animations auto-cancel when the activity changes or `K.cancel()` is called).
  Build your own SVG with `K.sv(tag, attrs, ...kids)` for clocks, coins, shapes, charts etc. Interactive SVG (dragging
  clock hands, clicking grid cells, dragging coins) is welcome — use pointer events, keep it robust on touch screens.
- Plain CSS: add small `<style>` rules from JS if needed (inject one `<style id="mkuN">` once, class names prefixed
  `uN-`) — do not edit css files. Size things in `em` so they scale with the panel (`.mk-root` font-size follows width).
- `setOpt(o)` must accept `{}` (defaults) and every `so` your questions use; it runs again when the child clicks
  another question with the same activity, so update in place rather than rebuild controls each time if possible.
- No console errors; no global variables; no external libraries.

### 3. Slides (`ROOT\slaid\unitN.html`)
Copy `ROOT\slaid\_templat.html` (it demonstrates every widget; `slaid/slaid.js` top comment lists them; base styles come
from `slaid/slaid.css`, the same deck style as the teacher's Sains Tahun 4 slides at
`C:\Users\User\Project\Sains\Sekolah Rendah\Tahun 4\drag-drop-sains-t4-tumbuhan\slaid\index.html` – look at it for slide
types: title, objectives grid of `.card`s, `.row` text+figure, `.steps`, `table.t`, `.qz` quiz, closing CTA).
- **14–20 slides per unit**: title; objectives (the SPs of the unit); 1–3 teaching slides per subtopic with worked
  examples (use `data-lazim` for column working so the teacher presses → to reveal each step; `.lk` items to reveal
  answers one by one; `data-blok`, `data-pv`, `data-garis`, `data-kumpulan`, inline SVG for clocks / coins / shapes /
  charts); a "Main dan belajar"/problem-solving slide; a quick quiz (`.qz`) slide; summary; closing slide with a link
  `<a class="cta" href="../index.html#unitN">Buka latihan &amp; makmal Unit N</a>`.
- Kid-friendly, colourful, big numbers; content correct and aligned with the module's Nota Genius.
- Set `<title>Slaid Unit N <Tajuk pendek></title>`. Keep everything inside 1280×720 per slide (the test tool reports
  overflow as `LIMPAH`).

## Tools (PowerShell; replace PORT with one of your ports)
```
powershell -ExecutionPolicy Bypass -File "ROOT\_alat\uji.ps1" -Unit N -Port PORT [-Scene uNkey] [-Opt "{op:'+',a:12}"] [-Soalan 5] [-Tema light|dark] [-Js "document.getElementById('stepBtn').click(); return 1"] [-Out "<scratch>\s.png"] [-WaitMs 1500] [-Width 1100 -Height 850]
powershell -ExecutionPolicy Bypass -File "ROOT\_alat\slaid.ps1" -Fail unitN.html -Slaid 3 [-Langkah 4] -Port PORT [-Tema dark] -Out "<scratch>\sl3.png"
```
- `-Opt` is a JavaScript object literal (use single quotes inside, no double quotes): `-Opt "{op:'-',a:6093,b:109}"`.
- `-Js` runs after the activity is shown (async function body; `return` a value to print it).
- uji.ps1 opens `index.html#unitN`, runs the validator `_alat/sahkan.js` (counts, card ids, fill placeholders, scene
  keys, builds every activity and every question's `so`), prints console errors and optionally a screenshot.
  It must end with `KEPUTUSAN: LULUS` and `Tiada ralat konsol.` (ERR_FILE_NOT_FOUND for OTHER units' missing files is
  filtered out). Screenshot every activity in light AND dark theme and LOOK at the images; also try random/step/
  challenge via `-Js`. Fix anything ugly, cramped, overlapping or unreadable. Test a narrow panel too (`-Width 900`).
- slaid.ps1 screenshots one slide (after `-Langkah` presses of →) and reports `LIMPAH` (overflowing slides) and console
  errors. Check every slide visually at least once; fix overflow.
- Put temporary PNGs in your own scratch folder (e.g. `%TEMP%\mt3-unitN`), never inside ROOT.

## Final report (your last message, under 300 words)
Per unit: question counts (per subtopic, KBAT, UASA K1/K2), activity keys + names + one line each (what the child can
change, which operations), slide count and list of slide titles (short), validator result, the Jawapan PDF page(s)
holding the unit's answers, and any doubts (answers you were unsure of, shared-file bugs or kit features you needed).
