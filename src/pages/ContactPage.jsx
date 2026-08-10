import React, { useState, useRef, useEffect } from 'react';
import '@styles/contact.css';

const contactInputClass = 'w-full rounded-[12px] border border-slate-200 bg-[#fcfcfc] px-[1.6rem] py-[1.4rem] text-[1.6rem] text-text-primary transition-all duration-300 focus:border-brand-light focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-light/10';
const contactLabelClass = 'mb-[0.8rem] block text-[1.6rem] font-medium text-slate-700';
const contactGroupClass = 'mb-[2.4rem]';
const contactButtonClass = 'mt-[1rem] flex w-full items-center justify-center gap-[1rem] rounded-[12px] border-0 bg-brand-light p-[1.6rem] text-[1.8rem] font-semibold text-white transition-colors duration-300 hover:bg-brand-dark disabled:opacity-70';
const infoItemClass = 'flex items-center gap-[1.6rem] border-b border-slate-100 pb-[2rem] last:border-b-0 last:pb-0';
const infoIconClass = 'flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#f0f7f5] text-[2rem] text-brand-light';
const infoLabelClass = 'mb-[0.4rem] text-[1.4rem] font-medium text-slate-500';
const infoValueClass = 'm-0 text-[1.6rem] text-text-primary';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    reason: 'general',
    fullName: '',
    phone: '',
    email: '',
    message: ''
  });
  
  const [charCount, setCharCount] = useState(0);
  const [files, setFiles] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Animation States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMorphing, setIsMorphing] = useState(false);
  const [isFlying, setIsFlying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formStyles, setFormStyles] = useState({});
  const [wrapperStyles, setWrapperStyles] = useState({});
  const [contentStyles, setContentStyles] = useState({});

  const formCardRef = useRef(null);
  const formWrapperRef = useRef(null);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'message') {
      setCharCount(value.length);
    }
  };

  // Drag and Drop Logic
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (newFiles) => {
    if (newFiles.length > 5) {
      alert('عذراً، يمكنك رفع 5 صور كحد أقصى.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      setFiles([]);
      return;
    }
    setFiles(Array.from(newFiles));
  };

  // Submit and Animation Logic
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      if (!formWrapperRef.current || !formCardRef.current) return;

      const wrapperRect = formWrapperRef.current.getBoundingClientRect();
      const cardRect = formCardRef.current.getBoundingClientRect();

      // Lock wrapper dimensions
      setWrapperStyles({ minHeight: `${wrapperRect.height}px` });

      // Fix form card position for morphing
      setFormStyles({
        position: 'fixed',
        top: `${cardRect.top}px`,
        left: `${cardRect.left}px`,
        width: `${cardRect.width}px`,
        height: `${cardRect.height}px`,
        margin: '0',
        zIndex: '1000'
      });

      setContentStyles({
        width: `${cardRect.width}px`,
        height: `${cardRect.height}px`,
        position: 'absolute',
        top: '0',
        left: '0'
      });

      // Start Morphing after a tiny delay to ensure fixed position is applied
      setTimeout(() => {
        const centerX = cardRect.left + (cardRect.width / 2) - 40;
        const centerY = cardRect.top + (cardRect.height / 2) - 40;
        
        setFormStyles(prev => ({
          ...prev,
          top: `${centerY}px`,
          left: `${centerX}px`
        }));
        
        setIsMorphing(true);

        // Start Flying
        setTimeout(() => {
          setIsFlying(true);
          
          // Show Success
          setTimeout(() => {
            setIsSuccess(true);
            setFormStyles(prev => ({ ...prev, display: 'none' })); // Hide flying element
          }, 1200);
          
        }, 600); // 600ms matches morph transition
      }, 50);

    }, 500); // Simulate network request
  };

  const handleNewMessage = () => {
    // Reset States
    setFormData({ reason: 'general', fullName: '', phone: '', email: '', message: '' });
    setCharCount(0);
    setFiles([]);
    setIsSubmitting(false);
    setIsMorphing(false);
    setIsFlying(false);
    setIsSuccess(false);
    setFormStyles({});
    setWrapperStyles({});
    setContentStyles({});
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const CopyButton = ({ text, label }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopyClick = () => {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    };

    return (
      <button type="button" className="cursor-pointer border-0 bg-transparent p-[0.4rem] text-[1.8rem] text-slate-400 transition-colors duration-200 hover:text-brand-light" onClick={handleCopyClick} aria-label={label}>
        {copied ? <i className="fa-solid fa-check"></i> : <i className="fa-regular fa-copy"></i>}
      </button>
    );
  };

  return (
    <main className="mx-[2.4rem] overflow-hidden rounded-[2.4rem] border border-border bg-surface-secondary bg-[url('/images/contact-us/background.png')] bg-left-bottom bg-no-repeat p-0 text-text-primary shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
      <section className="relative z-[2] mx-auto mb-[2rem] mt-[4rem] w-full max-w-[1200px] px-[2rem]">
        <div className="text-center">
          <h1 className="mb-[1rem] text-[3.6rem] font-bold text-slate-900">تواصل معنا</h1>
          <p className="text-[1.8rem] text-slate-500">نحن هنا للإجابة على جميع استفساراتك</p>
        </div>
      </section>

      <div className="contact-zigzag-divider"></div>

      <section className="relative z-[2] mx-auto mb-[6rem] mt-[3rem] w-full max-w-[1200px] px-[2rem]">
        <div className="grid grid-cols-1 items-start gap-[3rem] lg:grid-cols-[2fr_1fr]">
          
          {/* Left: Form Card Wrapper */}
          <div className="form-card-wrapper relative w-full" id="form-card-wrapper" ref={formWrapperRef} style={wrapperStyles}>
            
            <div 
              className={`form-card rounded-[20px] border border-slate-100 bg-white p-[3.5rem] shadow-[0_12px_35px_rgba(0,0,0,0.06)] ${isMorphing ? 'morphing' : ''} ${isFlying ? 'flying' : ''}`}
              id="form-card-container" 
              ref={formCardRef} 
              style={formStyles}
            >
              <svg id="paper-airplane" className="paper-airplane-svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z"/>
              </svg>

              <div id="form-content-wrapper" style={contentStyles}>
                <div className="mb-[3rem] flex items-center justify-between">
                  <h2 className="text-[2.4rem] font-semibold text-slate-900">أرسل لنا رسالة</h2>
                  <i className="fa-regular fa-paper-plane text-[2.4rem] text-brand-light"></i>
                </div>
                
                <form id="contact-form" onSubmit={handleSubmit}>
                  {/* Reason */}
                  <div className={contactGroupClass}>
                    <label className={contactLabelClass}>سبب التواصل <span className="text-red-500">*</span></label>
                    <div className="grid grid-cols-1 gap-[1.6rem] sm:grid-cols-3">
                      <label className="relative cursor-pointer">
                        <input className="absolute cursor-pointer opacity-0" type="radio" name="reason" value="general" checked={formData.reason === 'general'} onChange={handleChange} />
                        <div className={`flex items-center justify-center gap-[0.8rem] rounded-[12px] border bg-[#fcfcfc] p-[1.2rem] text-[1.6rem] font-medium transition-all duration-200 ${formData.reason === 'general' ? 'border-brand-light bg-[#f0f7f5] text-brand-light' : 'border-slate-200 text-slate-500'}`}>
                          <i className="fa-regular fa-circle-question"></i>
                          <span>استفسار عام</span>
                        </div>
                      </label>
                      <label className="relative cursor-pointer">
                        <input className="absolute cursor-pointer opacity-0" type="radio" name="reason" value="service" checked={formData.reason === 'service'} onChange={handleChange} />
                        <div className={`flex items-center justify-center gap-[0.8rem] rounded-[12px] border bg-[#fcfcfc] p-[1.2rem] text-[1.6rem] font-medium transition-all duration-200 ${formData.reason === 'service' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-200 text-slate-500'}`}>
                          <i className="fa-solid fa-briefcase"></i>
                          <span>طلب خدمة</span>
                        </div>
                      </label>
                      <label className="relative cursor-pointer">
                        <input className="absolute cursor-pointer opacity-0" type="radio" name="reason" value="complaint" checked={formData.reason === 'complaint'} onChange={handleChange} />
                        <div className={`flex items-center justify-center gap-[0.8rem] rounded-[12px] border bg-[#fcfcfc] p-[1.2rem] text-[1.6rem] font-medium transition-all duration-200 ${formData.reason === 'complaint' ? 'border-red-600 bg-red-50 text-red-600' : 'border-slate-200 text-slate-500'}`}>
                          <i className="fa-solid fa-triangle-exclamation"></i>
                          <span>شكوى</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 gap-[2rem] md:grid-cols-2">
                    <div className={contactGroupClass}>
                      <label className={contactLabelClass} htmlFor="fullName">الاسم الكامل <span className="text-red-500">*</span></label>
                      <input className={contactInputClass} type="text" id="fullName" name="fullName" placeholder="اكتب اسمك الكامل" value={formData.fullName} onChange={handleChange} required />
                    </div>
                    <div className={contactGroupClass}>
                      <label className={contactLabelClass} htmlFor="phone">رقم الجوال <span className="text-red-500">*</span></label>
                      <div className="flex" dir="ltr">
                        <div className="flex items-center rounded-l-[12px] border border-r-0 border-slate-200 bg-slate-50 px-[1rem]">
                          <span className="text-[1.6rem] text-slate-700">+20</span>
                        </div>
                        <input className={`${contactInputClass} flex-1 rounded-l-none text-left`} type="tel" id="phone" name="phone" placeholder="1x xxx xxxx" value={formData.phone} onChange={handleChange} required />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className={contactGroupClass}>
                    <label className={contactLabelClass} htmlFor="email">البريد الإلكتروني</label>
                    <input className={contactInputClass} type="email" id="email" name="email" placeholder="example@email.com" value={formData.email} onChange={handleChange} />
                  </div>

                  {/* Message */}
                  <div className={contactGroupClass}>
                    <label className={contactLabelClass} htmlFor="message">اكتب تفاصيل رسالتك <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <textarea className={`${contactInputClass} resize-y`} id="message" name="message" placeholder="اكتب رسالتك هنا..." rows="5" maxLength="2000" value={formData.message} onChange={handleChange} required></textarea>
                      <div className="absolute bottom-[12px] left-[12px] text-[1.2rem] text-slate-400"><span id="current-chars" className={charCount >= 2000 ? 'text-red-500' : 'text-slate-400'}>{charCount}</span>/2000</div>
                    </div>
                  </div>

                  {/* File Upload */}
                  <div className={`${contactGroupClass} file-upload-group`}>
                    <input type="file" id="attachments" name="attachments" multiple accept="image/png, image/jpeg" className="sr-only" ref={fileInputRef} onChange={handleFileChange} />
                    <label 
                      htmlFor="attachments" 
                      className={`group flex cursor-pointer flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-slate-300 bg-[#fcfcfc] p-[3rem] text-center transition-all duration-300 hover:border-brand-light hover:bg-[#f0f7f5] ${isDragOver ? 'border-brand-light bg-[#f0f7f5]' : ''}`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                    >
                      <div className={`mb-[1rem] text-[3.2rem] text-slate-400 group-hover:text-brand-light ${isDragOver ? 'text-brand-light' : ''}`}>
                        <i className="fa-solid fa-cloud-arrow-up"></i>
                      </div>
                      <div>
                        <strong className="mb-[0.4rem] block text-[1.6rem] text-slate-700">إرفاق صور (اختياري)</strong>
                        {files.length > 0 ? (
                          <p className="m-0 text-[1.4rem] font-medium text-emerald">تم تحديد {files.length} ملفات</p>
                        ) : (
                          <p className="m-0 text-[1.4rem] font-normal text-slate-500">يمكنك رفع حتى 5 صور (PNG, JPG) وبحجم لا يزيد عن 5MB للصورة الواحدة</p>
                        )}
                      </div>
                    </label>
                  </div>

                  <button type="submit" className={contactButtonClass} disabled={isSubmitting}>
                    {isSubmitting ? (
                      <><i className="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...</>
                    ) : (
                      <><i className="fa-regular fa-paper-plane"></i> إرسال الرسالة</>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Success Card */}
            <div className={`success-card rounded-[20px] border border-slate-100 bg-white p-[3.5rem] shadow-[0_12px_35px_rgba(0,0,0,0.06)] ${isSuccess ? 'active' : ''}`} id="success-card">
              <div className="success-icon">
                <i className="fa-solid fa-check"></i>
              </div>
              <h3>رسالتك وصلت، وهنتواصل معاك في أقرب وقت</h3>
              <button className={`${contactButtonClass} w-auto px-[3.5rem] py-[1.4rem]`} id="btn-new-message" onClick={handleNewMessage}>إرسال رسالة جديدة</button>
            </div>
          </div>

          {/* Right: Info Card */}
          <div className="rounded-[20px] border border-slate-100 bg-white px-[3rem] py-[3.5rem] shadow-[0_12px_35px_rgba(0,0,0,0.06)]">
            <h2 className="mb-[3rem] text-center text-[2.4rem] font-semibold text-slate-900">تواصل معنا</h2>
            <div className="flex flex-col gap-[2rem]">
              
              <div className={infoItemClass}>
                <div className={infoIconClass}><i className="fa-solid fa-envelope"></i></div>
                <div className="flex-1">
                  <h4 className={infoLabelClass}>البريد الإلكتروني</h4>
                  <p className={infoValueClass}>info@aykhidmah.com</p>
                </div>
                <CopyButton text="info@aykhidmah.com" label="نسخ البريد" />
              </div>

              <div className={infoItemClass}>
                <div className={infoIconClass}><i className="fa-solid fa-phone"></i></div>
                <div className="flex-1">
                  <h4 className={infoLabelClass}>الهاتف</h4>
                  <p className={`${infoValueClass} font-semibold text-brand-light`}>16000</p>
                  <span className="mt-[0.2rem] block text-[1.3rem] text-slate-400">من 8 ص إلى 10 م</span>
                </div>
                <CopyButton text="16000" label="نسخ الهاتف" />
              </div>

              <div className={infoItemClass}>
                <div className={infoIconClass}><i className="fa-brands fa-whatsapp"></i></div>
                <div className="flex-1">
                  <h4 className={infoLabelClass}>واتساب</h4>
                  <p className={`${infoValueClass} text-right font-semibold text-brand-light`}><bdi dir="ltr">+20 100 123 4567</bdi></p>
                  <span className="mt-[0.2rem] block text-[1.3rem] text-slate-400">رد سريع</span>
                </div>
                <CopyButton text="+20 100 123 4567" label="نسخ الواتساب" />
              </div>

              <div className={infoItemClass}>
                <div className={infoIconClass}><i className="fa-solid fa-location-dot"></i></div>
                <div className="flex-1">
                  <h4 className={infoLabelClass}>العنوان</h4>
                  <p className={infoValueClass}>مصر - سوهاج - شارع النيل</p>
                </div>
                <CopyButton text="مصر - سوهاج - شارع النيل" label="نسخ العنوان" />
              </div>

              <div className={infoItemClass}>
                <div className={infoIconClass}><i className="fa-regular fa-clock"></i></div>
                <div className="flex-1">
                  <h4 className={infoLabelClass}>ساعات العمل</h4>
                  <p className={infoValueClass}>السبت - الخميس</p>
                  <span className="mt-[0.2rem] block text-[1.3rem] text-slate-400">8:00 ص - 10:00 م</span>
                </div>
              </div>

            </div>
            
            <a href="#" className="mt-[3rem] flex w-full items-center justify-center gap-[0.8rem] rounded-[12px] border-2 border-brand-light bg-transparent p-[1.4rem] text-[1.6rem] font-semibold text-brand-light no-underline transition-all duration-300 hover:bg-brand-light hover:text-white">
              <i className="fa-regular fa-circle-question"></i>
              الأسئلة الشائعة
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}
