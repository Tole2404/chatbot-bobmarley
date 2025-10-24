# 🤝 Panduan Kontribusi

Terima kasih atas minat Anda untuk berkontribusi pada Website Tribute Bob Marley! Kami sangat menghargai setiap kontribusi dari komunitas.

## 📋 Cara Berkontribusi

### 1. Fork Repository

Klik tombol "Fork" di pojok kanan atas halaman repository ini untuk membuat salinan repository di akun GitHub Anda.

### 2. Clone Repository

```bash
git clone https://github.com/username/bob-marley-tribute.git
cd bob-marley-tribute
```

### 3. Buat Branch Baru

Buat branch baru untuk fitur atau perbaikan yang akan Anda kerjakan:

```bash
git checkout -b feature/nama-fitur-anda
```

Konvensi penamaan branch:
- `feature/` - untuk fitur baru
- `fix/` - untuk perbaikan bug
- `docs/` - untuk perubahan dokumentasi
- `style/` - untuk perubahan styling/CSS
- `refactor/` - untuk refactoring code

### 4. Lakukan Perubahan

Lakukan perubahan pada code dengan mengikuti panduan style code di bawah.

### 5. Commit Perubahan

```bash
git add .
git commit -m "feat: menambahkan fitur xyz"
```

Konvensi commit message:
- `feat:` - fitur baru
- `fix:` - perbaikan bug
- `docs:` - perubahan dokumentasi
- `style:` - perubahan formatting, tidak mengubah code
- `refactor:` - refactoring code
- `test:` - menambahkan atau memperbaiki test
- `chore:` - perubahan pada build process atau tools

### 6. Push ke GitHub

```bash
git push origin feature/nama-fitur-anda
```

### 7. Buat Pull Request

1. Buka repository Anda di GitHub
2. Klik tombol "Compare & pull request"
3. Isi deskripsi pull request dengan detail:
   - Apa yang diubah
   - Mengapa perubahan diperlukan
   - Screenshot (jika ada perubahan UI)
4. Submit pull request

## 🎨 Panduan Style Code

### HTML
- Gunakan indentasi 4 spasi
- Gunakan tag semantic HTML5
- Tambahkan komentar untuk section yang kompleks
- Pastikan HTML valid dengan [W3C Validator](https://validator.w3.org/)

### CSS
- Gunakan indentasi 4 spasi
- Ikuti konvensi penamaan class yang sudah ada
- Gunakan Tailwind CSS utility classes sebisa mungkin
- Custom CSS hanya untuk styling yang tidak tersedia di Tailwind
- Kelompokkan CSS berdasarkan komponen

### JavaScript
- Gunakan ES6+ syntax
- Gunakan `const` dan `let`, hindari `var`
- Tambahkan JSDoc comments untuk fungsi yang kompleks
- Gunakan nama variabel dan fungsi yang deskriptif
- Ikuti prinsip DRY (Don't Repeat Yourself)

Contoh:
```javascript
/**
 * Fungsi untuk memutar lagu tertentu
 * @param {number} index - Index lagu dalam array
 */
function playSpecificSong(index) {
    currentSongIndex = index;
    updateSongInfo(index);
    playSong();
}
```

## 🐛 Melaporkan Bug

Jika Anda menemukan bug, silakan buat issue baru dengan:

1. **Judul yang jelas** - Deskripsi singkat tentang bug
2. **Deskripsi detail** - Jelaskan bug secara detail
3. **Langkah reproduksi** - Langkah-langkah untuk mereproduksi bug
4. **Expected behavior** - Apa yang seharusnya terjadi
5. **Actual behavior** - Apa yang sebenarnya terjadi
6. **Screenshot** - Jika memungkinkan
7. **Environment** - Browser, OS, versi

## 💡 Mengusulkan Fitur Baru

Jika Anda memiliki ide untuk fitur baru:

1. Buat issue baru dengan label "enhancement"
2. Jelaskan fitur yang diusulkan secara detail
3. Jelaskan mengapa fitur ini berguna
4. Tambahkan mockup atau wireframe jika memungkinkan

## ✅ Checklist Sebelum Submit PR

- [ ] Code sudah ditest di berbagai browser (Chrome, Firefox, Safari, Edge)
- [ ] Code sudah ditest di berbagai ukuran layar (mobile, tablet, desktop)
- [ ] Tidak ada console errors atau warnings
- [ ] Code mengikuti style guide yang ada
- [ ] Commit message mengikuti konvensi
- [ ] Dokumentasi sudah diupdate (jika diperlukan)
- [ ] Screenshot ditambahkan (jika ada perubahan UI)

## 🎯 Area yang Membutuhkan Kontribusi

Kami sangat membutuhkan bantuan di area berikut:

- [ ] Galeri foto dengan lightbox yang lebih baik
- [ ] Integrasi YouTube API untuk video musik
- [ ] Halaman diskografi lengkap
- [ ] Quiz interaktif tentang Bob Marley
- [ ] Mode gelap/terang
- [ ] Optimasi SEO dan meta tags
- [ ] Animasi loading page
- [ ] Social media sharing buttons
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)
- [ ] Performance optimization
- [ ] Internationalization (i18n) - support bahasa lain

## 📞 Kontak

Jika Anda memiliki pertanyaan, silakan:
- Buat issue di GitHub
- Hubungi maintainer melalui email

## 🙏 Terima Kasih

Terima kasih telah berkontribusi pada proyek ini! Setiap kontribusi, sekecil apapun, sangat berarti bagi kami.

**One Love, One Heart! 🌈**
