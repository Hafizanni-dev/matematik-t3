/* ================= KUIZ LANGSUNG: TETAPAN FIREBASE =================
   Tampal konfigurasi projek Firebase anda di bawah (Firebase console → Project settings → Your apps → Web app → Config).
   Mesti ada databaseURL (Realtime Database). Selagi __FIREBASE = null, Kuiz Langsung berjalan dalam MOD DEMO:
   guru dan murid hanya boleh disambung dalam pelayar yang sama (dua tab), sesuai untuk mencuba.

   __LIVE_URL : alamat laman murid selepas dimuat naik (cth. 'https://kuiz-mt3.netlify.app/').
                Kosong = guna folder yang sama dengan halaman guru (dist/langsung/index.html). */
window.__FIREBASE = null;
/* contoh:
window.__FIREBASE = {
  apiKey: "AIza...",
  authDomain: "nama-projek.firebaseapp.com",
  databaseURL: "https://nama-projek-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "nama-projek",
  appId: "1:123:web:abc"
};
*/
window.__LIVE_URL = '';
