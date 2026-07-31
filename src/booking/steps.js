document.addEventListener('DOMContentLoaded', () => {
    // 1. Centralized State Object
    const bookingState = {
        serviceName: '',
        description: '',
        attachmentsCount: 0,
        date: '',
        time: '',
        paymentMethod: 'credit',
        priceRange: '150 - 250 ج.م'
    };

    let currentStep = 1;
    const totalSteps = 4;

    // DOM Elements
    const serviceTitle = document.getElementById('service-title');
    const summaryServiceName = document.getElementById('summary-service-name');
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');
    const charCount = document.getElementById('char-count');
    const orderDescription = document.getElementById('order-description');
    
    // Buttons
    const btnNext = document.getElementById('btn-next');
    const btnBack = document.getElementById('btn-back');

    // 2. URL Parameter Extraction
    function parseURLParams() {
        const params = new URLSearchParams(window.location.search);
        
        // Service Name
        const service = params.get('service');
        if (service) {
            bookingState.serviceName = decodeURIComponent(service).replace(/_/g, ' ');
            serviceTitle.textContent = `حجز خدمة ${bookingState.serviceName}`;
            summaryServiceName.textContent = bookingState.serviceName;
        } else {
            bookingState.serviceName = 'خدمة عامة';
            serviceTitle.textContent = 'حجز خدمة';
            summaryServiceName.textContent = 'غير محدد';
        }

        // Show cleaning service options if service is "تنظيف منازل"
        const cleaningOptionsContainer = document.getElementById('cleaning-service-options');
        if (cleaningOptionsContainer) {
            if (bookingState.serviceName === 'تنظيف منازل') {
                cleaningOptionsContainer.style.display = 'block';
                document.body.classList.add('cleaning-service-active');
                if (orderDescription) orderDescription.setAttribute('rows', '3');
            } else {
                cleaningOptionsContainer.style.display = 'none';
                document.body.classList.remove('cleaning-service-active');
                if (orderDescription) orderDescription.setAttribute('rows', '5');
            }
        }

        // Service Image
        const img = params.get('img');
        const summaryImg = document.getElementById('summary-img');
        if (img && summaryImg) {
            summaryImg.src = decodeURIComponent(img);
        }

        // Service Description
        const desc = params.get('desc');
        const summaryDesc = document.getElementById('summary-service-desc');
        if (desc && summaryDesc) {
            summaryDesc.textContent = decodeURIComponent(desc);
        }

        // Discount Code
        const discountCode = params.get('discount') || params.get('code');
        if (discountCode) {
            bookingState.discountCode = discountCode;
        }

        // Price
        const price = params.get('price');
        if (price) {
            bookingState.basePrice = parseInt(price);
            document.getElementById('summary-price-val').textContent = price;
        } else {
            bookingState.basePrice = 250; // fallback
            document.getElementById('summary-price-val').textContent = '250';
        }
    }

    // Dynamic Price based on Area and Rooms (Cleaning Service)
    function updateDynamicPrice() {
        if (bookingState.serviceName !== 'تنظيف منازل') return;

        let extraPrice = 0;
        
        // Area
        const areaSelected = document.querySelector('input[name="area"]:checked');
        if (areaSelected) {
            const val = areaSelected.value;
            if (val === '100_150') extraPrice += 50;
            else if (val === '150_200') extraPrice += 100;
            else if (val === 'more_200') extraPrice += 150;
        }

        // Rooms
        const roomsSelected = document.querySelector('input[name="rooms"]:checked');
        if (roomsSelected) {
            const val = roomsSelected.value;
            if (val === '2') extraPrice += 50;
            else if (val === '3') extraPrice += 100;
            else if (val === '4') extraPrice += 150;
            else if (val === '5') extraPrice += 200;
        }

        const totalPrice = (bookingState.basePrice || 250) + extraPrice;
        const priceValEl = document.getElementById('summary-price-val');
        if (priceValEl) priceValEl.textContent = totalPrice;
    }

    // Attach event listeners for cleaning options
    document.querySelectorAll('input[name="area"], input[name="rooms"]').forEach(radio => {
        radio.addEventListener('change', updateDynamicPrice);
    });

    // 3. Navigation & Stepper Engine
    function updateUI() {
        // Update Sections
        document.querySelectorAll('.step-section').forEach((sec, index) => {
            if (index + 1 === currentStep) {
                sec.classList.add('active');
                sec.classList.remove('hidden');
            } else {
                sec.classList.remove('active');
                sec.classList.add('hidden');
            }
        });

        // Update Stepper
        document.querySelectorAll('.step').forEach((step, index) => {
            const stepNum = index + 1;
            step.classList.remove('active', 'completed');
            if (stepNum === currentStep) {
                step.classList.add('active');
            } else if (stepNum < currentStep) {
                step.classList.add('completed');
            }
        });

        // Update Lines
        document.querySelectorAll('.step-line').forEach((line, index) => {
            if (index + 1 < currentStep) {
                line.classList.add('active');
            } else {
                line.classList.remove('active');
            }
        });

        // Update Buttons
        if (currentStep === 1) {
            btnBack.style.display = 'none';
        } else {
            btnBack.style.display = 'block';
        }

        if (currentStep === totalSteps) {
            btnNext.textContent = 'تأكيد ودفع';
        } else {
            btnNext.textContent = 'التالي';
        }

        updateReviewStep();
    }

    function goToNextStep() {
        if (!validateCurrentStep()) return;
        
        if (currentStep < totalSteps) {
            currentStep++;
            updateUI();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            // Submit form logic - Show Success Modal
            const successModal = document.getElementById('success-modal');
            if (successModal) {
                successModal.classList.remove('hidden');
                successModal.style.display = 'flex';
                // Optional: trigger confetti or sound here for extra feedback
            }
        }
    }

    function goToPrevStep() {
        if (currentStep > 1) {
            currentStep--;
            updateUI();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    btnNext.addEventListener('click', goToNextStep);
    btnBack.addEventListener('click', goToPrevStep);

    // 4. Validation
    function validateCurrentStep() {
        if (currentStep === 1) {
            bookingState.description = orderDescription.value.trim();
            // Optional: require description? We'll leave it optional or just check length
            return true; 
        }
        
        if (currentStep === 2) {
            if (!bookingState.date || !bookingState.time) {
                alert('الرجاء اختيار التاريخ والوقت المناسبين أولاً.');
                return false;
            }
            return true;
        }

        return true;
    }

    // --- Specific Step Interactions ---

    // Step 1: Character Counter
    orderDescription.addEventListener('input', (e) => {
        const length = e.target.value.length;
        charCount.textContent = length;
        bookingState.description = e.target.value;
    });

    // Step 1: Gallery Upload Logic
    const fileInput = document.getElementById('file-input');
    const dropZone = document.getElementById('file-drop-zone');
    const previewList = document.getElementById('file-preview-list');
    const galleryStats = document.getElementById('gallery-stats');
    const galleryCount = document.getElementById('gallery-count');
    const gallerySize = document.getElementById('gallery-size');
    const btnClearAll = document.getElementById('btn-clear-all');
    
    // Modal elements
    const previewModal = document.getElementById('image-preview-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');

    // Drag & Drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.add('drag-active'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.remove('drag-active'), false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles({ target: { files: files } });
    });

    // File input change
    fileInput.addEventListener('change', handleFiles);

    // Format bytes function
    function formatBytes(bytes, decimals = 2) {
        if (!+bytes) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
    }

    // Keep track of active files
    let activeFiles = [];

    function handleFiles(e) {
        const newFiles = Array.from(e.target.files).filter(f => f.type.startsWith('image/'));
        // Max 3 files total
        activeFiles = [...activeFiles, ...newFiles].slice(0, 3);
        renderGallery();
    }

    function renderGallery() {
        bookingState.attachmentsCount = activeFiles.length;
        previewList.innerHTML = '';
        
        if (activeFiles.length > 0) {
            galleryStats.style.display = 'flex';
            galleryCount.textContent = activeFiles.length;
            
            const totalSize = activeFiles.reduce((acc, file) => acc + file.size, 0);
            gallerySize.textContent = formatBytes(totalSize);
        } else {
            galleryStats.style.display = 'none';
        }

        activeFiles.forEach((file, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            
            const imgUrl = URL.createObjectURL(file);
            
            item.innerHTML = `
                <img src="${imgUrl}" alt="Preview">
                <div class="gallery-overlay">
                    <button type="button" class="btn-overlay btn-zoom" data-src="${imgUrl}">
                        <i class="fa-solid fa-magnifying-glass-plus"></i>
                    </button>
                    <button type="button" class="btn-overlay btn-remove" data-index="${index}">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="file-info">
                    <div class="file-name" title="${file.name}">${file.name}</div>
                    <div class="file-size">${formatBytes(file.size)}</div>
                </div>
            `;
            previewList.appendChild(item);
        });
    }

    // Event Delegation for Gallery Actions
    previewList.addEventListener('click', (e) => {
        // Zoom Action
        const btnZoom = e.target.closest('.btn-zoom');
        if (btnZoom) {
            const src = btnZoom.getAttribute('data-src');
            modalImg.src = src;
            previewModal.classList.add('show');
            return;
        }

        // Remove Action
        const btnRemove = e.target.closest('.btn-remove');
        if (btnRemove) {
            const index = parseInt(btnRemove.getAttribute('data-index'));
            activeFiles.splice(index, 1);
            renderGallery();
        }
    });

    // Clear All Action
    btnClearAll.addEventListener('click', () => {
        activeFiles = [];
        fileInput.value = '';
        renderGallery();
    });

    // Close Modal Logic
    modalClose.addEventListener('click', () => {
        previewModal.classList.remove('show');
        setTimeout(() => { modalImg.src = ''; }, 300);
    });

    previewModal.addEventListener('click', (e) => {
        if (e.target === previewModal) {
            previewModal.classList.remove('show');
            setTimeout(() => { modalImg.src = ''; }, 300);
        }
    });

    // Step 2: Calendar & Time Slots
    const timeslotGrid = document.getElementById('timeslot-grid');

    // Initialize Flatpickr
    function renderCalendar() {
        flatpickr("#date-picker-inline", {
            inline: true,
            locale: "ar",
            minDate: "today",
            onChange: function(selectedDates, dateStr, instance) {
                // Format the date (e.g. 20 مايو 2024)
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                bookingState.date = selectedDates[0].toLocaleDateString('ar-EG', options);
                summaryDate.textContent = bookingState.date;
                renderTimeSlots();
            }
        });
    }

    function renderTimeSlots() {
        const slots = [
            '08:00 ص - 10:00 ص',
            '10:00 ص - 12:00 م',
            '12:00 م - 02:00 م',
            '02:00 م - 04:00 م',
            '04:00 م - 06:00 م',
            '06:00 م - 08:00 م'
        ];
        
        timeslotGrid.innerHTML = '';
        slots.forEach(slot => {
            const el = document.createElement('button');
            el.type = 'button';
            el.className = 'time-slot';
            el.textContent = slot;
            el.addEventListener('click', () => {
                document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
                el.classList.add('active');
                bookingState.time = slot;
                summaryTime.textContent = bookingState.time;
            });
            timeslotGrid.appendChild(el);
        });
    }

    // Step 3: Review Update
    function updateReviewStep() {
        if (currentStep === 3) {
            document.getElementById('review-service-name').textContent = bookingState.serviceName;
            document.getElementById('review-description').textContent = bookingState.description || 'لم يتم كتابة تفاصيل إضافية.';
            document.getElementById('review-datetime').textContent = `${bookingState.date} | ${bookingState.time}`;
            
            const attachmentsText = document.getElementById('review-attachments');
            const imagesContainer = document.getElementById('review-images-container');
            
            if (activeFiles && activeFiles.length > 0) {
                attachmentsText.textContent = `${activeFiles.length} صور مرفقة`;
                attachmentsText.style.display = 'none'; // Optional: hide text if showing images is enough
                imagesContainer.innerHTML = '';
                activeFiles.forEach(file => {
                    const imgUrl = URL.createObjectURL(file);
                    const img = document.createElement('img');
                    img.src = imgUrl;
                    img.style.width = '64px';
                    img.style.height = '64px';
                    img.style.objectFit = 'cover';
                    img.style.borderRadius = 'var(--radius-sm)';
                    img.style.border = '1px solid var(--border-color)';
                    imagesContainer.appendChild(img);
                });
            } else {
                attachmentsText.textContent = `لا يوجد صور مرفقة`;
                attachmentsText.style.display = 'block';
                imagesContainer.innerHTML = '';
            }
        }
    }

    // Step 4: Payment Methods Logic
    const paymentCards = document.querySelectorAll('.payment-card');
    const paymentForms = document.querySelectorAll('.payment-form');

    paymentCards.forEach(card => {
        card.addEventListener('click', () => {
            // Update active tab
            paymentCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            // Update booking state
            bookingState.paymentMethod = card.dataset.method;
            
            // Show corresponding form
            paymentForms.forEach(form => form.classList.remove('active', 'hidden'));
            paymentForms.forEach(form => form.classList.add('hidden')); // hide all
            const activeForm = document.getElementById(`payment-${card.dataset.method}-form`);
            if (activeForm) activeForm.classList.remove('hidden');
            if (activeForm) activeForm.classList.add('active');

            // Trigger Fawry loader if selected
            if (bookingState.paymentMethod === 'fawry') {
                const loader = document.getElementById('fawry-loading');
                const result = document.getElementById('fawry-result');
                if (loader && result && result.classList.contains('hidden')) {
                    loader.classList.remove('hidden');
                    setTimeout(() => {
                        loader.classList.add('hidden');
                        result.classList.remove('hidden');
                    }, 2500); // 2.5 seconds loading
                }
            }
        });
    });

    // Instapay Tabs Logic
    const instapayTabs = document.querySelectorAll('.instapay-tab');
    const instapayPanes = document.querySelectorAll('.instapay-pane');
    instapayTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            instapayTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            instapayPanes.forEach(p => p.classList.add('hidden'));
            const activePane = document.getElementById(`instapay-${tab.dataset.tab}`);
            if (activePane) activePane.classList.remove('hidden');
        });
    });

    // Wallets Logic
    const walletOptions = document.querySelectorAll('.wallet-option');
    const walletReceiver = document.getElementById('wallet-receiver-number');
    const walletUssd = document.getElementById('wallet-ussd-code');
    
    walletOptions.forEach(option => {
        option.addEventListener('click', () => {
            walletOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            if (walletReceiver && walletUssd) {
                const number = option.dataset.number;
                let ussd = option.dataset.ussd;
                
                // Get the final price to inject into USSD (defaulting to basePrice if no discount)
                const finalPrice = bookingState.finalPrice || bookingState.basePrice;
                ussd = ussd.replace('AMOUNT', finalPrice);

                walletReceiver.innerText = number;
                walletUssd.innerText = ussd;
            }
        });
    });

    // Global Copy Function
    window.copyText = function(text, btnElement) {
        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnElement.innerText;
            btnElement.innerText = 'تم النسخ! ✅';
            btnElement.classList.add('copied');
            
            setTimeout(() => {
                btnElement.innerText = originalText;
                btnElement.classList.remove('copied');
            }, 2000);
        });
    };

    // Handle 'Back' Buttons (Main back and Sidebar back)
    const backButtons = document.querySelectorAll('.back-button, .sidebar-back');
    backButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.history.back();
        });
    });

    // Discount Code Logic
    function initDiscountLogic() {
        const input = document.getElementById('discount-code-input');
        const btn = document.getElementById('btn-activate-discount');
        const msg = document.getElementById('discount-message');
        const priceVal = document.getElementById('summary-price-val');
        const savingsContainer = document.getElementById('summary-savings');
        const savingsVal = document.getElementById('summary-savings-val');
        
        if (!input || !btn || !msg) return;

        // Auto-fill from URL
        if (bookingState.discountCode) {
            input.value = bookingState.discountCode;
            // Optionally auto-activate
            setTimeout(() => btn.click(), 500);
        }

        btn.addEventListener('click', () => {
            const code = input.value.trim().toUpperCase();
            msg.classList.remove('hidden', 'success', 'error', 'expired');
            
            if (code === '') {
                msg.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> يرجى إدخال كود الخصم.';
                msg.classList.add('error');
                resetPrice();
                return;
            }

            // Validation Logic (Case insensitive as it uses .toUpperCase())
            if (code === 'NEW50' || code === 'KHDMA50' || code === '50') {
                msg.innerHTML = '<i class="fa-solid fa-circle-check"></i> تم تفعيل الكود بنجاح! خصم 50%';
                msg.classList.add('success');
                applyDiscount(0.5); // 50% discount
            } else if (code === 'WELCOME20') {
                msg.innerHTML = '<i class="fa-solid fa-circle-check"></i> تم تفعيل الكود بنجاح! خصم 20%';
                msg.classList.add('success');
                applyDiscount(0.2); // 20% discount
            } else if (code === 'EX' || code === 'OLD50') {
                msg.innerHTML = '<i class="fa-solid fa-clock"></i> عذراً، هذا الكود منتهي الصلاحية.';
                msg.classList.add('expired');
                resetPrice();
            } else {
                msg.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> كود الخصم غير صحيح.';
                msg.classList.add('error');
                resetPrice();
            }
        });

        function applyDiscount(percentage) {
            const base = bookingState.basePrice;
            const newPrice = Math.round(base - (base * percentage));
            const savedAmount = base - newPrice;
            
            // Store final price in state for USSD calculation
            bookingState.finalPrice = newPrice;
            
            priceVal.innerHTML = `<del style="color: #94a3b8; font-size: 1.4rem; font-weight: normal; margin-left: 0.5rem;">${base}</del> ${newPrice}`;
            
            if (savingsContainer && savingsVal) {
                savingsVal.textContent = savedAmount;
                savingsContainer.classList.remove('hidden');
            }
            
            updateActiveWalletUssd();
        }

        function resetPrice() {
            bookingState.finalPrice = bookingState.basePrice;
            priceVal.textContent = bookingState.basePrice;
            if (savingsContainer) {
                savingsContainer.classList.add('hidden');
            }
            updateActiveWalletUssd();
        }

        function updateActiveWalletUssd() {
            const activeWallet = document.querySelector('.wallet-option.active');
            if (activeWallet) {
                // Re-trigger click to update USSD code with new price
                activeWallet.click();
            }
        }
    }
    // Compact Uploader Logic
    function initCompactUploader(uploaderId, inputId, previewListId, countId) {
        const uploader = document.getElementById(uploaderId);
        const input = document.getElementById(inputId);
        const previewList = document.getElementById(previewListId);
        const countDisplay = document.getElementById(countId);
        const maxFiles = 3;
        
        if (!uploader || !input || !previewList || !countDisplay) return;
        
        let filesList = [];
        
        const btnUpload = uploader.querySelector('.btn-upload');
        btnUpload.addEventListener('click', () => input.click());
        
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploader.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        ['dragenter', 'dragover'].forEach(eventName => {
            uploader.addEventListener(eventName, () => uploader.classList.add('drag-over'), false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            uploader.addEventListener(eventName, () => uploader.classList.remove('drag-over'), false);
        });
        
        uploader.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            handleFiles(files);
        });
        
        input.addEventListener('change', (e) => {
            handleFiles(e.target.files);
            input.value = ''; // Reset input to allow adding same file again if removed
        });
        
        function handleFiles(files) {
            const newFiles = Array.from(files).filter(f => f.type.startsWith('image/'));
            if (filesList.length + newFiles.length > maxFiles) {
                alert(`يمكنك إضافة ${maxFiles} صور كحد أقصى.`);
            }
            const allowedToAdd = Math.max(0, maxFiles - filesList.length);
            const filesToAdd = newFiles.slice(0, allowedToAdd);
            
            filesToAdd.forEach(f => {
                f.id = Math.random().toString(36).substr(2, 9); // assign temp id
                f.previewUrl = URL.createObjectURL(f);
                filesList.push(f);
            });
            render();
        }
        
        function removeFile(id) {
            filesList = filesList.filter(f => {
                if (f.id === id) {
                    URL.revokeObjectURL(f.previewUrl);
                    return false;
                }
                return true;
            });
            render();
        }
        
        function formatBytes(bytes) {
            if (!+bytes) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
        }
        
        function render() {
            previewList.innerHTML = '';
            countDisplay.textContent = `${filesList.length}/${maxFiles}`;
            
            const placeholder = uploader.querySelector('.upload-placeholder');
            if (filesList.length > 0) {
                if(placeholder) placeholder.style.display = 'none';
            } else {
                if(placeholder) placeholder.style.display = 'block';
            }
            
            filesList.forEach(file => {
                const item = document.createElement('div');
                item.className = 'upload-preview-item';
                
                const img = document.createElement('img');
                img.src = file.previewUrl;
                img.title = `${file.name} (${formatBytes(file.size)})`;
                
                const rmBtn = document.createElement('button');
                rmBtn.type = 'button';
                rmBtn.className = 'upload-remove-btn';
                rmBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                rmBtn.onclick = () => removeFile(file.id);
                
                item.appendChild(img);
                item.appendChild(rmBtn);
                previewList.appendChild(item);
            });
        }
    }

    // Initialize
    initCompactUploader('instapay-uploader', 'instapay-receipt', 'instapay-preview-list', 'instapay-upload-count');
    initCompactUploader('wallet-uploader', 'wallet-receipt', 'wallet-preview-list', 'wallet-upload-count');
    parseURLParams();
    initDiscountLogic();
    renderCalendar();
    renderTimeSlots(); // Show time slots from the beginning
    updateUI();
});
