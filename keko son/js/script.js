document.addEventListener('DOMContentLoaded', function() {
    // Mobil menü açma/kapama
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('nav ul');
    const header = document.querySelector('header');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    } else {
        console.warn('Mobil menü butonu veya navigasyon menüsü bulunamadı.');
    }

    // Danışmanların sosyal medya linkleri
    const counselors = {
        "Dr. Ayşe Yılmaz": {
            whatsapp: "https://wa.me/905123456789",
            instagram: "https://www.instagram.com/ayseyilmaz_psk",
            tiktok: "https://www.tiktok.com/@ayseyilmaz_psk",
            facebook: "https://www.facebook.com/ayseyilmaz_psk"
        },
        "Uzm. Psk. Mehmet Kaya": {
            whatsapp: "https://wa.me/905987654321",
            instagram: "https://www.instagram.com/mehmetkaya_psk",
            tiktok: "https://www.tiktok.com/@mehmetkaya_psk",
            facebook: "https://www.facebook.com/mehmetkaya_psk"
        }
    };

    // Sosyal medya butonlarını ekleme
    const counselorCards = document.querySelectorAll('.counselor-card');
    counselorCards.forEach(card => {
        const counselorName = card.getAttribute('data-counselor');
        const counselor = counselors[counselorName];
        if (counselor) {
            const socialButtonsDiv = card.querySelector('.social-buttons');
            if (socialButtonsDiv) {
                const buttons = [
                    { platform: 'whatsapp', icon: 'fab fa-whatsapp' },
                    { platform: 'instagram', icon: 'fab fa-instagram' },
                    { platform: 'tiktok', icon: 'fab fa-tiktok' },
                    { platform: 'facebook', icon: 'fab fa-facebook-f' }
                ];
                buttons.forEach(btn => {
                    if (counselor[btn.platform]) {
                        const link = document.createElement('a');
                        link.href = counselor[btn.platform];
                        link.className = 'social-btn';
                        link.target = '_blank';
                        link.innerHTML = `<i class="${btn.icon}"></i>`;
                        socialButtonsDiv.appendChild(link);
                    }
                });
            } else {
                console.warn(`Sosyal medya butonları div'i bulunamadı: ${counselorName}`);
            }
        } else {
            console.warn(`Danışman bulunamadı: ${counselorName}`);
        }
    });

    // Yumuşak kaydırma (smooth scroll) için bağlantılar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            if (this.getAttribute('href') === '#') return;

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                navMenu?.classList.remove('show');
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            } else {
                console.warn(`Hedef bulunamadı: ${this.getAttribute('href')}`);
            }
        });
    });

    // Bağış modal penceresi
    const donateBtn = document.getElementById('donateBtn');
    const modal = document.getElementById('donationModal');
    const closeBtn = document.querySelector('.close');

    if (donateBtn && modal && closeBtn) {
        donateBtn.addEventListener('click', () => {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        window.addEventListener('click', e => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    } else {
        console.warn('Bağış modalı için gerekli elemanlar eksik: donateBtn, modal veya closeBtn');
    }

    // Bağış formu gönderimi
    const donationForm = document.getElementById('donationForm');
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const amount = document.getElementById('amount')?.value;
            const name = document.getElementById('name')?.value;
            const email = document.getElementById('email')?.value;
            const phone = document.getElementById('phone')?.value;
            const project = document.getElementById('project')?.value;

            if (amount && name && email && phone) {
                console.log('Donation Submitted:', { amount, name, email, phone, project });
                alert(`Teşekkürler ${name}! ${amount} TL bağışınız alınmıştır.`);
                donationForm.reset();
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            } else {
                console.warn('Bağış formu eksik dolduruldu.');
                alert('Lütfen tüm zorunlu alanları doldurun.');
            }
        });
    } else {
        console.warn('Bağış formu bulunamadı.');
    }

    // Hızlı bağış seçenekleri
    document.querySelectorAll('.donation-option').forEach(option => {
        option.addEventListener('click', () => {
            const amountInput = document.getElementById('amount');
            if (amountInput) {
                amountInput.value = option.textContent.replace(' TL', '');
            } else {
                console.warn('Bağış miktarı input alanı bulunamadı.');
            }
        });
    });

    // Boykot medya galerisi
// Boykot medya galerisi
function initBoykotGallery() {
    const mediaItems = document.querySelectorAll('.media-item');
    const prevBtn = document.querySelector('.media-prev');
    const nextBtn = document.querySelector('.media-next');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    let autoSlideInterval;

    if (!mediaItems.length || !prevBtn || !nextBtn || !dots.length) {
        console.warn('Boykot galerisi elemanları eksik');
        return;
    }

    function showItem(index) {
        // Döngüsel geçiş için
        if (index < 0) index = mediaItems.length - 1;
        if (index >= mediaItems.length) index = 0;
        
        currentIndex = index;
        
        // Tüm öğeleri gizle
        mediaItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Aktif öğeyi göster
        mediaItems[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }

    function nextItem() {
        showItem(currentIndex + 1);
    }

    function prevItem() {
        showItem(currentIndex - 1);
    }

    function goToItem(index) {
        showItem(index);
    }

    function startAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextItem, 5000);
    }

    // Olay dinleyicileri
    prevBtn.addEventListener('click', () => {
        clearInterval(autoSlideInterval);
        prevItem();
        startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
        clearInterval(autoSlideInterval);
        nextItem();
        startAutoSlide();
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(autoSlideInterval);
            const index = parseInt(dot.getAttribute('data-index'));
            goToItem(index);
            startAutoSlide();
        });
    });

    // Klavye kontrolü
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextItem();
        if (e.key === 'ArrowLeft') prevItem();
    });

    // Fare ile üzerine gelince duraklat
    const gallery = document.querySelector('.media-wrapper');
    if (gallery) {
        gallery.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        gallery.addEventListener('mouseleave', startAutoSlide);
    }

    // Başlangıçta göster ve otomatik geçişi başlat
    showItem(0);
    startAutoSlide();
}

// Sayfa yüklendiğinde galeriyi başlat
document.addEventListener('DOMContentLoaded', initBoykotGallery);