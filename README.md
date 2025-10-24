# 🎵 Website Tribute Bob Marley

Website tribute interaktif yang didedikasikan untuk mengenang legenda musik reggae, Bob Marley. Proyek ini menampilkan biografi, musik ikonik, pesan inspiratif, dan fitur AI chatbot "Curhat Om Bob" yang unik.

![Bob Marley](https://img.shields.io/badge/Bob%20Marley-Reggae%20Legend-green?style=for-the-badge&logo=music)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

## ✨ Fitur Utama

### 🎸 **Hero Section dengan Tema Reggae**
- Header dinamis dengan background stripe warna reggae (merah, kuning, hijau)
- Navigasi transparan yang berubah warna saat scroll
- Animasi ikon musik, peace, dan love
- Desain responsif untuk semua perangkat

### 📖 **Biografi Interaktif**
- Timeline perjalanan hidup Bob Marley dengan desain modern
- Foto profil dengan efek hover yang menarik
- Statistik prestasi (23+ album, 40+ hits, 1 Grammy)
- Card fakta menarik tentang pengaruh global, Rastafari, penghargaan, dan keluarga

### 🎶 **Musik Ikonik**
- Integrasi Spotify player untuk mendengarkan lagu-lagu Bob Marley
- Profil artis lengkap dari Spotify
- Desain player yang elegan dengan tema reggae

### 💬 **Pesan & Inspirasi**
- Koleksi kutipan inspiratif dari Bob Marley
- 6 kategori: Kehidupan, Cinta, Kebenaran, Musik, Kebahagiaan, dan Kebebasan
- Card interaktif dengan efek hover

### 🤖 **Fitur "Curhat Om Bob" - AI Chatbot**
- Chatbot AI interaktif dengan karakter Bob Marley
- Dapat menjawab pertanyaan tentang reggae, rastafari, dan filosofi hidup
- Riwayat percakapan tersimpan di localStorage
- Desain chat panel yang modern dengan tema reggae
- Tombol floating dengan foto Bob Marley

### 🎨 **Desain & Animasi**
- Gradien warna reggae (merah, kuning, hijau) di seluruh website
- Animasi smooth scroll dan fade-in
- Efek parallax pada header
- Hover effects pada semua elemen interaktif
- Custom scrollbar dengan tema reggae

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur website
- **CSS3** - Styling dan animasi
- **JavaScript (ES6+)** - Interaktivitas dan logika
- **Tailwind CSS** - Framework CSS utility-first
- **Font Awesome 6.4.0** - Ikon
- **Google Fonts (Poppins)** - Tipografi
- **Spotify Embed** - Player musik
- **Google Gemini AI** - Chatbot AI (opsional)

## 📁 Struktur File

```
bobmarley/
│
├── index.html          # File HTML utama
├── style.css           # Custom CSS dengan tema reggae
├── script.js           # JavaScript untuk interaktivitas
├── pexels-api.js       # Script untuk galeri foto (opsional)
├── README.md           # Dokumentasi proyek
│
└── images/             # Folder untuk gambar lokal
    └── placeholder.md  # Placeholder untuk gambar
```

## 🚀 Cara Menggunakan

### Instalasi Lokal

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/username/bob-marley-tribute.git
   ```

2. **Masuk ke direktori proyek:**
   ```bash
   cd bob-marley-tribute
   ```

3. **Buka file `index.html` di browser:**
   - Double-click file `index.html`, atau
   - Gunakan Live Server di VS Code, atau
   - Jalankan local server sederhana:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # PHP
     php -S localhost:8000
     ```

4. **Akses di browser:**
   ```
   http://localhost:8000
   ```

### Deploy ke GitHub Pages

1. Push repository ke GitHub
2. Buka Settings → Pages
3. Pilih branch `main` dan folder `root`
4. Klik Save
5. Website akan tersedia di: `https://username.github.io/bob-marley-tribute/`

## 🎯 Fitur Tambahan (Opsional)

### Mengaktifkan AI Chatbot

Untuk mengaktifkan fitur "Curhat Om Bob" dengan Google Gemini AI:

1. Dapatkan API Key dari [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Buat file `config.js` di root folder:
   ```javascript
   const GEMINI_API_KEY = 'YOUR_API_KEY_HERE';
   ```
3. Tambahkan script di `index.html` sebelum tag `</body>`:
   ```html
   <script src="config.js"></script>
   ```

**Catatan:** Jangan commit file `config.js` ke repository public. Tambahkan ke `.gitignore`.

## 📱 Responsif

Website ini sepenuhnya responsif dan dioptimalkan untuk:
- 📱 Mobile (320px - 768px)
- 📱 Tablet (768px - 1024px)
- 💻 Desktop (1024px ke atas)

## 🎨 Palet Warna Reggae

- 🟢 **Hijau:** `#008000`, `#006400` - Melambangkan alam dan harapan
- 🟡 **Kuning:** `#FFD700`, `#FFEE00` - Melambangkan matahari dan kekayaan
- 🔴 **Merah:** `#FF0000`, `#8B0000` - Melambangkan darah dan perjuangan

## 🤝 Kontribusi

Kontribusi sangat diterima! Jika Anda ingin berkontribusi:

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan Anda (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 To-Do List

- [ ] Tambahkan galeri foto Bob Marley dengan lightbox
- [ ] Integrasi YouTube API untuk video musik
- [ ] Tambahkan halaman diskografi lengkap
- [ ] Buat quiz interaktif tentang Bob Marley
- [ ] Tambahkan mode gelap/terang
- [ ] Optimasi SEO dan meta tags
- [ ] Tambahkan animasi loading page
- [ ] Integrasi social media sharing

## 📄 Lisensi

Proyek ini dibuat untuk tujuan edukasi dan tribute. Semua hak cipta musik, foto, dan konten Bob Marley adalah milik pemegang hak cipta masing-masing.

## 👨‍💻 Dibuat Oleh

**Tole**

Dibuat dengan ❤️ untuk penggemar musik reggae dan Bob Marley di seluruh dunia.

---

## 🎵 Kutipan Favorit

> *"One good thing about music, when it hits you, you feel no pain."*  
> **— Bob Marley**

> *"Emancipate yourselves from mental slavery. None but ourselves can free our minds."*  
> **— Bob Marley, Redemption Song**

---

**One Love, One Heart! 🌈**
