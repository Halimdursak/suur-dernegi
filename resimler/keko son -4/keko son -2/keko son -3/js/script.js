document.addEventListener('DOMContentLoaded', function() {
    // Mobil menü açma/kapama
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('nav ul');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    }

    // Sosyal medya butonları için platform bilgileri
    const buttons = [
        { platform: 'whatsapp', icon: 'fab fa-whatsapp' },
        { platform: 'instagram', icon: 'fab fa-instagram' },
        { platform: 'tiktok', icon: 'fab fa-tiktok' },
        { platform: 'facebook', icon: 'fab fa-facebook-f' }
    ];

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
                alert(`Teşekkürler ${name}! ${amount} TL bağışınız alınmıştır.`);
                donationForm.reset();
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            } else {
                alert('Lütfen tüm zorunlu alanları doldurun.');
            }
        });
    }

    // Hızlı bağış seçenekleri
    document.querySelectorAll('.donation-option').forEach(option => {
        option.addEventListener('click', () => {
            const amountInput = document.getElementById('amount');
            if (amountInput) {
                amountInput.value = option.textContent.replace(' TL', '');
            }
        });
    });

    // Boykot galerisi fonksiyonu
    function initBoykotGallery() {
        const galleryContainer = document.querySelector('.gallery-container');
        const slides = document.querySelectorAll('.gallery-slide');
        const prevBtn = document.querySelector('.gallery-prev');
        const nextBtn = document.querySelector('.gallery-next');
        const dotsContainer = document.querySelector('.gallery-dots');
        
        if (!slides.length || !prevBtn || !nextBtn || !dotsContainer) {
            console.error('Galeri elementleri bulunamadı!');
            return;
        }

        let currentIndex = 0;
        let autoSlideInterval;

        // Noktaları oluştur
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('gallery-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.gallery-dot');

        function showSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentIndex = index;
        }

        function nextSlide() {
            showSlide(currentIndex + 1);
        }

        function prevSlide() {
            showSlide(currentIndex - 1);
        }

        function goToSlide(index) {
            showSlide(index);
        }

        function startAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        // Olay dinleyicileri
        prevBtn.addEventListener('click', () => {
            clearInterval(autoSlideInterval);
            prevSlide();
            startAutoSlide();
        });

        nextBtn.addEventListener('click', () => {
            clearInterval(autoSlideInterval);
            nextSlide();
            startAutoSlide();
        });

        // Klavye kontrolü
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        });

        // Fare ile üzerine gelince duraklat
        galleryContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        galleryContainer.addEventListener('mouseleave', startAutoSlide);

        // Başlangıçta göster ve otomatik geçişi başlat
        showSlide(0);
        startAutoSlide();
    }

    // Galeriyi başlat
    initBoykotGallery();
});