document.addEventListener('DOMContentLoaded', function() {
    // Mobil menü açma/kapama
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('nav ul');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    }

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
    const donateBtn = document.querySelector('.donate-btn');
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

    // Yardım Faaliyetleri Slider'ları
    document.querySelectorAll('.activity-slider').forEach(slider => {
        const container = slider.querySelector('.slider-container');
        const slides = slider.querySelectorAll('.slider-slide');
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        
        let currentIndex = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[index].classList.add('active');
            currentIndex = index;
        }
        
        function nextSlide() {
            let nextIndex = currentIndex + 1;
            if (nextIndex >= slides.length) nextIndex = 0;
            showSlide(nextIndex);
        }
        
        function prevSlide() {
            let prevIndex = currentIndex - 1;
            if (prevIndex < 0) prevIndex = slides.length - 1;
            showSlide(prevIndex);
        }
        
        // Olay dinleyicileri
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        // Başlangıçta göster
        showSlide(0);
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

    // Destek Modal Fonksiyonları
    const supportModal = document.getElementById('supportModal');
    const supportBtns = document.querySelectorAll('.support-btn');
    const modalProject = document.getElementById('modal-project');
    const modalDescription = document.getElementById('modal-description');
    const modalIban = document.getElementById('modal-iban');
    const closeSupportModal = document.querySelector('#supportModal .close');
    
    // IBAN numaraları
    const ibans = {
        "Gazze Yardım Çalışmaları": "TR76 0001 0023 4567 8910 1112 13",
        "Afrika Yardımları": "TR76 0001 0023 4567 8910 1112 14",
        "Kur'an-ı Kerim Dağıtımları": "TR76 0001 0023 4567 8910 1112 15",
        "Yemek Yardımları": "TR76 0001 0023 4567 8910 1112 16",
        "Afrika Kurban Yardımları": "TR76 0001 0023 4567 8910 1112 17",
        "Su Kuyuları": "TR76 0001 0023 4567 8910 1112 18"
    };
    
    // Destek ol butonlarına tıklama
    supportBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const project = btn.dataset.project;
            modalProject.textContent = project;
            modalDescription.textContent = `${project} projemize destek olmak için aşağıdaki IBAN numarasına bağış yapabilirsiniz:`;
            modalIban.textContent = ibans[project] || ibans["Afrika Yardımları"];
            supportModal.style.display = "block";
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Modal kapatma
    closeSupportModal.addEventListener('click', () => {
        supportModal.style.display = "none";
        document.body.style.overflow = 'auto';
    });
    
    // Modal dışına tıklayarak kapatma
    window.addEventListener('click', e => {
        if (e.target === supportModal) {
            supportModal.style.display = "none";
            document.body.style.overflow = 'auto';
        }
    });
    
    // IBAN kopyalama fonksiyonu
    window.copyIban = function() {
        const ibanText = document.getElementById('modal-iban').textContent;
        navigator.clipboard.writeText(ibanText)
            .then(() => {
                alert('IBAN numarası panoya kopyalandı: ' + ibanText);
            })
            .catch(err => {
                console.error('IBAN kopyalanamadı:', err);
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = ibanText;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                alert('IBAN numarası kopyalandı: ' + ibanText);
            });
    };
});