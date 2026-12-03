# Kuiz Langsung — panduan guru

Murid imbas kod QR → taip nama → jawab kuiz drag & drop di telefon. Guru pantau kemajuan secara langsung dan boleh hentikan kuiz pada bila-bila masa.

| Fail | Kegunaan |
|---|---|
| `dist/langsung/index.html` | Halaman **murid**: kuiz sahaja (tiada modul, jawapan, makmal atau slaid) |
| `dist/langsung/guru.html` | Halaman **guru**: cipta bilik, kod QR, pantau, hentikan, CSV |
| `js/firebase-config.js` | Tetapan Firebase (kosong = mod demo) |
| `_alat/firebase-rules.json` | Peraturan keselamatan untuk Realtime Database |

Selepas mengubah apa-apa, bina semula: `powershell -ExecutionPolicy Bypass -File _alat\bina-dist.ps1`

## Mod demo (tanpa Firebase)
Buka `dist/langsung/guru.html` → **Mula sesi** → klik pautan murid (buka dalam tab lain, pelayar yang sama). Sesuai untuk mencuba sahaja; telefon murid tidak boleh bersambung.

## Langkah 1 — Firebase (sekali sahaja, ~5 minit, percuma)
1. Pergi ke https://console.firebase.google.com → **Create a project** (cth. `kuiz-mt3`). Google Analytics tidak perlu.
2. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable → Save.**
3. **Build → Realtime Database → Create database** → lokasi **Singapore (asia-southeast1)** → *Start in locked mode*.
4. Tab **Rules** → padam semua → tampal isi `_alat/firebase-rules.json` → **Publish**.
5. **Project settings (⚙) → General → Your apps → ikon `</>` (Web)** → nama `kuiz` → *Register app*. Salin objek `firebaseConfig` (mesti ada `databaseURL`).
6. Beri konfigurasi itu kepada Claude (atau tampal sendiri ke `js/firebase-config.js`), kemudian bina semula.

> `apiKey` Firebase bukan rahsia: ia memang dimuatkan dalam halaman web. Keselamatan dikawal oleh peraturan di langkah 4 (hanya guru yang mencipta bilik boleh menghentikan / memadam bilik itu; murid hanya boleh menulis rekod sendiri).

## Langkah 2 — Letak dalam talian (percuma)
Paling mudah: **Netlify Drop**
1. Pergi ke https://app.netlify.com/drop (daftar akaun percuma supaya laman kekal).
2. Seret folder **`dist/langsung`** ke halaman itu. Anda dapat alamat seperti `https://nama-rawak.netlify.app`.
3. (Pilihan) Tukar nama laman: *Site configuration → Change site name* → cth. `kuiz-mt3-cikgu` → `https://kuiz-mt3-cikgu.netlify.app`.
4. **Firebase → Authentication → Settings → Authorized domains → Add domain** → tambah domain Netlify itu.
5. Halaman guru: `https://…netlify.app/guru.html` · Halaman murid: `https://…netlify.app/` (kod QR menunjuk ke sini secara automatik).

Untuk kemas kini kandungan: bina semula, kemudian seret semula folder `dist/langsung` (Netlify → Deploys → drag & drop).

## Di dalam kelas
1. Buka `guru.html` → pilih **Unit** dan **Soalan** (semua atau satu subtopik) → **Mula sesi**.
2. **⛶ Paparan projektor** → murid imbas QR (atau taip pautan + kod 5 digit) → tulis nama.
3. Pantau jadual: betul / dijawab / status / petak setiap soalan (hijau betul, kuning dicuba, kelabu belum). Baris bawah = % kelas yang betul bagi setiap soalan, jadi soalan yang sukar mudah dikenal pasti.
4. **⏹ Hentikan kuiz** bila-bila masa (atau tanda *Tamatkan secara automatik apabila semua murid selesai*). Kuiz murid dikunci dan markah dipaparkan. **▶ Buka semula** jika perlu.
5. **⬇ CSV** untuk rekod PBD (dibuka dalam Excel). **🗑 Padam bilik** selepas selesai.

Murid yang tertutup tab boleh masuk semula dengan kod dan **nama yang sama pada telefon yang sama**: jawapan disambung.
