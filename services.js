        // Search functionality
        const searchInput = document.getElementById('services-search');
        const cards = document.querySelectorAll('.sp-card');
        const noResultsState = document.getElementById('no-results-state');
        const servicesGrid = document.getElementById('services-grid');

        const categoriesData = [
            { id: 1, main_category: "النظافة والتعقيم", sub_categories: ["تنظيف منازل", "تنظيف شقق بعد التشطيب", "سجاد", "كنب ومفروشات", "خزانات", "تعقيم المنازل", "زجاج", "رخام"] },
            { id: 2, main_category: "التشطيب والإصلاح", sub_categories: ["جبس بورد", "سيراميك ورخام وبلاط", "حدادة وألوميتال", "إصلاح أبواب وشبابيك", "نقاشة"] },
            { id: 3, main_category: "الصيانة المنزلية", sub_categories: ["سباكة", "نقاشة", "كهربائي", "نجار", "حداد", "فني تكييف", "فني أجهزة"] },
            { id: 4, main_category: "النقل والتركيب", sub_categories: ["عفش", "فك وتركيب", "تغليف", "ونش"] },
            { id: 5, main_category: "الأنظمة الأمنية والضمان", sub_categories: ["تركيب كاميرات", "تركيب إنتركم", "تركيب إنذار", "حلول security"] },
            { id: 6, main_category: "الخدمات اليومية والرعاية", sub_categories: ["رعاية كبار السن", "رعاية الأطفال"] },
            { id: 7, main_category: "خدمات الحدائق والمساحات الخارجية", sub_categories: ["تنسيق الحدائق", "قص الأشجار", "تركيب شبكات الري", "تنظيف الحدائق"] },
            { id: 8, main_category: "صيانة السيارات", sub_categories: ["صيانة دورية", "فحص الأعطال", "تغيير الزيوت", "إطارات", "غسيل سيارات"] }
        ];

        function normalizeArabic(text) {
            return text.replace(/[أإآا]/g, 'ا')
                       .replace(/ة/g, 'ه')
                       .replace(/ي/g, 'ى');
        }

        searchInput.addEventListener('input', function () {
            const query = normalizeArabic(this.value.trim().toLowerCase());
            
            if (query === '') {
                cards.forEach(card => card.style.display = '');
                noResultsState.style.display = 'none';
                servicesGrid.style.display = '';
                return;
            }

            let hasVisibleCards = false;

            cards.forEach(card => {
                const title = card.querySelector('h3').textContent.trim();
                const normalizedTitle = normalizeArabic(title.toLowerCase());
                
                // Find corresponding data object
                const dataObj = categoriesData.find(cat => normalizeArabic(cat.main_category.toLowerCase()) === normalizedTitle);
                
                let isMatch = false;
                
                if (dataObj) {
                    // Check if query matches main category
                    if (normalizedTitle.includes(query)) {
                        isMatch = true;
                    } else {
                        // Check if query matches any sub category
                        const subMatch = dataObj.sub_categories.some(sub => 
                            normalizeArabic(sub.toLowerCase()).includes(query)
                        );
                        if (subMatch) {
                            isMatch = true;
                        }
                    }
                } else {
                    // Fallback just in case dataObj is not found
                    if (normalizedTitle.includes(query)) isMatch = true;
                }

                if (isMatch) {
                    card.style.display = '';
                    hasVisibleCards = true;
                } else {
                    card.style.display = 'none';
                }
            });

            if (hasVisibleCards) {
                noResultsState.style.display = 'none';
                servicesGrid.style.display = '';
            } else {
                noResultsState.style.display = 'flex';
                servicesGrid.style.display = 'none';
            }
        });

        // Dynamic placeholder typing effect
        const placeholderPhrases = [
            "ابحث عن: تنظيف منازل...", 
            "ابحث عن: سباكة...", 
            "ابحث عن: تركيب كاميرات...", 
            "ابحث عن: فني تكييف...", 
            "ابحث عن: نقاشة...", 
            "ابحث عن: عفش ونقل..."
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isPausedForTyping = false;
        let typingTimeout;

        function typePlaceholder() {
            if (isPausedForTyping) return;

            const currentPhrase = placeholderPhrases[phraseIndex];

            if (isDeleting) {
                searchInput.setAttribute('placeholder', currentPhrase.substring(0, charIndex - 1));
                charIndex--;
            } else {
                searchInput.setAttribute('placeholder', currentPhrase.substring(0, charIndex + 1));
                charIndex++;
            }

            // Typing speed: slower for typing, faster for deleting
            let typeSpeed = isDeleting ? 30 : 80;

            if (!isDeleting && charIndex === currentPhrase.length) {
                // Word is fully typed, pause before deleting
                typeSpeed = 1500;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                // Word is fully deleted, move to next word
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % placeholderPhrases.length;
                typeSpeed = 500; // Pause briefly before typing next word
            }

            typingTimeout = setTimeout(typePlaceholder, typeSpeed);
        }

        // Start the animation
        typePlaceholder();

        // Handle user interaction (pause animation if user focuses the input)
        searchInput.addEventListener('focus', () => {
            isPausedForTyping = true;
            clearTimeout(typingTimeout);
            searchInput.setAttribute('placeholder', 'ابحث عن خدمة...');
        });

        // Resume animation if input is empty upon losing focus
        searchInput.addEventListener('blur', () => {
            if (searchInput.value.trim() === '') {
                isPausedForTyping = false;
                charIndex = 0;
                isDeleting = false;
                typePlaceholder();
            }
        });

        // Discrete step-by-step slider for RTL
        const track = document.getElementById('qs-track');
        const trackContainer = document.querySelector('.qs-track-container');
        const btnPrev = document.getElementById('qs-btn-prev');
        const btnNext = document.getElementById('qs-btn-next');

        if (track && trackContainer) {
            const originalCards = Array.from(track.children);
            const numOriginalCards = originalCards.length;
            
            // Clone all original cards to the end to ensure seamless looping
            originalCards.forEach(card => {
                const clone = card.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true');
                track.appendChild(clone);
            });

            let currentIndex = 0;
            let autoSlideInterval;
            let isHovering = false;
            let isTransitioning = false;

            function getItemWidth() {
                const cardWidth = originalCards[0].offsetWidth;
                const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
                return cardWidth + gap;
            }

            function updateSliderPosition(animate = true) {
                if (animate) {
                    track.style.transition = 'transform 0.5s ease-in-out';
                    isTransitioning = true;
                    setTimeout(() => {
                        isTransitioning = false;
                    }, 500);
                } else {
                    track.style.transition = 'none';
                    isTransitioning = false;
                }
                const itemWidth = getItemWidth();
                // In RTL, translating positive X moves the track right, revealing items on the left
                track.style.transform = `translateX(${currentIndex * itemWidth}px)`;
            }

            function moveToNext() {
                if (isTransitioning) return;
                currentIndex++;
                updateSliderPosition(true);

                // If we reached the first cloned card
                if (currentIndex === numOriginalCards) {
                    // Wait for transition to finish, then snap back
                    setTimeout(() => {
                        currentIndex = 0;
                        updateSliderPosition(false);
                    }, 500); // matches CSS transition duration
                }
            }

            function moveToPrev() {
                if (isTransitioning) return;
                if (currentIndex === 0) {
                    // Instantly snap to the cloned version
                    currentIndex = numOriginalCards;
                    updateSliderPosition(false);
                    
                    // Force a reflow so the instant jump takes effect
                    track.offsetHeight; 
                }
                currentIndex--;
                updateSliderPosition(true);
            }

            function startAutoSlide() {
                if (!autoSlideInterval && !isHovering) {
                    autoSlideInterval = setInterval(moveToNext, 3000); // Slide every 3 seconds
                }
            }

            function stopAutoSlide() {
                clearInterval(autoSlideInterval);
                autoSlideInterval = null;
            }

            function resetAutoSlide() {
                stopAutoSlide();
                startAutoSlide();
            }

            startAutoSlide();

            // Pause on hover
            trackContainer.addEventListener('mouseenter', () => {
                isHovering = true;
                stopAutoSlide();
            });
            trackContainer.addEventListener('mouseleave', () => {
                isHovering = false;
                startAutoSlide();
            });

            // Adjust on resize
            window.addEventListener('resize', () => {
                updateSliderPosition(false);
            });

            // Manual controls
            if (btnPrev && btnNext) {
                btnNext.addEventListener('click', () => {
                    moveToNext();
                    resetAutoSlide();
                });
                
                btnPrev.addEventListener('click', () => {
                    moveToPrev();
                    resetAutoSlide();
                });
            }
        }

        // Mobile menu
        const mobileBtn  = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-nav-menu');
        if (mobileBtn && mobileMenu) {
            mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
        }

        // ── View Switcher: Main → Sub Categories ─────────────────────────
        const mainHeroSection  = document.getElementById('main-hero-section');
        const gridSection      = document.getElementById('services-grid-section');
        const subView          = document.getElementById('sub-view');
        const subViewTitle     = document.getElementById('sub-view-title');
        const subViewDesc      = document.getElementById('sub-view-desc');
        const subViewImg       = document.getElementById('sub-view-img');
        const subCategoriesGrid = document.getElementById('sub-categories-grid');
        const subBackBtn       = document.getElementById('sub-back-btn');

        let currentView = 'main';

        function showMainView() {
            currentView = 'main';
            subView.style.opacity = '0';
            setTimeout(() => {
                subView.style.display = 'none';
                mainHeroSection.style.display = '';
                gridSection.style.display = '';
                mainHeroSection.style.opacity = '0';
                gridSection.style.opacity = '0';
                requestAnimationFrame(() => {
                    mainHeroSection.style.transition = 'opacity 0.4s ease';
                    gridSection.style.transition = 'opacity 0.4s ease';
                    mainHeroSection.style.opacity = '1';
                    gridSection.style.opacity = '1';
                });
            }, 300);
        }

        // ── Sub-Category Search & Animation ──────────────────────────────
        const subSearchInput = document.getElementById('sub-search');
        let subPlaceholderPhrases = [];
        let subPhraseIndex = 0;
        let subCharIndex = 0;
        let subIsDeleting = false;
        let subIsPausedForTyping = false;
        let subTypingTimeout;

        function typeSubPlaceholder() {
            if (subIsPausedForTyping || subPlaceholderPhrases.length === 0) return;

            const currentPhrase = subPlaceholderPhrases[subPhraseIndex];
            
            if (subIsDeleting) {
                subSearchInput.setAttribute('placeholder', currentPhrase.substring(0, subCharIndex));
                subCharIndex--;
            } else {
                subSearchInput.setAttribute('placeholder', currentPhrase.substring(0, subCharIndex));
                subCharIndex++;
            }

            let typeSpeed = subIsDeleting ? 30 : 80;

            if (!subIsDeleting && subCharIndex === currentPhrase.length + 1) {
                typeSpeed = 1500;
                subIsDeleting = true;
            } else if (subIsDeleting && subCharIndex === 0) {
                subIsDeleting = false;
                subPhraseIndex = (subPhraseIndex + 1) % subPlaceholderPhrases.length;
                typeSpeed = 500;
            }

            subTypingTimeout = setTimeout(typeSubPlaceholder, typeSpeed);
        }

        subSearchInput.addEventListener('focus', () => {
            subIsPausedForTyping = true;
            clearTimeout(subTypingTimeout);
            subSearchInput.setAttribute('placeholder', 'ابحث عن خدمة...');
        });

        subSearchInput.addEventListener('blur', () => {
            if (subSearchInput.value.trim() === '') {
                subIsPausedForTyping = false;
                subCharIndex = 0;
                subIsDeleting = false;
                typeSubPlaceholder();
            }
        });

        // Filter sub-categories on input
        subSearchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            const subCards = document.querySelectorAll('#sub-categories-grid .sub-sp-card');
            
            subCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                if (title.includes(query)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });

        function showSubView(catId, catName, catImg, catDesc) {
            const catData = categoriesData.find(c => c.id === catId);
            if (!catData) return;

            // Update typing animation with current category's sub-categories
            clearTimeout(subTypingTimeout);
            subPlaceholderPhrases = catData.sub_categories.map(sub => `ابحث عن: ${sub}...`);
            subPhraseIndex = 0;
            subCharIndex = 0;
            subIsDeleting = false;
            subIsPausedForTyping = false;
            subSearchInput.value = ''; // clear previous search
            subSearchInput.dispatchEvent(new Event('input')); // reset filter
            typeSubPlaceholder();

            // Pick random 2–5 sub-categories
            const allSubs = [...catData.sub_categories];
            const count   = Math.min(Math.floor(Math.random() * 4) + 2, allSubs.length);
            const shuffled = allSubs.sort(() => Math.random() - 0.5).slice(0, count);

            // Populate sub-categories grid
            subCategoriesGrid.innerHTML = shuffled.map(sub => `
                <div class="sp-card sub-sp-card">
                    <div class="sp-card-img">
                        <img src="${catImg}" alt="${sub}" loading="lazy">
                    </div>
                    <div class="sp-card-content">
                        <h3>${sub}</h3>
                        <p>أفضل الفنيين المتخصصين لتقديم خدمات ${sub} بأعلى جودة.</p>
                        <button class="sp-arrow-btn" aria-label="عرض ${sub}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('');

            // Set header info
            subViewTitle.textContent = catName;
            subViewDesc.textContent = catDesc;
            subViewImg.src  = catImg;
            subViewImg.alt  = catName;

            // Fade out main, fade in sub
            currentView = 'sub';
            mainHeroSection.style.opacity = '0';
            gridSection.style.opacity = '0';

            setTimeout(() => {
                mainHeroSection.style.display = 'none';
                gridSection.style.display = 'none';
                subView.style.display = 'block';
                subView.style.opacity = '0';
                subView.style.transition = 'opacity 0.4s ease';
                requestAnimationFrame(() => {
                    subView.style.opacity = '1';
                });
            }, 300);
        }

        // Attach click handlers to all main category cards
        document.querySelectorAll('.sp-card[data-cat-id]').forEach(card => {
            card.addEventListener('click', function () {
                if (currentView !== 'main') return;
                const catId   = parseInt(this.dataset.catId, 10);
                const catName = this.dataset.catName;
                const catImg  = this.dataset.catImg;
                const catDesc = this.querySelector('.sp-card-content p').textContent;
                showSubView(catId, catName, catImg, catDesc);
            });
        });

        // Back button
        if (subBackBtn) {
            subBackBtn.addEventListener('click', showMainView);
        }
