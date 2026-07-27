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
    }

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
            // Submit form logic
            alert('تم تأكيد الطلب بنجاح! سيتم تحويلك لصفحة الدفع الآمن...');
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

    // Step 1: File Upload (Mock)
    const fileInput = document.getElementById('file-input');
    const dropZone = document.getElementById('file-drop-zone');
    const previewList = document.getElementById('file-preview-list');

    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFiles);

    function handleFiles(e) {
        const files = Array.from(e.target.files).slice(0, 3);
        bookingState.attachmentsCount = files.length;
        previewList.innerHTML = '';
        files.forEach((file, index) => {
            const item = document.createElement('div');
            item.className = 'file-preview-item';
            item.innerHTML = `
                <span>${file.name}</span>
                <span class="remove-file" data-index="${index}">×</span>
            `;
            previewList.appendChild(item);
        });
    }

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
                const options = { year: 'numeric', month: 'long', day: 'numeric' };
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
            '04:00 م - 06:00 م'
        ];
        
        timeslotGrid.innerHTML = '';
        slots.forEach(slot => {
            const el = document.createElement('div');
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
            document.getElementById('review-attachments').textContent = `${bookingState.attachmentsCount} صور مرفقة`;
        }
    }

    // Step 4: Payment Methods
    const paymentCards = document.querySelectorAll('.payment-card');
    paymentCards.forEach(card => {
        card.addEventListener('click', () => {
            paymentCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            bookingState.paymentMethod = card.dataset.method;
        });
    });

    // Handle 'Back' Buttons (Main back and Sidebar back)
    const backButtons = document.querySelectorAll('.back-button, .sidebar-back');
    backButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.history.back();
        });
    });

    // Initialize
    parseURLParams();
    renderCalendar();
    updateUI();
});
