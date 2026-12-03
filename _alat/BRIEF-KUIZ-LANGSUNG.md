# Brief: soalan BAHARU Kuiz Langsung (Matematik Tahun 3)

Projek: `C:\Users\User\Project\Matematik Simulasi Tahun 3\matematik-t3`. Tiada node/python: guna PowerShell (`-ExecutionPolicy Bypass`).

## Tujuan
Kuiz Langsung ialah kuiz murid melalui kod QR (telefon). Guru mahu kuiz ini **TIDAK sama** dengan latihan drag & drop sedia ada (`js/0N-data-soalan-unitN.js`).
Cipta soalan **baharu** berdasarkan gaya soalan dalam **Modul Masteri PBD** (halaman modul) dan latihan, dalam 4 bentuk:
**pilih** (aneka pilihan), **isi** (taip jawapan), **padan** (padankan dengan garisan) dan **garis** (gariskan jawapan yang betul).

## Fail anda
`js/7N-kuiz-langsung-unitN.js` (N = nombor unit). **Edit fail unit anda sahaja.** Jangan sentuh fail lain. Jangan commit git.
Contoh lengkap dan betul: `js/71-kuiz-langsung-unit1.js` (6 soalan contoh; agen Unit 1 menggantikan/menambahnya).

```js
window.__KL=window.__KL||{};window.__KL[N]={
SUBS:[ …salin TEPAT SUBS daripada js/0N-data-soalan-unitN.js… ],
Q:[
 {s:'N.1', t:'pilih', q:'Soalan…', v:KLV.jam(3,30), o:['A','B','C','D'], a:2, ex:'Penerangan ringkas.'},
 …
]};
```

## Jenis soalan
Medan sepunya: `s` subtopik (mesti ada dalam SUBS), `t` jenis, `q` soalan (HTML ringkas: `<b>`, `<br>`), `v` gambar (pilihan), `ex` penerangan selepas menjawab (WAJIB, 1–2 ayat, tunjuk cara kira).

| t | Medan | Nota |
|---|---|---|
| `pilih` | `o:[…]` 3–4 pilihan, `a:` indeks betul (0 = pertama). `a:[0,2]` = "Pilih DUA". `tetap:true` jika susunan pilihan mesti kekal | Pilihan dikocok secara automatik. Pengganggu mesti munasabah (kesilapan biasa murid). Pilihan boleh berupa gambar KLV. |
| `isi` | `a:'3 450'` + `pre:'RM'` / `suf:'ml'` (teks di kiri/kanan kotak) **atau** `text:'… {0} … {1}'` dengan `a:['…','…']` | Alternatif jawapan dipisah `|` (cth. `'1/2|½'`, `'2 jam 15 minit|2j 15min'`). Nombor dibandingkan secara nilai (3450 = 3 450, 5.50 = 5.5, RM boleh ditaip atau tidak). Elakkan jawapan perkataan panjang; jawapan teks mesti satu cara tulis yang jelas atau senaraikan alternatif. |
| `padan` | `p:[[kiri,kanan],…]` 3–5 pasangan, `x:[…]` pengganggu kanan (pilihan, maks 1–2) | Teks kanan mesti unik. Kiri tetap, kanan dikocok. Item pendek (≤ 25 aksara) supaya muat di telefon; boleh guna gambar KLV kecil (`{saiz:80}`). |
| `garis` | (a) `text:'… {*betul|salah} …'`: setiap `{…}` satu kumpulan, tepat satu bertanda `*`. (b) `w:['…',…], a:[indeks…]`: gariskan SEMUA yang betul (mesti ada pengganggu); `ayat:true` papar sebaris sebagai ayat | Gaya modul "Gariskan jawapan yang betul" / "Gariskan nombor genap" dsb. |

## Gambar rajah: `KLV` (js/64-kl-visual.js)
Lihat semua contoh: buka `_alat/galeri-klv.html` (atau tangkap skrin). Fungsi: `jam(j,m)`, `pecahan(p,s,'bulat'|'segi')`, `wang({50:1,0.5:2})`, `garisNombor(mula,akhir,langkah,{tanda:{nilai:'?'|''|'•'|'label'},semua:false})`, `blok(ribu,ratus,puluh,sa)`, `poligon(n,{simetri})`, `bentuk2d(nama,{simetri})`, `pepejal(nama)`, `petak(lajur,baris,{'🏠 Rumah':[x,y]})`, `palang([[label,nilai]],{langkah,tajuk,paksi})`, `piktograf([[label,bil]],{simbol,wakil,benda,tajuk})`, `pai([[label,nilai]],{tajuk})`, `jadual([[tajuk…],[…]])`, `dail(nilai,maks,{unit,langkah})`, `silinder(nilai,maks,{unit,langkah})`, `pembaris(cm,{maks,objek})`, `kalendar(bulan0,tahun,{tanda:[hari]})`, `gambar('🍎',n,{baris})`.
Anda juga boleh tulis SVG/HTML sendiri dalam `v` (ringkas, `viewBox`, `class="klv"`). Gunakan gambar apabila soalan modul bergambar (jam, wang, carta, bentuk, koordinat, ukuran).

## Kandungan
- Baca halaman modul unit anda: imej `pdf/halaman/pNNN.jpg` (NNN = nombor halaman PDF, 3 digit). Jawapan modul: PDF 93–100 (J1–J8). Baca juga `js/0N-data-soalan-unitN.js` supaya soalan anda **tidak menyalin** latihan (guna nombor, nama, konteks dan situasi baharu). Jangan salin soalan modul bulat-bulat: ubah nombor/konteks.
- **18–22 soalan** setiap unit (Unit 7 dan 8: 14–18). Liputi **setiap subtopik** dalam SUBS (sekurang-kurangnya 2 soalan bagi setiap subtopik; Penyelesaian masalah 3+). Susun mengikut subtopik.
- Campuran: setiap jenis sekurang-kurangnya **4** soalan (pilih ±35%, isi ±30%, padan ±15–20%, garis ±15–20%).
- Aras: mudah → sederhana → KBAT (2–3 soalan KBAT / penyelesaian masalah harian, gaya UASA).
- Bahasa Melayu Malaysia baku (bukan Bahasa Indonesia): cth. *kereta, wang, basikal, gula-gula, peratus, jam, minit*. Konteks Malaysia: nama pelbagai kaum (Aiman, Mei Ling, Kumar, Siti, Jason…), RM dan sen, tempat tempatan.
- Nombor ≥ 1 000 ditulis dengan jarak: `4 560`. Perpuluhan guna titik: `0.5`. Pecahan: `1/2` dalam teks (atau `<sup>`/`<sub>` ringkas).
- Sukatan Tahun 3 sahaja (nombor hingga 10 000; darab/bahagi dalam lingkungan sifir; dsb.). **Semak setiap jawapan dua kali**: jawapan salah dalam kuiz ialah kesilapan paling teruk.
- Soalan ringkas, sesuai skrin telefon (≤ 3 baris). Tiada maklumat yang hanya ada dalam modul (soalan mesti lengkap sendiri).

## Uji (WAJIB sebelum selesai)
```
powershell -ExecutionPolicy Bypass -File _alat\uji-kl.ps1 -Unit N -Port 97N0 -Out <folder-sementara>\uN -Jawab
```
- `SAHKAN` mesti `"err":[]`; `JAWAB` mesti "Semua … kunci BETUL, jawapan salah SALAH"; "Tiada ralat konsol."
- Lihat tangkapan skrin `sNN.png` / `sNN-jawab.png` (lebar telefon 412 px): gambar jelas, tiada teks terpotong, pilihan padan muat.
- Port anda: Unit N → `97N0` (cth. Unit 3 → 9730). Folder output: scratchpad anda sendiri.

## Laporan akhir (ringkas)
Bilangan soalan mengikut subtopik dan jenis, halaman modul yang dirujuk, hasil ujian, dan apa-apa yang guru patut semak.
