/* ===== Hotel Grand Executive - Premium Website JavaScript ===== */

document.addEventListener('DOMContentLoaded', () => {
    // ===== PRELOADER =====
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });

    // Fallback: hide preloader after 3 seconds
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 3000);

    // ===== NAVBAR =====
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const allNavLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    function handleNavScroll() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', handleNavScroll);
    handleNavScroll();

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    function closeMobileMenu() {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    mobileOverlay.addEventListener('click', closeMobileMenu);

    allNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        const scrollY = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                allNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // ===== ANIMATE ON SCROLL (Custom AOS) =====
    const animateElements = document.querySelectorAll('[data-aos]');

    function handleScrollAnimations() {
        const triggerBottom = window.innerHeight * 0.85;

        animateElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const delay = parseInt(el.getAttribute('data-delay')) || 0;

            if (elementTop < triggerBottom) {
                setTimeout(() => {
                    el.classList.add('aos-animate');
                }, delay);
            }
        });
    }

    window.addEventListener('scroll', handleScrollAnimations);
    handleScrollAnimations();

    // ===== COUNTER ANIMATION =====
    const counters = document.querySelectorAll('[data-count]');

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        function updateCounter() {
            current += step;
            if (current < target) {
                el.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                el.textContent = target;
            }
        }

        updateCounter();
    }

    // Observe counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ===== REVIEWS SLIDER =====
    const reviewsTrack = document.getElementById('reviews-track');
    const reviewPrev = document.getElementById('review-prev');
    const reviewNext = document.getElementById('review-next');
    const reviewDotsContainer = document.getElementById('review-dots');
    const reviewCards = document.querySelectorAll('.review-card');

    let currentReview = 0;
    let reviewsPerView = 3;
    let totalDots = 0;

    function updateReviewsPerView() {
        if (window.innerWidth <= 768) {
            reviewsPerView = 1;
        } else if (window.innerWidth <= 1024) {
            reviewsPerView = 2;
        } else {
            reviewsPerView = 3;
        }
        totalDots = Math.max(1, reviewCards.length - reviewsPerView + 1);
        currentReview = Math.min(currentReview, totalDots - 1);
        renderDots();
        slideReviews();
    }

    function renderDots() {
        reviewDotsContainer.innerHTML = '';
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('div');
            dot.classList.add('review-dot');
            if (i === currentReview) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentReview = i;
                slideReviews();
                renderDots();
            });
            reviewDotsContainer.appendChild(dot);
        }
    }

    function slideReviews() {
        if (!reviewCards.length) return;
        const cardWidth = reviewCards[0].offsetWidth + 24; // gap
        const offset = currentReview * cardWidth;
        reviewsTrack.style.transform = `translateX(-${offset}px)`;
    }

    reviewPrev.addEventListener('click', () => {
        currentReview = Math.max(0, currentReview - 1);
        slideReviews();
        renderDots();
    });

    reviewNext.addEventListener('click', () => {
        currentReview = Math.min(totalDots - 1, currentReview + 1);
        slideReviews();
        renderDots();
    });

    window.addEventListener('resize', updateReviewsPerView);
    updateReviewsPerView();

    // Auto-slide reviews
    let reviewAutoSlide = setInterval(() => {
        currentReview = (currentReview + 1) % totalDots;
        slideReviews();
        renderDots();
    }, 5000);

    // Pause on hover
    reviewsTrack.addEventListener('mouseenter', () => clearInterval(reviewAutoSlide));
    reviewsTrack.addEventListener('mouseleave', () => {
        reviewAutoSlide = setInterval(() => {
            currentReview = (currentReview + 1) % totalDots;
            slideReviews();
            renderDots();
        }, 5000);
    });

    // ===== GALLERY LIGHTBOX =====
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let lightboxIndex = 0;
    const galleryImages = [];

    galleryItems.forEach((item, idx) => {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-caption h4');
        galleryImages.push({
            src: img.src,
            alt: img.alt,
            caption: caption ? caption.textContent : ''
        });

        item.addEventListener('click', () => {
            lightboxIndex = idx;
            openLightbox();
        });
    });

    function openLightbox() {
        const imageData = galleryImages[lightboxIndex];
        lightboxImg.src = imageData.src;
        lightboxImg.alt = imageData.alt;
        lightboxCaption.textContent = imageData.caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
        openLightbox();
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
        openLightbox();
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') {
            lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
            openLightbox();
        }
        if (e.key === 'ArrowRight') {
            lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
            openLightbox();
        }
    });

    // ===== BACK TO TOP BUTTON =====
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== BOOKING FORM =====
    const bookingForm = document.getElementById('booking-form');
    const checkInInput = document.getElementById('check-in');
    const checkOutInput = document.getElementById('check-out');

    // Set minimum dates
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    checkInInput.setAttribute('min', todayStr);
    checkOutInput.setAttribute('min', todayStr);

    // Sync check-out minimum with check-in
    checkInInput.addEventListener('change', () => {
        const checkInDate = new Date(checkInInput.value);
        const nextDay = new Date(checkInDate);
        nextDay.setDate(nextDay.getDate() + 1);
        checkOutInput.setAttribute('min', nextDay.toISOString().split('T')[0]);

        if (checkOutInput.value && new Date(checkOutInput.value) <= checkInDate) {
            checkOutInput.value = nextDay.toISOString().split('T')[0];
        }
    });

    // Form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate
        let isValid = true;
        const requiredFields = bookingForm.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            removeError(field);
            if (!field.value.trim()) {
                showError(field, 'This field is required');
                isValid = false;
            }
        });

        // Email validation
        const emailField = document.getElementById('email');
        if (emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
            showError(emailField, 'Please enter a valid email');
            isValid = false;
        }

        // Phone validation
        const phoneField = document.getElementById('phone');
        if (phoneField.value && !/^[\d\s\+\-()]{10,}$/.test(phoneField.value)) {
            showError(phoneField, 'Please enter a valid phone number');
            isValid = false;
        }

        if (isValid) {
            // Show success message
            const formWrapper = bookingForm.parentElement;

            bookingForm.innerHTML = `
                <div class="form-success">
                    <i class="fas fa-check-circle"></i>
                    <h3>Booking Request Sent!</h3>
                    <p>Thank you for your interest in Hotel Grand Executive. Our team will contact you shortly to confirm your reservation.</p>
                    <br>
                    <p style="font-size: 0.85rem; color: #888;">You can also call us directly at <a href="tel:+919372226592" style="color: #b8860b; font-weight: 600;">+91 93722 26592</a></p>
                </div>
            `;
        }
    });

    function showError(field, message) {
        field.classList.add('error');
        const errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        errorEl.textContent = message;
        field.parentElement.appendChild(errorEl);
    }

    function removeError(field) {
        field.classList.remove('error');
        const existing = field.parentElement.querySelector('.error-message');
        if (existing) existing.remove();
    }

    // Remove error on input
    bookingForm.addEventListener('input', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') {
            removeError(e.target);
        }
    });

    // ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===== PARALLAX EFFECT ON HERO =====
    const heroBgImg = document.querySelector('.hero-bg-img');

    function handleParallax() {
        if (window.innerWidth < 768) return;
        const scrolled = window.scrollY;
        const heroHeight = document.querySelector('.hero').offsetHeight;

        if (scrolled < heroHeight) {
            const parallaxOffset = scrolled * 0.3;
            heroBgImg.style.transform = `scale(1.05) translateY(${parallaxOffset}px)`;
        }
    }

    window.addEventListener('scroll', handleParallax);

    // ===== TOUCH SWIPE FOR REVIEWS =====
    let touchStartX = 0;
    let touchEndX = 0;

    reviewsTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    reviewsTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next
                currentReview = Math.min(totalDots - 1, currentReview + 1);
            } else {
                // Swipe right - prev
                currentReview = Math.max(0, currentReview - 1);
            }
            slideReviews();
            renderDots();
        }
    }

    // ===== REVEAL ANIMATIONS FOR TEXT ELEMENTS =====
    function addTextRevealAnimation() {
        const elements = document.querySelectorAll('.section-title, .section-desc, .about-text');
        elements.forEach(el => {
            if (!el.hasAttribute('data-aos')) {
                el.setAttribute('data-aos', 'fade-up');
            }
        });
    }

    addTextRevealAnimation();

    console.log('🏨 Hotel Grand Executive website loaded successfully!');
});
