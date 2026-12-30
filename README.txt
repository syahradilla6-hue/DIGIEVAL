DIGIEVAL — Paket GitHub Pages + Google Apps Script
=================================================

ISI PAKET
- index.html, styles.css, app.js: frontend responsif untuk HP dan laptop.
- config.js: tempat URL Web App Google Apps Script.
- Code.gs: backend untuk Google Sheets dan dashboard guru.

KOMPONEN EVALUASI
- Informatika kelas VII SMP: Keamanan dan Etika Digital.
- 10 pilihan ganda (masing-masing 5 poin; total 50).
- 5 esai (masing-masing 0–10 poin; total 50).
- NIS siswa.
- Nilai PG otomatis; esai diperiksa guru.
- Nilai akhir = nilai PG + total nilai esai.

PENTING: GITHUB PAGES BUKAN BACKEND
1. Buat Google Sheet baru.
2. Dari Sheets pilih Extensions > Apps Script.
3. Ganti isi Code.gs dengan Code.gs dari paket ini.
4. Jalankan setupProject() sekali dan beri izin.
5. Di Apps Script > Project Settings > Script Properties, set ADMIN_PIN menjadi PIN guru yang kuat. Jangan gunakan PIN contoh.
6. Deploy > New deployment > Web app.
   Execute as: Me.
   Who has access: Anyone (endpoint publik diperlukan untuk pengiriman dari GitHub Pages).
   Catatan: endpoint publik menerima kiriman siswa; dashboard dan penilaian tetap memeriksa PIN. Jangan masukkan data sensitif selain nama/NIS yang memang diperlukan sekolah. Untuk penggunaan sekolah, pastikan kebijakan dan izin sekolah.
7. Salin URL Web app yang berakhiran /exec.
8. Buka config.js di repository GitHub, ganti PASTE_URL_WEB_APP_APPS_SCRIPT_DI_SINI dengan URL tadi. Commit.
9. Aktifkan GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root).
10. Buka URL Pages repository.

PENGATURAN PIN
- Di Apps Script, buka Project Settings > Script Properties.
- Tambahkan/ubah ADMIN_PIN.
- Jangan simpan PIN di config.js atau repository GitHub.

CATATAN UJI
- Uji pengiriman satu respons percobaan terlebih dahulu.
- Pengiriman siswa memakai form POST ke Apps Script melalui iframe tersembunyi; halaman menampilkan status setelah iframe menerima respons.
- Dashboard menggunakan JSONP untuk membaca data; PIN dikirim sebagai parameter URL. Untuk produksi dengan data sensitif, gunakan backend dengan autentikasi yang lebih kuat. Jangan bagikan URL dashboard atau PIN.
- GitHub Pages bersifat publik. Jangan simpan PIN atau rahasia di file frontend.
- Soal di app.js adalah draf; guru perlu memeriksa kesesuaian dengan materi yang benar-benar diajarkan.
- Periksa kebijakan sekolah terkait penggunaan NIS dan data siswa.
