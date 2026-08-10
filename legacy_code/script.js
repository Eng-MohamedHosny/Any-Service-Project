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
    let tCards = document.querySelectorAll('.testimonial-card');
    const tDots = document.querySelectorAll('.slider-dots .dot');

    if (tTrack && tPrevBtn && tNextBtn && tCards.length > 0) {
        const originalTCards = Array.from(tCards);
        const numTCards = originalTCards.length;

        // Append clones
        originalTCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone');
            tTrack.appendChild(clone);
        });

        // Prepend clones
        originalTCards.slice().reverse().forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone');
            tTrack.prepend(clone);
        });

        tCards = document.querySelectorAll('.testimonial-card');
        
        const gap = parseInt(window.getComputedStyle(tTrack).gap) || 24;
        let tScrollAmount = originalTCards[0].offsetWidth + gap;

        // Initial Centering
        setTimeout(() => {
            tTrack.style.scrollBehavior = 'auto';
            tTrack.style.scrollSnapType = 'none';
            
            const targetCard = tCards[numTCards];
            tTrack.scrollLeft = targetCard.offsetLeft - tTrack.clientWidth / 2 + targetCard.offsetWidth / 2;
            
            void tTrack.offsetWidth; // Force reflow
            
            tTrack.style.scrollBehavior = 'smooth';
            tTrack.style.scrollSnapType = 'x mandatory';
            
            updateSelectedTCard();
        }, 50);

        let tIsJumping = false;

        function goToTCard(direction) {
            const currentCard = tTrack.querySelector('.testimonial-card.selected');
            if (!currentCard) return;
            const currentIndex = Array.from(tCards).indexOf(currentCard);
            let nextIndex = currentIndex + direction;
            if (nextIndex < 0) nextIndex = 0;
            if (nextIndex >= tCards.length) nextIndex = tCards.length - 1;

            const targetCard = tCards[nextIndex];
            tTrack.scrollTo({
                left: targetCard.offsetLeft - tTrack.clientWidth / 2 + targetCard.offsetWidth / 2,
                behavior: 'smooth'
            });
        }

        let tAutoScrollInterval;

        function startTAutoScroll() {
            tAutoScrollInterval = setInterval(() => {
                goToTCard(1);
            }, 3000); 
        }

        function stopTAutoScroll() {
            clearInterval(tAutoScrollInterval);
        }

        startTAutoScroll();

        // Pause on Interaction
        tTrack.addEventListener('mouseenter', stopTAutoScroll);
        tTrack.addEventListener('mouseleave', startTAutoScroll);
        tTrack.addEventListener('touchstart', stopTAutoScroll, { passive: true });
        tTrack.addEventListener('touchend', startTAutoScroll);

        tNextBtn.addEventListener('click', () => {
            goToTCard(1);
            stopTAutoScroll();
            startTAutoScroll();
        });

        tPrevBtn.addEventListener('click', () => {
            goToTCard(-1);
            stopTAutoScroll();
            startTAutoScroll();
        });

        tTrack.addEventListener('scroll', () => {
            if (tIsJumping) return;
            requestAnimationFrame(updateSelectedTCard);
        });

        function updateSelectedTCard() {
            if (tIsJumping) return;
            
            const trackCenter = tTrack.getBoundingClientRect().left + tTrack.getBoundingClientRect().width / 2;
            let closestCard = null;
            let minDistance = Infinity;
            let closestIndex = 0;

            tCards.forEach((card, index) => {
                const cardRect = card.getBoundingClientRect();
                const cardCenter = cardRect.left + cardRect.width / 2;
                const distance = Math.abs(trackCenter - cardCenter);

                if (distance < minDistance) {
                    minDistance = distance;
                    closestCard = card;
                    closestIndex = index;
                }
            });

            tCards.forEach(card => card.classList.remove('selected'));
            if (closestCard) {
                closestCard.classList.add('selected');

                // Silent Jump Logic
                if (closestIndex <= 1) {
                    jumpToTCard(closestIndex + numTCards);
                } 
                else if (closestIndex >= numTCards * 2 + 1) {
                    jumpToTCard(closestIndex - numTCards);
                }

                // Update Dots
                let originalIndex = closestIndex - numTCards;
                if (originalIndex < 0) originalIndex += numTCards;
                if (originalIndex >= numTCards) originalIndex -= numTCards;
                
                tDots.forEach(dot => dot.classList.remove('active'));
                if(tDots[originalIndex]) tDots[originalIndex].classList.add('active');
            }
        }

        function jumpToTCard(targetIndex) {
            tIsJumping = true;
            tTrack.style.scrollBehavior = 'auto';
            tTrack.style.scrollSnapType = 'none';

            const targetCard = tCards[targetIndex];
            const currentCard = tTrack.querySelector('.testimonial-card.selected');
            
            tTrack.scrollLeft = targetCard.offsetLeft - tTrack.clientWidth / 2 + targetCard.offsetWidth / 2;

            void tTrack.offsetWidth;

            targetCard.classList.add('selected');
            if (currentCard) currentCard.classList.remove('selected');

            tTrack.style.scrollBehavior = 'smooth';
            tTrack.style.scrollSnapType = 'x mandatory';
            
            setTimeout(() => {
                tIsJumping = false;
            }, 50);
        }

        // Dot Click Logic
        tDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const targetIndex = index + numTCards;
                const targetCard = tCards[targetIndex];
                
                tTrack.scrollTo({
                    left: targetCard.offsetLeft - tTrack.clientWidth / 2 + targetCard.offsetWidth / 2,
                    behavior: 'smooth'
                });
            });
        });
    }

    // Floating Navbar Logic
    const navBar = document.querySelector('nav');
    if (navBar) {
        window.addEventListener('scroll', () => {
            const triggerPoint = 150; // trigger point in pixels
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
            // Removed promoVideo.play(); to prevent auto-start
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

    // FB Video Modal Logic
    const fbBtn = document.querySelector('.fb-btn');
    const fbVideoModal = document.getElementById('fb-video-modal');
    const closeFbVideoModal = document.getElementById('close-fb-video-modal');
    const fbPromoVideo = document.getElementById('fb-promo-video');

    if (fbBtn && fbVideoModal && closeFbVideoModal && fbPromoVideo) {
        fbBtn.addEventListener('click', (e) => {
            e.preventDefault();
            fbVideoModal.classList.add('active');
        });

        closeFbVideoModal.addEventListener('click', () => {
            fbVideoModal.classList.remove('active');
            fbPromoVideo.pause();
            fbPromoVideo.currentTime = 0;
        });

        fbVideoModal.addEventListener('click', (e) => {
            if (e.target === fbVideoModal) {
                fbVideoModal.classList.remove('active');
                fbPromoVideo.pause();
                fbPromoVideo.currentTime = 0;
            }
        });
    }

    // IG Audio Modal Logic
    const igBtn = document.querySelector('.ig-btn');
    const igAudioModal = document.getElementById('ig-audio-modal');
    const closeIgAudioModal = document.getElementById('close-ig-audio-modal');
    const igPromoAudio = document.getElementById('ig-promo-audio');

    if (igBtn && igAudioModal && closeIgAudioModal && igPromoAudio) {
        igBtn.addEventListener('click', (e) => {
            e.preventDefault();
            igAudioModal.classList.add('active');
        });

        closeIgAudioModal.addEventListener('click', () => {
            igAudioModal.classList.remove('active');
            igPromoAudio.pause();
            igPromoAudio.currentTime = 0;
        });

        igAudioModal.addEventListener('click', (e) => {
            if (e.target === igAudioModal) {
                igAudioModal.classList.remove('active');
                igPromoAudio.pause();
                igPromoAudio.currentTime = 0;
            }
        });
    }

    // Quick Services Slider Logic
    const qsTrack = document.getElementById('qs-track');
    const qsBtnPrev = document.getElementById('qs-btn-prev');
    const qsBtnNext = document.getElementById('qs-btn-next');

    if (qsTrack && qsBtnPrev && qsBtnNext) {
        // Calculate the width of one card plus gap to scroll
        const getScrollAmount = () => {
            const card = qsTrack.querySelector('.qs-card');
            if (!card) return 300;
            const style = window.getComputedStyle(qsTrack);
            const gap = parseInt(style.gap) || 0;
            return card.offsetWidth + gap;
        };

        qsBtnPrev.addEventListener('click', () => {
            // "Previous" in RTL goes right
            qsTrack.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });

        qsBtnNext.addEventListener('click', () => {
            // "Next" in RTL goes left
            qsTrack.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }

    // Forward clicks on main categories to subcategories view
    const allCategoryCards = document.querySelectorAll('.s-card, .service-card');
    allCategoryCards.forEach(card => {
        // Only apply if the card contains an h3 with the category name
        const titleEl = card.querySelector('h3');
        if (titleEl) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                const categoryName = titleEl.textContent.trim();
                const params = new URLSearchParams({ category: categoryName });
                window.location.href = 'services.html?' + params.toString();
            });
        }
    });
});

// Profile Dropdown Logic
document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        const loginBtn = document.getElementById('loginBtn');
        const profileContainer = document.getElementById('profileContainer');
        if (loginBtn && profileContainer) {
            loginBtn.style.display = 'none';
            profileContainer.style.display = 'flex';
        }
    }
});

function toggleProfileDropdown(event) {
    event.stopPropagation();
    const dropdown = document.getElementById('profileDropdown');
    const arrow = document.querySelector('.dropdown-arrow');
    dropdown.classList.toggle('show');
    if(dropdown.classList.contains('show')){
        arrow.style.transform = 'rotate(180deg)';
    } else {
        arrow.style.transform = 'rotate(0deg)';
    }
}

function logout(event) {
    event.preventDefault();
    localStorage.removeItem('isLoggedIn');
    window.location.reload();
}

window.addEventListener('click', function(event) {
    if (!event.target.closest('.profile-dropdown-container')) {
        const dropdown = document.getElementById('profileDropdown');
        const arrow = document.querySelector('.dropdown-arrow');
        if (dropdown && dropdown.classList.contains('show')) {
            dropdown.classList.remove('show');
            if(arrow) arrow.style.transform = 'rotate(0deg)';
        }
    }
});