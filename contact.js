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

    // Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            // Basic simulation of form sending
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
            submitBtn.style.opacity = '0.7';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Success state
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم إرسال رسالتك بنجاح!';
                submitBtn.style.backgroundColor = '#10b981';
                
                // Reset form
                contactForm.reset();
                if (charCounter) charCounter.textContent = '0';
                if (uploadTextDesc) {
                    uploadTextDesc.textContent = 'يمكنك رفع حتى 5 صور (PNG, JPG) وبحجم لا يزيد عن 5MB للصورة الواحدة';
                    uploadTextDesc.style.color = '#64748b';
                    uploadTextDesc.style.fontWeight = 'normal';
                }

                // Revert button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.opacity = '1';
                    submitBtn.disabled = false;
                }, 3000);
                
            }, 1500);
        });
    }
});
