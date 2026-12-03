/* ================= KUIZ LANGSUNG: TETAPAN FIREBASE =================
   Tampal konfigurasi projek Firebase anda di bawah (Firebase console → Project settings → Your apps → Web app → Config).
   Mesti ada databaseURL (Realtime Database). Selagi __FIREBASE = null, Kuiz Langsung berjalan dalam MOD DEMO:
   guru dan murid hanya boleh disambung dalam pelayar yang sama (dua tab), sesuai untuk mencuba.

   __LIVE_URL : alamat laman murid selepas dimuat naik (cth. 'https://kuiz-mt3.netlify.app/').
                Kosong = guna folder yang sama dengan halaman guru (dist/langsung/index.html). */
window.__FIREBASE = {
  apiKey: "AIzaSyAj-KvvG3M-Hj_qwO8mwqUrPJCZcKscIj0",
  authDomain: "kuiz-matematik-tahun3.firebaseapp.com",
  databaseURL: "https://kuiz-matematik-tahun3-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kuiz-matematik-tahun3",
  storageBucket: "kuiz-matematik-tahun3.firebasestorage.app",
  messagingSenderId: "419942572090",
  appId: "1:419942572090:web:4085046ad306c91f419503"
};
/* contoh:
window.__FIREBASE = {
  apiKey: "AIza...",
  authDomain: "nama-projek.firebaseapp.com",
  databaseURL: "https://nama-projek-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "nama-projek",
  appId: "1:123:web:abc"
};
*/
window.__LIVE_URL = 'https://hafizanni-dev.github.io/matematik-t3/dist/langsung/';
