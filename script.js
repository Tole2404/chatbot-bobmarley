// Script untuk website Bob Marley

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi semua fungsi
    initMobileMenu();
    initGallery();
    initMusicPlayer();
    initScrollAnimations();
});

// ========= NAVIGASI MOBILE =========
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Menutup menu saat item menu diklik
        const menuItems = mobileMenu.querySelectorAll('a');
        menuItems.forEach(item => {
            item.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
}

// ========= GALERI FOTO =========
function initGallery() {
    const galleryContainer = document.getElementById('gallery-container');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('close-lightbox');
    const prevImage = document.getElementById('prev-image');
    const nextImage = document.getElementById('next-image');
    
    // Data galeri dengan gambar Bob Marley dari URL yang valid
    const galleryImages = [
        {
            src: 'images/bob-marley-1.jpg',
            caption: 'Bob Marley saat konser di Kingston, 1976'
        },
        {
            src: 'images/bob-marley-2.jpg',
            caption: 'The Wailers bermain di London'
        },
        {
            src: 'images/bob-marley-3.jpg',
            caption: 'Pertunjukan legendaris di Zimbabwe, 1980'
        },
        {
            src: 'images/bob-marley-4.jpg',
            caption: 'Di studio rekaman Tuff Gong'
        },
        {
            src: 'images/bob-marley-5.jpg',
            caption: 'Momen bersama keluarga di Nine Mile'
        },
        {
            src: 'images/bob-marley-6.jpg',
            caption: 'Bob Marley dengan gitar akustiknya'
        },
        {
            src: 'images/bob-marley-7.jpg',
            caption: 'Pertunjukan One Love Peace'
        },
        {
            src: 'images/bob-marley-8.jpg',
            caption: 'Bersama Peter Tosh'
        }
    ];
    
    let currentImageIndex = 0;
    
    // Membuat elemen galeri
    if (galleryContainer) {
        // Jika tidak ada gambar, tampilkan pesan loading dahulu
        if (galleryContainer.children.length === 0) {
            galleryContainer.innerHTML = '<div class="col-span-full text-center p-8"><i class="fas fa-spinner fa-spin text-4xl text-yellow-500 mb-4"></i><p>Memuat galeri foto...</p></div>';
        }
        
        // Bersihkan container sebelum menambahkan gambar
        galleryContainer.innerHTML = '';
        
        // Gunakan gambar yang lebih pasti tersedia (disimpan di folder lokal)
        galleryImages.forEach((image, index) => {
            const galleryCard = document.createElement('div');
            galleryCard.className = 'gallery-card rounded-lg overflow-hidden shadow-lg cursor-pointer';
            galleryCard.innerHTML = `
                <div class="h-64 overflow-hidden">
                    <img src="${image.src}" alt="${image.caption}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='https://via.placeholder.com/600x400?text=Bob+Marley'">
                </div>
                <div class="p-4 bg-gray-800">
                    <p class="text-sm text-gray-300">${image.caption}</p>
                </div>
            `;
            
            galleryCard.addEventListener('click', () => {
                openLightbox(index);
            });
            
            galleryContainer.appendChild(galleryCard);
        });
    }
    
    // Fungsi Lightbox
    function openLightbox(index) {
        if (lightbox && lightboxImg) {
            currentImageIndex = index;
            lightboxImg.src = galleryImages[index].src;
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Mencegah scrolling
        }
    }
    
    function closeLightboxHandler() {
        if (lightbox) {
            lightbox.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }
    
    function nextImageHandler() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImageIndex].src;
    }
    
    function prevImageHandler() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImageIndex].src;
    }
    
    // Event listeners untuk lightbox
    if (closeLightbox) closeLightbox.addEventListener('click', closeLightboxHandler);
    if (nextImage) nextImage.addEventListener('click', nextImageHandler);
    if (prevImage) prevImage.addEventListener('click', prevImageHandler);
    
    // Menutup lightbox dengan Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeLightboxHandler();
        if (e.key === 'ArrowRight') nextImageHandler();
        if (e.key === 'ArrowLeft') prevImageHandler();
    });
}

// ========= PEMUTAR MUSIK =========
function initMusicPlayer() {
    const songList = document.getElementById('song-list');
    const currentSongTitle = document.getElementById('current-song-title');
    const currentSongAlbum = document.getElementById('current-song-album');
    const playPauseBtn = document.getElementById('play-pause');
    const prevSongBtn = document.getElementById('prev-song');
    const nextSongBtn = document.getElementById('next-song');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeDisplay = document.getElementById('current-time');
    const totalTimeDisplay = document.getElementById('total-time');
    
    // Data lagu (kita akan menggunakan simulasi player karena tidak bisa memutar file audio asli Bob Marley)
    const songs = [
        {
            title: 'No Woman, No Cry',
            album: 'Live at the Lyceum (1975)',
            duration: '7:09',
            durationSeconds: 429,
            coverArt: 'images/cover-no-woman.jpg'
        },
        {
            title: 'One Love / People Get Ready',
            album: 'Exodus (1977)',
            duration: '2:52',
            durationSeconds: 172,
            coverArt: 'images/cover-exodus.jpg'
        },
        {
            title: 'Redemption Song',
            album: 'Uprising (1980)',
            duration: '3:47',
            durationSeconds: 227,
            coverArt: 'images/cover-uprising.jpg'
        },
        {
            title: 'Is This Love',
            album: 'Kaya (1978)',
            duration: '3:52',
            durationSeconds: 232,
            coverArt: 'images/cover-kaya.jpg'
        },
        {
            title: 'Buffalo Soldier',
            album: 'Confrontation (1983)',
            duration: '4:17',
            durationSeconds: 257,
            coverArt: 'images/cover-confrontation.jpg'
        },
        {
            title: 'Three Little Birds',
            album: 'Exodus (1977)',
            duration: '3:00',
            durationSeconds: 180,
            coverArt: 'images/cover-exodus.jpg'
        },
        {
            title: 'Get Up, Stand Up',
            album: 'Burnin\' (1973)',
            duration: '3:15',
            durationSeconds: 195,
            coverArt: 'images/cover-burnin.jpg'
        },
        {
            title: 'Could You Be Loved',
            album: 'Uprising (1980)',
            duration: '3:57',
            durationSeconds: 237,
            coverArt: 'images/cover-uprising.jpg'
        },
        {
            title: 'Jamming',
            album: 'Exodus (1977)',
            duration: '3:31',
            durationSeconds: 211,
            coverArt: 'images/cover-exodus.jpg'
        },
        {
            title: 'I Shot the Sheriff',
            album: 'Burnin\' (1973)',
            duration: '4:42',
            durationSeconds: 282,
            coverArt: 'images/cover-burnin.jpg'
        }
    ];
    
    let currentSongIndex = 0;
    let isPlaying = false;
    
    // Simulasi pemutaran lagu yang lebih baik
    let timerInterval;
    let currentTime = 0;
    let totalTime = songs[currentSongIndex].durationSeconds; // Menggunakan durasi khusus untuk setiap lagu
    
    // Membuat daftar lagu
    if (songList) {
        songs.forEach((song, index) => {
            const songItem = document.createElement('li');
            songItem.className = 'song-item p-4 flex justify-between items-center hover:bg-yellow-50 cursor-pointer';
            songItem.setAttribute('data-index', index);
            songItem.innerHTML = `
                <div>
                    <h4 class="font-semibold text-gray-800">${song.title}</h4>
                    <p class="text-sm text-gray-600">${song.album}</p>
                </div>
                <div class="flex items-center">
                    <span class="text-gray-500 mr-4">${song.duration}</span>
                    <button class="play-button text-green-600 hover:text-yellow-600 transition-colors">
                        <i class="fas fa-play"></i>
                    </button>
                </div>
            `;
            
            songItem.addEventListener('click', () => {
                playSpecificSong(index);
            });
            
            songList.appendChild(songItem);
        });
    }
    
    // Fungsi player musik
    function updateSongInfo(index) {
        if (currentSongTitle && currentSongAlbum) {
            currentSongTitle.textContent = songs[index].title;
            currentSongAlbum.textContent = songs[index].album;
        }
        
        // Update tampilan daftar lagu
        const allSongItems = document.querySelectorAll('.song-item');
        allSongItems.forEach(item => {
            item.classList.remove('active');
        });
        
        const activeSong = document.querySelector(`.song-item[data-index="${index}"]`);
        if (activeSong) activeSong.classList.add('active');
    }
    
    function playPauseHandler() {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    }
    
    function playSong() {
        isPlaying = true;
        if (playPauseBtn) {
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
        
        // Simulasi pemutaran
        clearInterval(timerInterval);
        timerInterval = setInterval(updateProgress, 1000);
    }
    
    function pauseSong() {
        isPlaying = false;
        if (playPauseBtn) {
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
        
        // Hentikan simulasi
        clearInterval(timerInterval);
    }
    
    function playSpecificSong(index) {
        currentSongIndex = index;
        currentTime = 0;
        updateSongInfo(index);
        updateTimeDisplay();
        playSong();
    }
    
    function prevSongHandler() {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        playSpecificSong(currentSongIndex);
    }
    
    function nextSongHandler() {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        playSpecificSong(currentSongIndex);
    }
    
    function updateProgress() {
        currentTime++;
        if (currentTime >= totalTime) {
            // Otomatis lanjut ke lagu berikutnya
            nextSongHandler();
            return;
        }
        
        updateTimeDisplay();
    }
    
    function updateTimeDisplay() {
        if (progressBar) {
            const percentage = (currentTime / totalTime) * 100;
            progressBar.style.width = `${percentage}%`;
        }
        
        if (currentTimeDisplay) {
            currentTimeDisplay.textContent = formatTime(currentTime);
        }
        
        if (totalTimeDisplay) {
            totalTimeDisplay.textContent = formatTime(totalTime);
        }
    }
    
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    }
    
    // Event listeners untuk player
    if (playPauseBtn) playPauseBtn.addEventListener('click', playPauseHandler);
    if (prevSongBtn) prevSongBtn.addEventListener('click', prevSongHandler);
    if (nextSongBtn) nextSongBtn.addEventListener('click', nextSongHandler);
    
    // Inisialisasi info lagu pertama
    updateSongInfo(currentSongIndex);
    updateTimeDisplay();
}

// ========= EFEK SCROLL DAN ANIMASI =========
function initScrollAnimations() {
    // Menambahkan kelas 'fade-in' ke elemen-elemen yang akan dianimasikan
    const animatableElements = document.querySelectorAll('section > div > div');
    animatableElements.forEach(element => {
        element.classList.add('fade-in');
    });
    
    // Fungsi untuk memeriksa elemen yang terlihat saat scroll
    function checkVisibility() {
        const elements = document.querySelectorAll('.fade-in');
        const windowHeight = window.innerHeight;
        
        elements.forEach(element => {
            const position = element.getBoundingClientRect();
            
            // Jika elemen terlihat dalam viewport
            if (position.top < windowHeight * 0.85) {
                element.classList.add('visible');
            }
        });
    }
    
    // Periksa visibilitas saat pertama kali dimuat
    checkVisibility();
    
    // Tambahkan listener untuk scroll
    window.addEventListener('scroll', checkVisibility);
}

// ========= EFEK PARALLAX UNTUK HEADER =========
window.addEventListener('scroll', function() {
    const header = document.querySelector('header .bg-cover');
    if (header) {
        const scrollPosition = window.scrollY;
        header.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
});
