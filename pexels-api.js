// Script untuk memuat gambar dari Pexels API
document.addEventListener('DOMContentLoaded', function() {
    fetchReggaeImages();
});

// Fungsi untuk mengambil gambar reggae dari Pexels
function fetchReggaeImages() {
    const galleryContainer = document.getElementById('gallery-container');
    
    // Kita menggunakan cara alternatif tanpa API key
    // Untuk implementasi sebenarnya, Anda perlu mendapatkan API key dari Pexels
    const reggaeImages = [
        {
            src: 'https://images.pexels.com/photos/1763067/pexels-photo-1763067.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Musik Reggae dan Rastafari'
        },
        {
            src: 'https://images.pexels.com/photos/811838/pexels-photo-811838.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Musisi dengan Gitar Akustik'
        },
        {
            src: 'https://images.pexels.com/photos/164693/pexels-photo-164693.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Penampilan Musik Reggae'
        },
        {
            src: 'https://images.pexels.com/photos/1001850/pexels-photo-1001850.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Festival Musik Reggae'
        },
        {
            src: 'https://images.pexels.com/photos/2263436/pexels-photo-2263436.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Vibes Musik Jamaika'
        },
        {
            src: 'https://images.pexels.com/photos/534031/pexels-photo-534031.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Pertunjukan Live Reggae'
        },
        {
            src: 'https://images.pexels.com/photos/2191013/pexels-photo-2191013.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Keindahan Jamaika'
        },
        {
            src: 'https://images.pexels.com/photos/1662159/pexels-photo-1662159.jpeg?auto=compress&cs=tinysrgb&w=600',
            caption: 'Inspirasi Musik Karibik'
        }
    ];
    
    // Jika container ditemukan dan kosong, isi dengan gambar
    if (galleryContainer && galleryContainer.children.length === 0) {
        // Tampilkan pesan loading
        galleryContainer.innerHTML = '<div class="col-span-full text-center p-8"><i class="fas fa-spinner fa-spin text-4xl text-yellow-500 mb-4"></i><p>Memuat galeri foto...</p></div>';
        
        // Simulasi loading
        setTimeout(() => {
            // Bersihkan container
            galleryContainer.innerHTML = '';
            
            // Isi dengan gambar dari "API"
            reggaeImages.forEach((image, index) => {
                const galleryCard = document.createElement('div');
                galleryCard.className = 'gallery-card rounded-lg overflow-hidden shadow-lg cursor-pointer transform transition-transform hover:scale-105';
                galleryCard.innerHTML = `
                    <div class="h-64 overflow-hidden">
                        <img src="${image.src}" alt="${image.caption}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='https://via.placeholder.com/600x400?text=Reggae+Music'">
                    </div>
                    <div class="p-4 bg-gray-800">
                        <p class="text-sm text-gray-300">${image.caption}</p>
                    </div>
                `;
                
                galleryCard.addEventListener('click', () => {
                    openLightbox(image.src, image.caption);
                });
                
                galleryContainer.appendChild(galleryCard);
            });
        }, 1500);
    }
}

// Fungsi untuk membuka lightbox (menggunakan lightbox yang sudah ada)
function openLightbox(imageSrc, caption) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    if (lightbox && lightboxImg) {
        lightboxImg.src = imageSrc;
        lightboxImg.alt = caption;
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Mencegah scrolling
    }
}
