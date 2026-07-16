document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('services-track');
    const leftBtn = document.querySelector('.left-btn');
    const rightBtn = document.querySelector('.right-btn');
    let cards = document.querySelectorAll('.service-card');

    if (track && leftBtn && rightBtn && cards.length > 0) {

    // 1. Clone cards to create an infinite 360 loop
    const originalCards = Array.from(cards);
    const numCards = originalCards.length;

    // Append clones (visually to the left in RTL)
    originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.classList.add('clone');
        track.appendChild(clone);
    });

    // Prepend clones (visually to the right in RTL)
    // We append them in reverse so prepend maintains original visual order
    originalCards.slice().reverse().forEach(card => {
        const clone = card.cloneNode(true);
        clone.classList.add('clone');
        track.prepend(clone);
    });

    // Update NodeList after DOM manipulation
    cards = document.querySelectorAll('.service-card');

    // 2. Setup Dimensions
    const gap = parseInt(window.getComputedStyle(track).gap) || 24;
    const scrollAmount = originalCards[0].offsetWidth + gap;

    // 3. Initial Centering (Jump to the first original card silently)
    setTimeout(() => {
        track.style.scrollBehavior = 'auto';
        track.style.scrollSnapType = 'none';
        
        // Index of the first original card is exactly `numCards`
        const targetCard = cards[numCards];
        track.scrollLeft = targetCard.offsetLeft - track.clientWidth / 2 + targetCard.offsetWidth / 2;
        
        void track.offsetWidth; // Force reflow
        
        track.style.scrollBehavior = 'smooth';
        track.style.scrollSnapType = 'x mandatory';
        
        updateSelectedCard();
    }, 50);

    // 4. Auto-Scroll Logic
    let autoScrollInterval;

    function startAutoScroll() {
        autoScrollInterval = setInterval(() => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }, 2500); 
    }

    function stopAutoScroll() {
        clearInterval(autoScrollInterval);
    }

    startAutoScroll();

    // Pause on Interaction
    track.addEventListener('mouseenter', stopAutoScroll);
    track.addEventListener('mouseleave', startAutoScroll);
    track.addEventListener('touchstart', stopAutoScroll, { passive: true });
    track.addEventListener('touchend', startAutoScroll);

    rightBtn.addEventListener('click', () => {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        stopAutoScroll();
        startAutoScroll();
    });

    leftBtn.addEventListener('click', () => {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        stopAutoScroll();
        startAutoScroll();
    });

    // 5. Infinite Loop Check on Scroll
    let isJumping = false;

    track.addEventListener('scroll', () => {
        if (isJumping) return;
        requestAnimationFrame(updateSelectedCard);
    });

    function updateSelectedCard() {
        if (isJumping) return;
        
        const trackCenter = track.getBoundingClientRect().left + track.getBoundingClientRect().width / 2;
        let closestCard = null;
        let minDistance = Infinity;
        let closestIndex = 0;

        cards.forEach((card, index) => {
            const cardRect = card.getBoundingClientRect();
            const cardCenter = cardRect.left + cardRect.width / 2;
            const distance = Math.abs(trackCenter - cardCenter);

            if (distance < minDistance) {
                minDistance = distance;
                closestCard = card;
                closestIndex = index;
            }
        });

        cards.forEach(card => card.classList.remove('selected'));
        if (closestCard) {
            closestCard.classList.add('selected');

            // 6. Silent Jump Logic
            // If we are deep enough in the prepended clones (left edge in LTR, right edge in RTL)
            if (closestIndex <= 1) {
                jumpToCard(closestIndex + numCards);
            } 
            // If we are deep enough in the appended clones (right edge in LTR, left edge in RTL)
            else if (closestIndex >= numCards * 2 + 1) {
                jumpToCard(closestIndex - numCards);
            }
        }
    }

    function jumpToCard(targetIndex) {
        isJumping = true;
        track.style.scrollBehavior = 'auto';
        track.style.scrollSnapType = 'none';

        const targetCard = cards[targetIndex];
        const currentCard = document.querySelector('.service-card.selected');
        
        const delta = targetCard.offsetLeft - currentCard.offsetLeft;
        track.scrollLeft += delta;

        void track.offsetWidth; // Force reflow

        targetCard.classList.add('selected');
        currentCard.classList.remove('selected');

        track.style.scrollBehavior = 'smooth';
        track.style.scrollSnapType = 'x mandatory';
        
        setTimeout(() => {
            isJumping = false;
        }, 50);
    }
    }

    // Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
    // Testimonials Slider Logic
    const tTrack = document.getElementById('testimonials-track');
    const tPrevBtn = document.querySelector('.testimonials-section .prev-btn');
    const tNextBtn = document.querySelector('.testimonials-section .next-btn');
    const tCards = document.querySelectorAll('.testimonial-card');
    const tDots = document.querySelectorAll('.slider-dots .dot');

    if (tTrack && tPrevBtn && tNextBtn && tCards.length > 0) {
        const getTScrollAmount = () => {
            const gap = parseInt(window.getComputedStyle(tTrack).gap) || 24;
            return tCards[0].offsetWidth + gap;
        };

        tNextBtn.addEventListener('click', () => {
            tTrack.scrollBy({ left: -getTScrollAmount(), behavior: 'smooth' }); // Negative goes left (forward in RTL)
        });

        tPrevBtn.addEventListener('click', () => {
            tTrack.scrollBy({ left: getTScrollAmount(), behavior: 'smooth' }); // Positive goes right (backward in RTL)
        });

        tTrack.addEventListener('scroll', () => {
            const maxScrollLeft = tTrack.scrollWidth - tTrack.clientWidth;
            if (maxScrollLeft <= 0) return;
            const scrollPercent = Math.abs(tTrack.scrollLeft) / maxScrollLeft;
            const index = Math.min(Math.round(scrollPercent * (tDots.length - 1)), tDots.length - 1);
            
            tDots.forEach(dot => dot.classList.remove('active'));
            if(tDots[index]) tDots[index].classList.add('active');
        });

        tDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const maxScrollLeft = tTrack.scrollWidth - tTrack.clientWidth;
                // In standard RTL, scrollLeft is negative
                const isRTLNative = window.getComputedStyle(tTrack).direction === 'rtl';
                let targetScroll = maxScrollLeft * (index / (tDots.length - 1));
                if (isRTLNative && tTrack.scrollLeft <= 0) {
                     targetScroll = -targetScroll;
                }
                tTrack.scrollTo({ left: targetScroll, behavior: 'smooth' });
            });
        });
    }

    // Floating Navbar Logic
    const navBar = document.querySelector('nav');
    const heroCard = document.querySelector('.hero-card');
    if (navBar && heroCard) {
        window.addEventListener('scroll', () => {
            const triggerPoint = heroCard.offsetTop + heroCard.offsetHeight - 80;
            const wasFloating = navBar.classList.contains('floating');
            if (window.scrollY > triggerPoint) {
                navBar.classList.add('floating');
            } else {
                navBar.classList.remove('floating');
            }
            // Close mobile menu when floating state changes to prevent positioning issues
            const isFloating = navBar.classList.contains('floating');
            if (wasFloating !== isFloating) {
                const mMenu = document.getElementById('mobile-nav-menu');
                const mBtn = document.getElementById('mobile-menu-btn');
                if (mMenu && mMenu.classList.contains('open')) {
                    mMenu.classList.remove('open');
                    if (mBtn) {
                        mBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                    }
                }
            }
        });
    }


    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNavMenu = document.getElementById('mobile-nav-menu');

    if (mobileMenuBtn && mobileNavMenu) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mobileNavMenu.classList.toggle('open');
            mobileMenuBtn.innerHTML = isOpen
                ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
                : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
        });

        // Close on link click
        mobileNavMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNavMenu.classList.remove('open');
                mobileMenuBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (mobileNavMenu.classList.contains('open') && !mobileNavMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileNavMenu.classList.remove('open');
                mobileMenuBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            }
        });
    }

    // Video Modal Logic
    const youtubeBtn = document.querySelector('.youtube-btn');
    const videoModal = document.getElementById('video-modal');
    const closeVideoModal = document.getElementById('close-video-modal');
    const promoVideo = document.getElementById('promo-video');

    if (youtubeBtn && videoModal && closeVideoModal && promoVideo) {
        youtubeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            videoModal.classList.add('active');
            promoVideo.play();
        });

        closeVideoModal.addEventListener('click', () => {
            videoModal.classList.remove('active');
            promoVideo.pause();
            promoVideo.currentTime = 0;
        });

        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.classList.remove('active');
                promoVideo.pause();
                promoVideo.currentTime = 0;
            }
        });
    }
});