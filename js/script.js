/* ==================================================
   RUBAH9 CREATIVE - SCRIPT INTERAKTIF & RINGAN
   ================================================== */

document.addEventListener('DOMContentLoaded', function () {
    // 1. Inisialisasi Animasi AOS (Safe Mode)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 600,
            easing: 'ease-out',
            once: true,
            disableMutationObserver: true
        });
    }

    // 2. Tahun Otomatis di Footer
    const currentYearEl = document.getElementById('currentYear');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // 3. Efek Scroll Navbar
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 30) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 4. Smooth Scroll & Tutup Menu Mobile
    const navLinks = document.querySelectorAll('.navbar-nav a[href^="#"]');
    const navbarCollapse = document.getElementById('navbarNav');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }

                const headerOffset = 65;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Filter Portofolio
    const filterButtons = document.querySelectorAll('.btn-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});

/**
 * Modal Price List
 */
function openPriceListModal(imageSrc, serviceTitle) {
    const modalImg = document.getElementById('modalPriceListImg');
    const modalTitle = document.getElementById('priceListModalLabel');
    
    if (modalImg && modalTitle) {
        modalImg.src = imageSrc;
        modalTitle.textContent = 'Price List - ' + serviceTitle;

        const priceListModal = new bootstrap.Modal(document.getElementById('priceListModal'));
        priceListModal.show();
    }
}

/**
 * Lightbox Galeri
 */
function openLightbox(imageSrc, captionText) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');

    if (lightboxImg && lightboxCaption) {
        lightboxImg.src = imageSrc;
        lightboxCaption.textContent = captionText || 'Rubah9 Creative';

        const generalModal = new bootstrap.Modal(document.getElementById('generalLightboxModal'));
        generalModal.show();
    }
}

/**
 * Form Kontak -> WhatsApp
 */
function sendWhatsAppForm(event) {
    event.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const service = document.getElementById('formService').value;
    const message = document.getElementById('formMessage').value.trim();

    const phoneNumber = '6282285262438';
    let textMessage = `Halo Rubah9 Creative, %0ANama/Bisnis: *${encodeURIComponent(name)}* %0ALayanan: *${encodeURIComponent(service)}* %0A%0APesan:%0A${encodeURIComponent(message)}`;

    window.open(`https://wa.me/${phoneNumber}?text=${textMessage}`, '_blank');
}