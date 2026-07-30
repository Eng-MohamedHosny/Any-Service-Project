document.addEventListener('DOMContentLoaded', function() {
    const messageTextarea = document.getElementById('message');
    const charCounter = document.getElementById('current-chars');
    const contactForm = document.getElementById('contact-form');
    const fileInput = document.getElementById('attachments');
    const fileUploadArea = document.querySelector('.file-upload-area');
    const uploadTextDesc = document.querySelector('.upload-text p');

    // Character Counter
    if (messageTextarea && charCounter) {
        messageTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            charCounter.textContent = currentLength;
            
            if (currentLength >= 2000) {
                charCounter.style.color = '#ef4444';
            } else {
                charCounter.style.color = '#94a3b8';
            }
        });
    }

    // Drag and Drop for File Upload
    if (fileUploadArea && fileInput) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            fileUploadArea.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            fileUploadArea.addEventListener(eventName, () => {
                fileUploadArea.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            fileUploadArea.addEventListener(eventName, () => {
                fileUploadArea.classList.remove('dragover');
            }, false);
        });

        fileUploadArea.addEventListener('drop', handleDrop, false);

        function handleDrop(e) {
            let dt = e.dataTransfer;
            let files = dt.files;
            
            if (files.length > 5) {
                alert('عذراً، يمكنك رفع 5 صور كحد أقصى.');
                return;
            }
            
            fileInput.files = files;
            updateFileText(files);
        }

        fileInput.addEventListener('change', function() {
            if (this.files.length > 5) {
                alert('عذراً، يمكنك رفع 5 صور كحد أقصى.');
                // clear files if more than 5
                this.value = '';
                uploadTextDesc.textContent = 'يمكنك رفع حتى 5 صور (PNG, JPG) وبحجم لا يزيد عن 5MB للصورة الواحدة';
                return;
            }
            updateFileText(this.files);
        });

        function updateFileText(files) {
            if (files.length > 0) {
                uploadTextDesc.textContent = `تم تحديد ${files.length} ملفات`;
                uploadTextDesc.style.color = '#059669';
                uploadTextDesc.style.fontWeight = '500';
            } else {
                uploadTextDesc.textContent = 'يمكنك رفع حتى 5 صور (PNG, JPG) وبحجم لا يزيد عن 5MB للصورة الواحدة';
                uploadTextDesc.style.color = '#64748b';
                uploadTextDesc.style.fontWeight = 'normal';
            }
        }
    }

    // Form Submission with Morphing Animation
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.btn-submit');
            const formCard = document.getElementById('form-card-container');
            const formWrapper = document.getElementById('form-card-wrapper');
            const successCard = document.getElementById('success-card');
            
            // Basic UI feedback for submitting
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
            submitBtn.style.opacity = '0.7';
            submitBtn.disabled = true;

            setTimeout(() => {
                // 1. Lock the wrapper dimensions to prevent layout shift
                const wrapperRect = formWrapper.getBoundingClientRect();
                formWrapper.style.minHeight = `${wrapperRect.height}px`;
                
                // 2. Fix the form card in its current position to prepare for morphing
                const cardRect = formCard.getBoundingClientRect();
                
                // We use fixed positioning to break out of the layout for the flight
                formCard.style.position = 'fixed';
                formCard.style.top = `${cardRect.top}px`;
                formCard.style.left = `${cardRect.left}px`;
                formCard.style.width = `${cardRect.width}px`;
                formCard.style.height = `${cardRect.height}px`;
                formCard.style.margin = '0';
                formCard.style.zIndex = '1000';
                
                // Force reflow
                void formCard.offsetWidth;
                
                // Fix the internal content wrapper size to prevent squishing when morphing
                const contentWrapper = document.getElementById('form-content-wrapper');
                if (contentWrapper) {
                    contentWrapper.style.width = `${cardRect.width}px`;
                    contentWrapper.style.height = `${cardRect.height}px`;
                    contentWrapper.style.position = 'absolute';
                    contentWrapper.style.top = '0';
                    contentWrapper.style.left = '0';
                }
                
                // 3. Start Morphing (Shrink to circle)
                // Center the small circle relative to the original card's position
                const centerX = cardRect.left + (cardRect.width / 2) - 40;
                const centerY = cardRect.top + (cardRect.height / 2) - 40;
                
                formCard.style.top = `${centerY}px`;
                formCard.style.left = `${centerX}px`;
                formCard.classList.add('morphing');
                
                // 4. Start Flight Animation after Morphing finishes
                setTimeout(() => {
                    formCard.classList.add('flying');
                    
                    // 5. Show Success Card after airplane flies away
                    setTimeout(() => {
                        successCard.classList.add('active');
                        formCard.style.display = 'none'; // Hide airplane container permanently
                    }, 1200); // Wait for flight to almost finish
                    
                }, 600); // 600ms matches the morphing transition duration
                
            }, 500); // Short delay to simulate network request
        });
        
        // Reset functionality for "New Message"
        const btnNewMessage = document.getElementById('btn-new-message');
        if (btnNewMessage) {
            btnNewMessage.addEventListener('click', () => {
                const formCard = document.getElementById('form-card-container');
                const formWrapper = document.getElementById('form-card-wrapper');
                const successCard = document.getElementById('success-card');
                const submitBtn = contactForm.querySelector('.btn-submit');
                
                // Reset form inputs
                contactForm.reset();
                if (charCounter) charCounter.textContent = '0';
                if (uploadTextDesc) {
                    uploadTextDesc.textContent = 'يمكنك رفع حتى 5 صور (PNG, JPG) وبحجم لا يزيد عن 5MB للصورة الواحدة';
                    uploadTextDesc.style.color = '#64748b';
                    uploadTextDesc.style.fontWeight = 'normal';
                }
                
                // Restore button state
                submitBtn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> إرسال الرسالة';
                submitBtn.style.opacity = '1';
                submitBtn.disabled = false;
                
                // Reset classes & styles for form card
                successCard.classList.remove('active');
                formCard.style.display = '';
                formCard.classList.remove('flying', 'morphing');
                formCard.style.position = '';
                formCard.style.top = '';
                formCard.style.left = '';
                formCard.style.width = '';
                formCard.style.height = '';
                formCard.style.zIndex = '';
                formWrapper.style.minHeight = '';
                
                const contentWrapper = document.getElementById('form-content-wrapper');
                if (contentWrapper) {
                    contentWrapper.style.width = '';
                    contentWrapper.style.height = '';
                    contentWrapper.style.position = '';
                    contentWrapper.style.top = '';
                    contentWrapper.style.left = '';
                }
            });
        }
    }
});
