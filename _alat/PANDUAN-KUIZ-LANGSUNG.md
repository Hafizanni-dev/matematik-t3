# Kuiz Langsung — panduan guru

Murid imbas kod QR → taip nama → jawab kuiz di telefon. Guru pantau kemajuan secara langsung dan boleh hentikan kuiz pada bila-bila masa.

Soalan Kuiz Langsung **berbeza daripada latihan drag & drop**: ia soalan baharu berdasarkan gaya Modul Masteri PBD, dalam 4 bentuk:
**aneka pilihan**, **isi jawapan**, **padankan** (lukis garisan) dan **gariskan** jawapan yang betul. Setiap soalan dijawab **sekali sahaja**; murid nampak betul/salah, jawapan betul dan penerangan.

- **Halaman guru:** https://hafizanni-dev.github.io/matematik-t3/dist/langsung/guru.html
- **Halaman murid (QR):** https://hafizanni-dev.github.io/matematik-t3/dist/langsung/

| Fail | Kegunaan |
|---|---|
| `langsung.html` → `dist/langsung/index.html` | Halaman **murid**: kuiz sahaja (tiada modul, jawapan, makmal atau slaid) |
| `guru.html` → `dist/langsung/guru.html` | Halaman **guru**: pratonton soalan, cipta bilik, kod QR, pantau, hentikan, CSV |
| `js/71–79-kuiz-langsung-unitN.js` | Soalan Kuiz Langsung setiap unit |
| `js/64-kl-visual.js` | Gambar rajah (jam, wang, carta, bentuk, koordinat…) — contoh: `_alat/galeri-klv.html` |
| `js/65-enjin-kuiz-langsung.js` | Enjin kuiz (4 jenis soalan) |
| `js/firebase-config.js` | Tetapan Firebase |
| `_alat/firebase-rules.json` | Peraturan keselamatan Realtime Database |
| `_alat/BRIEF-KUIZ-LANGSUNG.md` | Format soalan (untuk menambah / mengubah soalan) |

Selepas mengubah apa-apa: bina semula `powershell -ExecutionPolicy Bypass -File _alat\bina-dist.ps1`, uji `powershell -ExecutionPolicy Bypass -File _alat\uji-kl.ps1 -Unit N`, kemudian commit dan push ke GitHub (GitHub Pages dikemas kini dalam ±1 minit).

## Di dalam kelas
1. Buka halaman guru → pilih **Unit** dan **Soalan** (semua atau satu subtopik). **👁 Pratonton soalan** untuk mencuba soalan dahulu (jawapan tidak dihantar).
2. **▶ Mula sesi** → **⛶ Paparan projektor** → murid imbas QR (atau taip pautan + kod 5 digit) → tulis nama.
3. Pantau jadual: betul / dijawab / status / petak setiap soalan (hijau betul, merah salah, kelabu belum). Baris bawah = % kelas yang betul bagi setiap soalan, jadi soalan yang sukar mudah dikenal pasti.
4. **⏹ Hentikan kuiz** bila-bila masa (atau tanda *Tamatkan secara automatik apabila semua murid selesai*). Kuiz murid dikunci dan markah dipaparkan. **▶ Buka semula** jika perlu.
5. **⬇ CSV** untuk rekod PBD (dibuka dalam Excel). **🗑 Padam bilik** selepas selesai.

Gunakan pelayar dan komputer yang sama untuk mengawal bilik: hanya pelayar yang mencipta bilik boleh menghentikan / memadamnya.
Murid yang tertutup tab boleh masuk semula dengan kod dan **nama yang sama pada telefon yang sama**: jawapan disambung.

## Firebase (sudah ditetapkan)
Projek `kuiz-matematik-tahun3` (Realtime Database, Singapore) dengan log masuk Anonymous. Had percuma: 100 sambungan serentak, 1 GB simpanan.
Bilik lama boleh dipadam di Firebase console → Realtime Database → Data → `rooms`.
`apiKey` Firebase bukan rahsia: keselamatan dikawal oleh peraturan dalam `_alat/firebase-rules.json` (hanya guru yang mencipta bilik boleh menghentikan / memadam bilik itu; murid hanya boleh menulis rekod sendiri).
