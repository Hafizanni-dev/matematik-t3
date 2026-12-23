# Brief pekerja – Lapisan jawapan merah (Modul Masteri PBD Matematik Tahun 3)

Projek: `C:\Users\User\Project\Matematik\Sekolah Rendah\Tahun 3\matematik-t3`
Matlamat: seperti projek Sains T5/T4 – apabila guru tekan **Jawapan** dalam paparan Modul, jawapan betul ditulis
dengan tulisan tangan merah tepat di atas ruang kosong setiap halaman modul.

## Sumber
- Imej halaman: `pdf/halaman/pNNN.jpg` (NNN = halaman PDF, 3 digit). Semua imej **1400 × 1980 px**.
  Halaman buku n = PDF n + 2.
- Kunci jawapan buku: **PDF 93–100** (J1–J8), `pdf/halaman/p093.jpg` … `p100.jpg`. Baca kunci unit anda dahulu.
- Jika kunci tiada / tidak jelas untuk sesuatu ruang, selesaikan sendiri (matematik Tahun 3 – pastikan betul) dan sebut dalam laporan.

## Format data (`js/37-lapisan-jawapan.js`)
```js
PBDJawapan.tambah(5,[            // 5 = halaman PDF
 [.729,.198,'2',{a:'c',s:1.6}],   // [x, y, 'teks', {pilihan}]
 [.42,.627,'dua ribu seratus empat puluh tujuh'],
 [.30,.40,'',{o:.04}],            // bulatan garis pusat 4% lebar, berpusat (x,y)  – pilihan A/B/C/D, "bulatkan"
 [.20,.50,'',{u:.12}],            // garis bawah 12% lebar bermula (x,y)           – "gariskan"
 [.18,.30,'',{l:[.30,.42]}],      // garis lurus (x,y)→(x2,y2)                      – soalan padanan / sambungkan
 [.85,.55,'✓',{a:'c',s:1.4}]      // tanda
]);
```
- x, y = pecahan (0–1) lebar/tinggi halaman. **Kira terus daripada piksel imej: x = px/1400, y = py/1980.** 3 titik perpuluhan.
- Teks: x = hujung kiri (atau tengah jika `a:'c'`, kanan jika `a:'r'`), **y = garis dasar teks** (bahagian bawah huruf / garisan kosong).
- `s` = skala fon (1 = 1.55% lebar halaman ≈ huruf kecil buku). Petak nombor besar / kotak jawapan: s 1.3–1.8. Jangan lebih besar daripada ruang.
- `w` = lebar maksimum (pecahan) → teks dibalut. `r` = putaran (darjah) jika perlu.

## Apa yang perlu diisi (SEMUA ruang kosong pada setiap halaman anda)
- Petak/garisan/kotak jawapan → teks jawapan (nombor guna jarak ribu seperti buku: `2 147`).
- Bulatkan / pilih jawapan → `o`; Gariskan → `u`; Tandakan ✓ / ✗ → teks '✓' atau '✗'; Padankan / sambungkan → `l` (titik ke titik).
- Jalan kerja / pengiraan lazim (petak bentuk lazim) → isi digit dalam petak lazim jika ada petak; jika ruang kosong, tulis ayat matematik ringkas + jawapan (contoh `3 456 + 1 234 = 4 690`) seperti kunci.
- Mewarna / melukis → tulis arahan pendek merah di ruang itu, cth. `(warnakan 3 bahagian)`, atau garis `l` jika boleh dilukis dengan garis lurus (cth. jarum jam, anak panah).
- Abaikan: Tahap Penguasaan bintang di bawah, tajuk, contoh yang sudah berjawapan.

## Semakan visual – WAJIB bagi setiap halaman
```
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\User\Project\Matematik\Sekolah Rendah\Tahun 3\matematik-t3\_alat\shot.ps1" -Page 5 -Out "<scratchpad anda>\p5.png" -Width 1000 -Port <PORT ANDA>
```
- Hasil: halaman + grid 1% (garis tebal & label setiap 5%) + jawapan merah. Baca PNG itu dengan alat Read.
- Zum bahagian: tambah `-Y0 .5 -Y1 .8` (dan/atau `-X0 -X1`) dengan `-Width 1600`.
- Betulkan sehingga setiap jawapan berada dalam ruangnya, tidak bertindih teks bercetak, saiz sesuai. Biasanya perlu 1–3 pusingan.
- Guna **port anda sahaja** (ditetapkan dalam tugasan) – pekerja lain berjalan serentak.

## Peraturan
- Tulis **hanya** fail jawapan yang diberikan kepada anda (`js/4N-jawapan-unitN.js` / `js/50-jawapan-ujian-progresif.js`). Jangan sunting fail lain.
- Pengepala fail:
  ```js
  /* ================= JAWAPAN MODUL – UNIT N (PDF a–b) =================
     Format: lihat js/37-lapisan-jawapan.js. Kunci = halaman PDF. */
  ```
  Satu `PBDJawapan.tambah(p,[...])` bagi setiap halaman, mengikut urutan halaman.
- Fail mesti JavaScript yang sah (UTF-8). Tiada node/python dalam mesin ini – guna PowerShell / Bash sahaja.
- Laporan akhir (ringkas): halaman siap, bilangan jawapan setiap halaman, ruang yang anda selesaikan sendiri / tidak pasti.
