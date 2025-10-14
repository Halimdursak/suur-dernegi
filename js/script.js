document.addEventListener('DOMContentLoaded', function() {
    // Mobil menü açma/kapama
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('nav ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });
    
    // Yumuşak kaydırma (smooth scroll) için bağlantılar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.getAttribute('href') === '#') return;
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                navMenu.classList.remove('show');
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
    
    donateBtn.addEventListener('click', function() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Bağış formu gönderimi
    const donationForm = document.getElementById('donationForm');
    
    donationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const amount = document.getElementById('amount').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const project = document.getElementById('project').value;
        
        console.log('Donation Submitted:', { amount, name, email, phone, project });
        
        alert(`Teşekkürler ${name}! ${amount} TL bağışınız alınmıştır.`);
        
        donationForm.reset();
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Hızlı bağış seçenekleri
    document.querySelectorAll('.donation-option').forEach(option => {
        option.addEventListener('click', function() {
            document.getElementById('amount').value = this.textContent.replace(' TL', '');
        });
    });
    
    // Boykot medya galerisi
    const mediaItems = document.querySelectorAll('.media-item');
    const prevBtn = document.querySelector('.media-prev');
    const nextBtn = document.querySelector('.media-next');
    let currentItem = 0;
    let autoSlide;

    // Hata ayıklama: Elemanların varlığını kontrol et
    if (mediaItems.length === 0) {
        console.error('Hata: .media-item elemanları bulunamadı! HTML yapısını kontrol edin.');
    } else {
        console.log(`Bulunan medya öğeleri: ${mediaItems.length}`);
    }
    if (!prevBtn || !nextBtn) {
        console.error('Hata: .media-prev veya .media-next butonları bulunamadı!');
    }

    function showMediaItem(index) {
        if (index < 0 || index >= mediaItems.length) {
            console.error(`Hata: Geçersiz indeks ${index}. Toplam öğe sayısı: ${mediaItems.length}`);
            return;
        }

        mediaItems.forEach(item => {
            item.classList.remove('active');
            item.style.opacity = '0';
        });

        mediaItems[index].classList.add('active');
        mediaItems[index].style.opacity = '1';
        console.log(`Gösterilen medya öğesi: ${index}`);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentItem = (currentItem - 1 + mediaItems.length) % mediaItems.length;
            showMediaItem(currentItem);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentItem = (currentItem + 1) % mediaItems.length;
            showMediaItem(currentItem);
        });
    }

    // Otomatik galeri geçişi
    function startAutoSlide() {
        autoSlide = setInterval(function() {
            currentItem = (currentItem + 1) % mediaItems.length;
            showMediaItem(currentItem);
        }, 5000);
    }

    startAutoSlide();

    // Butonlara fare ile gelindiğinde otomatik geçişi durdur
    if (prevBtn) prevBtn.addEventListener('mouseenter', () => clearInterval(autoSlide));
    if (nextBtn) nextBtn.addEventListener('mouseenter', () => clearInterval(autoSlide));

    // Fare ayrıldığında otomatik geçişi yeniden başlat
    if (prevBtn) prevBtn.addEventListener('mouseleave', startAutoSlide);
    if (nextBtn) nextBtn.addEventListener('mouseleave', startAutoSlide);

    // İlk öğeyi göster
    showMediaItem(currentItem);
    
    // Sabit header için kaydırma efekti
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    });
});