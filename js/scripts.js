document.addEventListener('DOMContentLoaded', function () {

    /* =========================================
       1. MOBILE NAVIGATION TOGGLE
    ========================================== */
    let navToggle = document.getElementById('navToggle');
    let navLinks = document.getElementById('navLinks');
    let navOverlay = document.getElementById('navOverlay');

    function closeNav() {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    function openNav() {
        navToggle.classList.add('active');
        navLinks.classList.add('active');
        navOverlay.classList.add('active');
        navToggle.setAttribute('aria-expanded', 'true');
    }

    if (navToggle) {
        navToggle.addEventListener('click', function () {
            let isOpen = navLinks.classList.contains('active');
            if (isOpen) {
                closeNav();
            } else {
                openNav();
            }
        });
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', closeNav);
    }

    // Close mobile nav whenever a link is clicked
    if (navLinks) {
        var navLinkAnchors = navLinks.querySelectorAll('a');
        for (let i = 0; i < navLinkAnchors.length; i++) {
            navLinkAnchors[i].addEventListener('click', closeNav);
        }
    }

    // Close mobile nav on resize back to desktop width
    window.addEventListener('resize', function () {
        if (window.innerWidth > 980) {
            closeNav();
        }
    });


    /* =========================================
       2. TESTIMONIALS CAROUSEL
    ========================================== */
    let track = document.getElementById('testimonialsTrack');
    let viewport = document.getElementById('testimonialsViewport');
    let prevBtn = document.getElementById('carouselPrev');
    let nextBtn = document.getElementById('carouselNext');
    let dotsWrap = document.getElementById('carouselDots');

    if (track && viewport) {
        let slides = track.children;
        let slideCount = slides.length;
        let currentIndex = 0;
        let autoplayTimer = null;

        // Build dots
        for (let d = 0; d < slideCount; d++) {
            var dot = document.createElement('button');
            dot.className = 'dot' + (d === 0 ? ' active' : '');
            dot.setAttribute('aria-label', 'Go to testimonial ' + (d + 1));
            (function (index) {
                dot.addEventListener('click', function () {
                    goToSlide(index);
                    restartAutoplay();
                });
            })(d);
            dotsWrap.appendChild(dot);
        }

        function updateDots() {
            let dots = dotsWrap.querySelectorAll('.dot');
            for (let k = 0; k < dots.length; k++) {
                dots[k].classList.toggle('active', k === currentIndex);
            }
        }

        function goToSlide(index) {
            if (index < 0) index = slideCount - 1;
            if (index >= slideCount) index = 0;
            currentIndex = index;
            track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
            updateDots();
        }

        function nextSlide() { goToSlide(currentIndex + 1); }
        function prevSlide() { goToSlide(currentIndex - 1); }

        function startAutoplay() {
            autoplayTimer = setInterval(nextSlide, 6000);
        }

        function restartAutoplay() {
            clearInterval(autoplayTimer);
            startAutoplay();
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                nextSlide();
                restartAutoplay();
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                prevSlide();
                restartAutoplay();
            });
        }

        // Swipe support for touch devices
        let touchStartX = 0;
        let touchEndX = 0;

        viewport.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        viewport.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            let diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 40) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
                restartAutoplay();
            }
        }, { passive: true });

        startAutoplay();
    }


    /* =========================================
       3. NEWSLETTER FORM VALIDATION
    ========================================== */
    let newsletterForm = document.getElementById('newsletterForm');let newsletterEmail = document.getElementById('newsletterEmail');
    let newsletterMessage = document.getElementById('newsletterMessage');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let value = newsletterEmail.value.trim();
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailPattern.test(value)) {
                newsletterMessage.textContent = 'Thanks for subscribing!';
                newsletterMessage.style.color = '#c2ac93';
                newsletterForm.reset();
            } else {
                newsletterMessage.textContent = 'Please enter a valid email address.';
                newsletterMessage.style.color = '#ffb4b4';
            }
        });
    }


    /* =========================================
       4. BACK TO TOP BUTTON
    ========================================== */
    let backToTop = document.getElementById('backToTop');

    function toggleBackToTop() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', toggleBackToTop);
    toggleBackToTop();

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    /* =========================================
       5. HEADER SHADOW ON SCROLL
    ========================================== */
    let siteHeader = document.getElementById('siteHeader');

    function toggleHeaderShadow() {
        if (window.scrollY > 10) {
            siteHeader.style.boxShadow = '0 4px 14px rgba(0,0,0,0.08)';
        } else {
            siteHeader.style.boxShadow = 'none';
        }
    }

    window.addEventListener('scroll', toggleHeaderShadow);
    toggleHeaderShadow();

});