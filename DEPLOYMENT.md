# 🚀 Panduan Deployment

Panduan lengkap untuk mendeploy Website Tribute Bob Marley ke berbagai platform hosting.

## 📋 Daftar Isi

- [GitHub Pages](#github-pages)
- [Netlify](#netlify)
- [Vercel](#vercel)
- [Firebase Hosting](#firebase-hosting)

---

## 🌐 GitHub Pages

GitHub Pages adalah cara termudah dan gratis untuk hosting website statis.

### Langkah-langkah:

1. **Push code ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/bob-marley-tribute.git
   git push -u origin main
   ```

2. **Aktifkan GitHub Pages**
   - Buka repository di GitHub
   - Klik **Settings** → **Pages**
   - Di bagian **Source**, pilih branch `main` dan folder `/ (root)`
   - Klik **Save**

3. **Akses website**
   - Website akan tersedia di: `https://username.github.io/bob-marley-tribute/`
   - Proses deployment biasanya memakan waktu 1-5 menit

### Custom Domain (Opsional)

1. Buat file `CNAME` di root folder dengan isi nama domain Anda:
   ```
   bobmarley.example.com
   ```

2. Tambahkan DNS record di provider domain Anda:
   ```
   Type: CNAME
   Name: bobmarley (atau @)
   Value: username.github.io
   ```

---

## ⚡ Netlify

Netlify menawarkan deployment otomatis dengan CI/CD dan banyak fitur tambahan.

### Cara 1: Deploy via Git

1. **Daftar di Netlify**
   - Kunjungi [netlify.com](https://netlify.com)
   - Daftar dengan akun GitHub

2. **Import Project**
   - Klik **Add new site** → **Import an existing project**
   - Pilih **GitHub** dan authorize Netlify
   - Pilih repository `bob-marley-tribute`

3. **Konfigurasi Build**
   ```
   Build command: (kosongkan)
   Publish directory: /
   ```

4. **Deploy**
   - Klik **Deploy site**
   - Website akan tersedia di: `https://random-name.netlify.app`

### Cara 2: Deploy via Drag & Drop

1. Buka [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag & drop folder proyek Anda
3. Website langsung online!

### Custom Domain di Netlify

1. Buka **Site settings** → **Domain management**
2. Klik **Add custom domain**
3. Masukkan domain Anda dan ikuti instruksi DNS

---

## 🔺 Vercel

Vercel adalah platform deployment yang sangat cepat dan mudah digunakan.

### Langkah-langkah:

1. **Install Vercel CLI** (opsional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**
   ```bash
   cd bob-marley-tribute
   vercel
   ```
   
   Atau **Deploy via Dashboard**:
   - Kunjungi [vercel.com](https://vercel.com)
   - Klik **Add New** → **Project**
   - Import repository dari GitHub
   - Klik **Deploy**

3. **Akses website**
   - Website akan tersedia di: `https://bob-marley-tribute.vercel.app`

### Environment Variables (untuk AI Chatbot)

Jika menggunakan Gemini AI:

1. Buka **Project Settings** → **Environment Variables**
2. Tambahkan:
   ```
   Name: GEMINI_API_KEY
   Value: your_api_key_here
   ```

---

## 🔥 Firebase Hosting

Firebase Hosting menawarkan hosting cepat dengan CDN global.

### Langkah-langkah:

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login ke Firebase**
   ```bash
   firebase login
   ```

3. **Inisialisasi Firebase**
   ```bash
   cd bob-marley-tribute
   firebase init hosting
   ```
   
   Pilih:
   - Use an existing project atau create new project
   - Public directory: `.` (current directory)
   - Configure as single-page app: `No`
   - Set up automatic builds: `No`

4. **Deploy**
   ```bash
   firebase deploy
   ```

5. **Akses website**
   - Website akan tersedia di: `https://project-id.web.app`

---

## 🔧 Konfigurasi Tambahan

### robots.txt

Buat file `robots.txt` di root folder:
```
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

### sitemap.xml

Buat file `sitemap.xml` di root folder:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <lastmod>2025-01-01</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

### Meta Tags untuk SEO

Pastikan `index.html` memiliki meta tags yang lengkap:
```html
<meta name="description" content="Website tribute untuk Bob Marley, legenda musik reggae. Jelajahi biografi, musik ikonik, dan pesan inspiratif.">
<meta name="keywords" content="Bob Marley, reggae, musik, Jamaica, One Love, tribute">
<meta name="author" content="Tole">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://yourdomain.com/">
<meta property="og:title" content="Bob Marley - Legenda Musik Reggae">
<meta property="og:description" content="Website tribute untuk Bob Marley">
<meta property="og:image" content="https://yourdomain.com/og-image.jpg">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="https://yourdomain.com/">
<meta property="twitter:title" content="Bob Marley - Legenda Musik Reggae">
<meta property="twitter:description" content="Website tribute untuk Bob Marley">
<meta property="twitter:image" content="https://yourdomain.com/og-image.jpg">
```

---

## 📊 Analytics (Opsional)

### Google Analytics

1. Daftar di [analytics.google.com](https://analytics.google.com)
2. Buat property baru
3. Tambahkan tracking code di `index.html` sebelum `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## ✅ Checklist Pre-Deployment

- [ ] Test website di berbagai browser
- [ ] Test responsiveness di berbagai ukuran layar
- [ ] Pastikan tidak ada console errors
- [ ] Optimasi gambar (compress, lazy loading)
- [ ] Minify CSS dan JavaScript (opsional)
- [ ] Tambahkan meta tags untuk SEO
- [ ] Tambahkan favicon
- [ ] Test kecepatan website (PageSpeed Insights)
- [ ] Pastikan semua link berfungsi
- [ ] Backup code sebelum deploy

---

## 🐛 Troubleshooting

### Website tidak muncul setelah deploy
- Tunggu 5-10 menit untuk propagasi
- Clear browser cache
- Cek console untuk errors

### CSS/JS tidak load
- Pastikan path file sudah benar (relative path)
- Cek case-sensitive pada nama file
- Pastikan file sudah ter-commit ke Git

### Gambar tidak muncul
- Cek path gambar
- Pastikan gambar sudah ter-commit
- Gunakan URL absolut untuk gambar eksternal

---

## 📞 Bantuan

Jika mengalami masalah saat deployment:
- Baca dokumentasi platform hosting
- Cek GitHub Issues
- Hubungi maintainer

**One Love, One Heart! 🌈**
