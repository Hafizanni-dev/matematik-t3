# Semakan DSKP: Matematik Tahun 3 (23 Dis 2026)

Rujukan: DSKP KSSR Semakan 2017 Matematik Tahun 3. Senarai SP: `_alat/dskp-t3.json`.
Sumber yang disemak: soalan drag & drop (DD, `js/0N-data-soalan-unitN.js`), Kuizlah (KL, `js/7N-kuiz-langsung-unitN.js`), slaid (SL, `_alat/slaid-subtopik/dN.js`).
**Status (23 Dis 2026): sudah dibaiki.** Keputusan guru: isi yang melebihi DSKP dikekalkan dan dilabel **Pengayaan** (`pg:1` dalam DD/KL, `[Pengayaan]` / `cpg:1` dalam slaid). SP yang tertinggal sudah diberi soalan baharu. Tag, istilah dan fakta sudah dibetulkan. Waktu 12:00–1:59 = "tengah hari" di semua tempat. Semak semula: `node _alat/semak-dskp.js`.

## Ringkasan

- 9 unit dan 52 subtopik sepadan 1:1 dengan tajuk dan SK DSKP.
- Tiada salah kira atau salah fakta. Unit 4–6 (termasuk hari dalam kalendar) disemak dengan skrip.
- SP yang langsung tiada soalan: **2.7.2, 3.3.2, 4.6.2, 4.7.2**, bahagian "tiga nilai" bagi **5.4.1, 5.5.1, 6.2.2**, serta "dua nilai dari satu nilai" bagi **6.2.3, 6.3.3**.
- Isi yang melebihi had DSKP T3 paling banyak dalam dua kategori:
  - (a) Operasi bergabung yang melibatkan × atau ÷. T3 hanya menggabungkan + dan −.
  - (b) Membundar kepada puluh dan ratus terdekat. T3 hanya ribu terdekat.

## Umum
| Perkara | Sekarang | DSKP |
|---|---|---|
| Bidang Unit 4 (`20-pemuat-unit.js`) | Sukatan dan Geometri | Nombor dan Operasi |
| Bidang Unit 8 | Sukatan dan Geometri | Perkaitan dan Algebra |
| Tajuk unit 7 / 8 / 9 (pilihan) | Bentuk / Kedudukan / Data | Ruang / Koordinat / Pengurusan Data |
| Kuizlah | hanya kod subtopik | tiada kod SP: liputan tidak boleh dikira automatik |

## Unit 1: Nombor bulat hingga 10 000
- [Had] 1.6.1 hanya **ribu terdekat**. Isi yang membundar kepada puluh/ratus:
  - DD 1.6: "Bundarkan … puluh terdekat", "3 548 … ratus terdekat", "Nombor manakah menjadi 2 800".
  - DD 1.8: "4 652 orang", zon ratus.
  - DD UASA K1 "menjadi 6 400" dan UASA K2 "Isnin 2 386…" (bahagian 2).
  - KL 1.6: dua soalan.
  - SL 1.6: hampir keseluruhan.
  - SL 1.8: "6 250 … ratus".
  - Teks INFO unit.
- [Had] Pola langkah +250/+150 bukan langkah 1.7.1:
  - DD UASA K2 "bertambah 250".
  - SL 1.7 c "Simpanan botol".
  - SL 1.8 i.

## Unit 2: Operasi asas
- [Tiada] **2.7.2** (reka cerita, operasi bergabung): ada dalam slaid sahaja. Tambah 1 soalan DD dan 1 soalan KL ("cerita manakah sesuai dengan 2 350 + 1 200 − 875").
- [Had] Pembahagi atau pendarab bukan 1 digit/10/100/1000:
  - DD 2.6 "Encik Lim … 3 600 biji telur" (÷30).
  - DD 2.6 "Cikgu Ravi … 12 batang" (×12).
  - SL 2.7 c "Lawatan ke zoo" (÷40).
- [Had] Anu dalam ayat dua langkah: DD UASA K1 "□ − 1 352 − 1 614 = 2 405".
- [Had] Gabungan dengan × atau ÷:
  - KL 2.7 "Puan Kavitha", "Pak Hassan".
  - DD UASA K2 "Mak Cik Ani".
  - SL 2.7 p.
  - Sempadan: DD 2.7 "guli merah dan biru", DD UASA K1 "5 600 batang aiskrim".
- [Tag] DD UASA K2 "Hitung. Kelaskan mengikut jawapan" ditanda k:2.1.1 sahaja, walhal guna empat operasi.

## Unit 3: Pecahan, perpuluhan dan peratus
- Semua had dipatuhi: penyebut ≤ 10, pasangan penyebut dibenarkan, perpuluhan ≤ 0.99, peratus ≤ 100%.
- [Tiada] **3.3.2** simbol %: ada dalam slaid sahaja. Tambah soalan "tiga puluh peratus = 30%".
- [Tag] 3.3.1 sudah ada isi. DD 3.3 "Padankan peratus dengan perkataannya" patut ditanda k:'3.3.1,3.3.4'.
- [Kabur] DD 3.5 "Ada 7/8 kek lapis. Siti makan 1/4 kek itu": tukar kepada "1/4 daripada sebiji kek".
- [Sempadan] Tolak daripada satu keseluruhan (8/8 − 5/8): biasa dalam buku, boleh dikekalkan.
- [Tag] DD UASA K1 "100 biji gula-gula": tambah 3.5.2.

## Unit 4: Wang
- [Tiada] **4.7.2** keperluan menyimpan dan melabur: tiada di mana-mana kecuali satu nota slaid. Tambah 2–3 soalan DD, 1–2 soalan KL dan satu baris slaid.
- [Tiada] **4.6.2** nilai RM1 dengan mata wang lain: slaid sahaja. Tambah soalan "RM1 ≈ 8 baht (contoh). RM5 ≈ ?". Kadar sudah dilabel "contoh", jadi tidak perlu ubah.
- [Had] Wang ÷ wang, atau pembahagi 40/60/80:
  - DD UASA "Kumar … basikal RM480".
  - SL 4.7 i "basikal RM240".
- [Had] Gabungan dengan × atau ÷:
  - DD 4.8 "Encik Ravi", DD UASA "pensel warna RM12.50", DD 4.7 "Mei Ling".
  - KL 4.8 "Puan Lim".
  - SL 4.4 c, 4.5 c, 4.7 c, 4.8 p/i/c.
- [Kecil] DD 4.1: pengganggu RM13 560 melebihi RM10 000.

## Unit 5: Masa dan waktu
- [Tiada] 5.5.1 tolak tiga nilai, dan 5.4.1 tambah tiga nilai: 5.4.1 ada dalam slaid sahaja. Tambah soalan.
- [Had] Hari ↔ jam (24 jam = 1 hari) bukan dalam 5.2:
  - SL 5.2 n/i.
  - SL 5.4 n/i "15 jam + 12 jam".
- [Sempadan] Penukaran minggu/hari dan tahun/bulan berbilang. 5.2.1 hanya perkaitan.
  - KL 5.2 padan "2 minggu = 14 hari".
  - SL 5.2 d/p/w/i.
- [Had] Gabungan × dengan +: DD 5.9 "Mei Ling berlatih piano", DD UASA "kek pisang".
- [Tag] DD 5.1 "Jarum pendek … antara 3 dan 4" (5.1.2 → 5.1.1).
- [Tag] DD UASA bucket (tambah 5.5.1 dan 5.8.1).
- [Selaras] 1:00–1:59 disebut "tengah hari" dalam DD/KL tetapi "petang" dalam slaid. Pilih satu.

## Unit 6: Ukuran dan sukatan
- [Tiada] 6.2.2 tambah tiga jisim. Tiada juga 6.2.3 dan 6.3.3 "dua nilai dari satu nilai". 6.1.2 ada dalam KL sahaja.
- [Had] SL 6.3 c "Jus untuk tetamu": 12 × 200 mℓ dan ÷200.
- [Had] Gabungan operasi (unit 6 T3 tiada SP gabungan):
  - DD 6.4 "gula 2 kg", DD UASA "tali 6 m", DD 6.4 "Jisim Aina".
  - KL 6.4 "kotak 350 g", "akuarium 20 ℓ".
  - SL 6.1 c, 6.2 c, 6.3 c, 6.4 c.

## Unit 7: Ruang
- [Separa] 7.1.2: tapak dan melabel tidak diuji. Tambah soalan "bentuk tapak prisma" / label permukaan-tapak-bucu-tepi.
- [Separa] 7.3.2: menghasilkan corak hanya mengira sisi. Tambah soalan lengkapkan atau pilih corak poligon sekata.
- [Separa] 7.4.1: "melukis" paksi tiada. Boleh guna soalan "pilih garis yang perlu dilukis".
- [Had] DSKP 7.3.1 tidak menyebut sudut:
  - KL 7.3 "Bilangan sudut".
  - SL 7.3 n "semua sudut sama besar".
  - Tukar kepada sisi/bucu.
- [Fakta] "Piramid 5 permukaan, 5 bucu": nyatakan "piramid tapak segi empat sama".
  - DD 7.2, DD UASA K2 "Mei Ling".
  - KL 7.2, SL 7.2.
- [Tag] DD UASA K1 "Objek yang berbentuk silinder" (7.1.1 → 7.2.1).

## Unit 8: Koordinat
- [Had] SL 8.2 mengira jarak dengan menjumlahkan petak mengufuk dan mencancang. Buang, atau tukar kepada "berapa petak ke kanan, berapa ke atas".
- [Had] Tatatanda (x, y) dalam ex: DD UASA K2 "Semua bermula di titik P" dan DD 8.2 "Tapak sulaiman di C1".
- [Istilah] DD 8.1 "ke depan" patut "ke atas".
- [Tag] DD 8.2 "Kerang berada di {0}…" (→ 8.1.3).
- [Tag] DD 8.2 "lajur keempat, baris ketiga" (→ 8.1.2).

## Unit 9: Pengurusan data
- Tiada min, mod, median atau graf garis. Nilai sektor carta pai sentiasa diberi.
- [Ringan] SL 9.2 menaakul "separuh carta pai = 15 orang".
- [Ringan] SL 9.3 "setengah simbol" (piktograf). Boleh dikekalkan.
- [Tag] DD UASA K1 "Carta palang: Bola sepak 6…" lemah untuk 9.3.1.
