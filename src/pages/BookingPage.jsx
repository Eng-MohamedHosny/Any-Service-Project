import { Fragment, useEffect, useState, useRef } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import LegacyChatbot from '@components/LegacyChatbot'

// Import legacy CSS
import '../booking/variables.css'
import '../booking/booking.css'

const timeSlots = [
  '08:00 ص - 10:00 ص',
  '10:00 ص - 12:00 م',
  '12:00 م - 02:00 م',
  '02:00 م - 04:00 م',
  '04:00 م - 06:00 م',
  '06:00 م - 08:00 م',
]

const wallets = [
  { id: 'vodafone', prefix: '010', number: '010038538293', image: '/images/vodafone.png', color: '#e60000', ussd: '*9*7*010038538293*AMOUNT#' },
  { id: 'etisalat', prefix: '011', number: '011038538293', image: '/images/etisalat.png', color: '#e60000', ussd: '*777*011038538293*AMOUNT#' },
  { id: 'orange', prefix: '012', number: '012038538293', image: '/images/orange.svg', color: '#ff7900', ussd: '*115*1*2*3*012038538293*AMOUNT#' },
  { id: 'we', prefix: '015', number: '015038538293', image: '/images/we.svg', color: '#5c2d91', ussd: '*322*015038538293*AMOUNT#' },
]

const bookingSteps = [
  { icon: 'fa-solid fa-screwdriver-wrench', label: 'توصيف العطل / الطلب' },
  { icon: 'fa-regular fa-calendar', label: 'تحديد موعد' },
  { icon: 'fa-solid fa-check-double', label: 'تأكيد الطلب' },
  { icon: 'fa-regular fa-credit-card', label: 'الدفع' },
]

function formatDate(date) {
  if (!date) return '—'
  return new Intl.DateTimeFormat('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${date}T12:00:00`))
}

export default function BookingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const serviceTitle = searchParams.get('service')?.replace(/_/g, ' ') || 'خدمة عامة'
  const serviceDescription = searchParams.get('desc') || (serviceTitle === 'تنظيف منازل' ? 'تنظيف شامل للمنزل' : 'خدمة احترافية تلبي احتياجاتك')
  const serviceImage = searchParams.get('img') || (serviceTitle === 'تنظيف منازل' ? '/images/house.png' : '/images/placeholder.png')
  const parsedPrice = Number.parseInt(searchParams.get('price') || '250', 10)
  const basePrice = Number.isFinite(parsedPrice) ? parsedPrice : 250
  const isCleaning = serviceTitle === 'تنظيف منازل'

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ details: '', area: '', rooms: '', worker: '', date: '', time: '', address: '', payment: 'instapay', instapayTab: 'qr', senderPhone: '', discount: searchParams.get('discount') || searchParams.get('code') || '' })
  const [files, setFiles] = useState([])
  const [receiptFiles, setReceiptFiles] = useState([])
  const [wallet, setWallet] = useState(wallets[0])
  const [discount, setDiscount] = useState({ rate: 0, message: '', type: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [fawryLoading, setFawryLoading] = useState(false)
  const datePickerRef = useRef(null)
  
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  // Calculate pricing
  const areaOptions = [['less_70', 0], ['100_150', 50], ['150_200', 100], ['more_200', 150]]
  const roomOptions = [['1', 0], ['2', 50], ['3', 100], ['4', 150], ['5', 200]]
  const areaExtra = areaOptions.find(([id]) => id === form.area)?.[1] || 0
  const roomExtra = roomOptions.find(([id]) => id === form.rooms)?.[1] || 0
  const fullPrice = basePrice + areaExtra + roomExtra
  const finalPrice = Math.round(fullPrice * (1 - discount.rate))

  // Apply booking-page to body
  useEffect(() => {
    document.body.classList.add('booking-page')
    return () => {
      document.body.classList.remove('booking-page')
    }
  }, [])

  // Flatpickr initialization
  useEffect(() => {
    if (step === 2 && window.flatpickr && datePickerRef.current && !datePickerRef.current._flatpickr) {
      window.flatpickr(datePickerRef.current, {
        inline: true,
        locale: "ar",
        minDate: "today",
        disable: [
            function(date) {
                return (date.getDay() === 5); // Disable Fridays
            }
        ],
        onChange: function(selectedDates, dateStr) {
            update('date', dateStr);
        }
      });
    }
  }, [step]);

  useEffect(() => () => [...files, ...receiptFiles].forEach((file) => URL.revokeObjectURL(file.preview)), [files, receiptFiles])

  const addFiles = (incoming, receipt = false) => {
    const setter = receipt ? setReceiptFiles : setFiles
    setter((current) => {
      const available = 3 - current.length
      const additions = Array.from(incoming)
        .filter((file) => file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024)
        .slice(0, available)
        .map((file) => ({ file, preview: URL.createObjectURL(file) }))
      return [...current, ...additions]
    })
  }

  const removeFile = (index, receipt = false) => {
    const setter = receipt ? setReceiptFiles : setFiles
    setter((current) => {
      URL.revokeObjectURL(current[index].preview)
      return current.filter((_, fileIndex) => fileIndex !== index)
    })
  }

  const goNext = () => {
    setError('')
    if (step === 1) {
        if (!form.details.trim()) {
            setError('الرجاء كتابة تفاصيل الطلب.');
            return;
        }
        if (isCleaning && (!form.area || !form.rooms || !form.worker)) {
             setError('الرجاء اختيار جميع تفاصيل خدمة التنظيف.');
             return;
        }
    }
    if (step === 2 && (!form.date || !form.time || !form.address.trim())) {
      setError('الرجاء اختيار التاريخ والوقت والعنوان أولاً.')
      return
    }
    if (step === 4) {
      if (form.payment !== 'fawry' && !form.senderPhone.trim()) {
         setError('الرجاء إدخال رقم الهاتف المحول منه.');
         return;
      }
      setSuccess(true)
      return
    }
    setStep((current) => current + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const applyDiscount = () => {
    const code = form.discount.trim().toUpperCase()
    if (['NEW50', 'KHDMA50', '50'].includes(code)) setDiscount({ rate: 0.5, type: 'success', message: 'تم تفعيل الكود بنجاح! خصم 50%' })
    else if (code === 'WELCOME20') setDiscount({ rate: 0.2, type: 'success', message: 'تم تفعيل الكود بنجاح! خصم 20%' })
    else if (['EX', 'OLD50'].includes(code)) setDiscount({ rate: 0, type: 'expired', message: 'عذراً، هذا الكود منتهي الصلاحية.' })
    else setDiscount({ rate: 0, type: 'error', message: code ? 'كود الخصم غير صحيح.' : 'يرجى إدخال كود الخصم.' })
  }

  const simulateFawry = () => {
      update('payment', 'fawry');
      setFawryLoading(true);
      setTimeout(() => {
          setFawryLoading(false);
      }, 1500);
  }

  return (
    <div className="booking-page-root" dir="rtl">
        <header className="booking-header">
            <div className="booking-header-container">
                <div className="header-title">
                    <h1>حجز خدمة</h1>
                    <p>أكمل الخطوات التالية لإتمام طلبك</p>
                </div>
            </div>
            
            <div className="mx-auto flex max-w-[1000px] items-start justify-between max-md:flex-wrap">
                {bookingSteps.map((bookingStep, index) => (
                    <Fragment key={bookingStep.label}>
                        <div className="z-[2] flex w-1/4 flex-col items-center gap-[1rem] bg-transparent text-center max-md:w-1/2" data-step={index + 1}>
                            <div className={`flex h-[48px] w-[48px] items-center justify-center rounded-full border-2 text-[1.6rem] font-bold transition-all duration-300 ${step >= index + 1 ? 'border-[#018556] bg-[#018556] pt-[3px] text-white shadow-[0_0_0_5px_#e6f3ef,0_4px_10px_rgba(23,105,74,0.3)]' : 'border-slate-200 bg-white text-slate-500'}`}><i className={bookingStep.icon}></i></div>
                            <div className="flex flex-col gap-[0.3rem] px-[0.5rem]">
                                <div className={`text-[1.6rem] font-bold ${step >= index + 1 ? 'text-[#018556]' : 'text-[#1a1d1f]'}`}>{bookingStep.label}</div>
                            </div>
                        </div>
                        {index < bookingSteps.length - 1 && <div className="z-[1] mt-[22px] h-[4px] flex-1 rounded bg-slate-200 transition-all duration-500 max-md:hidden" />}
                    </Fragment>
                ))}
            </div>
        </header>

        <main className="booking-container">
            <aside className="sidebar-summary">
                <div className="summary-card new-sidebar">
                    <div className="sidebar-header justify-start gap-[1rem]">
                        <button className="sidebar-back" onClick={() => navigate(-1)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        </button>
                        <h3>حجز خدمة جديدة</h3>
                    </div>

                    <h4 className="summary-title">ملخص الطلب</h4>

                    <div className="service-preview-card">
                        <div className="sp-info">
                            <h5>{serviceTitle}</h5>
                            <p>{serviceDescription}</p>
                        </div>
                        <div className="sp-image-wrap">
                            <img src={serviceImage} alt="الخدمة" onError={(e) => { e.currentTarget.src = '/images/placeholder.png' }} />
                            <span className="sp-chevron">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M15 18l-6-6 6-6"/>
                                </svg>
                            </span>
                        </div>
                    </div>

                    <div className="summary-rows">
                        <div className="s-row">
                            <div className="s-row-val">{form.date ? formatDate(form.date) : '—'}</div>
                            <div className="s-row-label">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                موعد الخدمة
                            </div>
                        </div>
                        <div className="s-row">
                            <div className="s-row-val">{form.time || '—'}</div>
                            <div className="s-row-label">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                وقت الخدمة
                            </div>
                        </div>
                        <div className="s-row">
                            <div className="s-row-val">{form.address || '—'}</div>
                            <div className="s-row-label">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                عنوان الخدمة
                            </div>
                        </div>
                    </div>

                    <div className="summary-total-block">
                        <span className="total-label">الإجمالي</span>
                        <div className="total-val">
                            <strong>{finalPrice}</strong> ج.م
                        </div>
                        {discount.rate ? (
                            <div className="summary-savings">
                                لقد وفرت: <strong>{fullPrice - finalPrice}</strong> ج.م
                            </div>
                        ) : null}
                    </div>
                </div>
            </aside>

            <div className="wizard-content">
                
                {step === 1 && (
                    <section className="step-section active">
                        <h2>توصيف العطل / الطلب</h2>
                        <p className="booking-section-subtitle text-right">الرجاء كتابة تفاصيل طلبك بدقة لمساعدتنا في تقديم أفضل خدمة.</p>
                        
                        {isCleaning && (
                            <div className="cleaning-options-container">
                                <div className="service-options-header">
                                    <h3>اختر تفاصيل خدمتك</h3>
                                    <p>اختر المعلومات المناسبة لنقدم لك أفضل خدمة</p>
                                </div>

                                <div className="options-group">
                                    <div className="group-title">
                                        <i className="fa-solid fa-ruler"></i>
                                        <span>المساحة التقريبية</span>
                                    </div>
                                    <div className="options-grid cols-4">
                                        {[
                                            {id: 'less_70', label: 'أقل من 70 م2'},
                                            {id: '100_150', label: '100 - 150 م2'},
                                            {id: '150_200', label: '150 - 200 م2'},
                                            {id: 'more_200', label: 'أكثر من 200 م2'}
                                        ].map(opt => (
                                            <label className={`option-card ${form.area === opt.id ? 'active' : ''}`} key={opt.id}>
                                                <input type="radio" name="area" value={opt.id} checked={form.area === opt.id} onChange={() => update('area', opt.id)} />
                                                <div className="card-content">
                                                    <i className="fa-solid fa-house"></i>
                                                    <span>{opt.label}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="options-group">
                                    <div className="group-title">
                                        <i className="fa-solid fa-bed"></i>
                                        <span>عدد الغرف</span>
                                    </div>
                                    <div className="options-grid cols-5">
                                        {[
                                            {id: '1', label: 'غرفة واحدة'},
                                            {id: '2', label: 'غرفتين'},
                                            {id: '3', label: '3 غرف'},
                                            {id: '4', label: '4 غرف'},
                                            {id: '5', label: '5 غرف أو أكثر'}
                                        ].map(opt => (
                                            <label className={`option-card ${form.rooms === opt.id ? 'active' : ''}`} key={opt.id}>
                                                <input type="radio" name="rooms" value={opt.id} checked={form.rooms === opt.id} onChange={() => update('rooms', opt.id)} />
                                                <div className="card-content">
                                                    <i className="fa-solid fa-bed"></i>
                                                    <span>{opt.label}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="options-group horizontal-group">
                                    <div className="group-title">
                                        <i className="fa-regular fa-user"></i>
                                        <span>نوع العامل المطلوب</span>
                                    </div>
                                    <div className="options-grid cols-fit">
                                        <label className={`option-card gender-card ${form.worker === 'female' ? 'active' : ''}`}>
                                            <input type="radio" name="worker_gender" value="female" checked={form.worker === 'female'} onChange={() => update('worker', 'female')} />
                                            <div className="card-content row-content">
                                                <span className="gender-text">أنثى</span>
                                                <div className="gender-avatar">
                                                    <i className="fa-solid fa-user-nurse"></i>
                                                </div>
                                            </div>
                                        </label>
                                        <label className={`option-card gender-card ${form.worker === 'male' ? 'active' : ''}`}>
                                            <input type="radio" name="worker_gender" value="male" checked={form.worker === 'male'} onChange={() => update('worker', 'male')} />
                                            <div className="card-content row-content">
                                                <span className="gender-text">ذكر</span>
                                                <div className="gender-avatar">
                                                    <i className="fa-solid fa-user-tie"></i>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="booking-form-group">
                            <label htmlFor="order-description">تفاصيل الطلب</label>
                            <textarea id="order-description" rows={isCleaning ? 3 : 5} placeholder={isCleaning ? "مثال: أحتاج إلى تنظيف شامل للشقة، 3 غرف وصالة..." : "أخبرنا بتفاصيل المشكلة أو طلبك هنا..."} value={form.details} onChange={(e) => update('details', e.target.value)} maxLength={300}></textarea>
                            <div className="booking-char-counter"><span>{form.details.length}</span>/300</div>
                        </div>

                        <div className="booking-form-group">
                            <label>إرفاق صور (اختياري)</label>
                            <div className="gallery-upload-container">
                                <div className="gallery-drop-zone" onClick={() => document.getElementById('file-input').click()}>
                                    <div className="upload-icon-circle">
                                        <i className="fa-regular fa-image"></i>
                                    </div>
                                    <div className="upload-text">
                                        <h3>رفع صور للطلب</h3>
                                        <p className="subtitle">اسحب وأفلت الصور هنا أو انقر للتصفح</p>
                                        <p className="limits">الحد الأقصى 3 صور (PNG, JPG) بحجم 5MB لكل صورة</p>
                                    </div>
                                    <button type="button" className="btn-select-images">
                                        <i className="fa-solid fa-upload"></i> اختيار الصور
                                    </button>
                                    <input type="file" id="file-input" multiple accept="image/png, image/jpeg, image/jpg" className="hidden" onChange={(e) => addFiles(e.target.files)} />
                                </div>

                                {files.length > 0 && (
                                    <>
                                        <div className="gallery-stats flex">
                                            <div className="stats-info">
                                                <h4>الصور المرفقة (<span>{files.length}</span>/3)</h4>
                                            </div>
                                            <button type="button" className="btn-clear-all" onClick={() => setFiles([])}>مسح الكل</button>
                                        </div>
                                        <div className="gallery-grid">
                                            {files.map((file, i) => (
                                                <div className="gallery-item" key={file.preview}>
                                                    <img src={file.preview} alt="Preview" />
                                                    <div className="gallery-overlay">
                                                        <button type="button" className="btn-overlay btn-zoom">
                                                            <i className="fa-solid fa-magnifying-glass-plus"></i>
                                                        </button>
                                                        <button type="button" className="btn-overlay btn-remove" onClick={() => removeFile(i)}>
                                                            <i className="fa-solid fa-xmark"></i>
                                                        </button>
                                                    </div>
                                                    <div className="file-info">
                                                        <div className="file-name" title={file.file.name}>{file.file.name}</div>
                                                        <div className="file-size">{(file.file.size / 1024).toFixed(2)} KB</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </section>
                )}

                {step === 2 && (
                    <section className="step-section active">
                        <h2>تحديد موعد</h2>
                        <p className="booking-section-subtitle">اختر التاريخ والوقت المناسبين لزيارة الفني.</p>
                        
                        <div className="shadcn-card">
                            <div className="shadcn-card-content">
                                <div className="calendar-panel">
                                    <input type="text" ref={datePickerRef} className="hidden" />
                                </div>
                                
                                <div className="time-panel no-scrollbar">
                                    <div className="timeslot-grid shadcn-time-grid">
                                        {timeSlots.map((ts, i) => (
                                            <button 
                                                key={i} 
                                                className={`time-slot ${form.time === ts ? 'active' : ''}`}
                                                onClick={() => update('time', ts)}
                                                type="button"
                                            >
                                                {ts}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="booking-form-group mt-[2rem]">
                            <label htmlFor="service-address">عنوان الخدمة</label>
                            <input id="service-address" type="text" value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="أدخل العنوان بالتفصيل" />
                        </div>
                        
                    </section>
                )}

                {step === 3 && (
                    <section className="step-section active">
                        <h2>تأكيد الطلب</h2>
                        <p className="booking-section-subtitle">يرجى مراجعة تفاصيل طلبك قبل الانتقال للدفع.</p>
                        
                        <div className="review-card">
                            <h4>{serviceTitle}</h4>
                            
                            <div className="review-group">
                                <h5>التفاصيل</h5>
                                <p>{form.details || 'لا يوجد تفاصيل.'}</p>
                            </div>

                            <div className="review-group row">
                                <div>
                                    <h5>الموعد</h5>
                                    <p>{formatDate(form.date)} - {form.time}</p>
                                </div>
                                <div>
                                    <h5>المرفقات</h5>
                                    <p>{files.length} صور</p>
                                    <div className="mt-[0.8rem] flex gap-[0.8rem]">
                                        {files.map(f => (
                                            <img key={f.preview} src={f.preview} alt="مرفق الطلب" className="h-[6rem] w-[6rem] rounded-[0.5rem] object-cover" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {step === 4 && (
                    <section className="step-section active">
                        <h2>الدفع</h2>
                        <p className="booking-section-subtitle">اختر طريقة الدفع المناسبة لك.</p>
                        
                        <div className="payment-methods">
                            <div className={`payment-card ${form.payment === 'instapay' ? 'active' : ''}`} onClick={() => update('payment', 'instapay')}>
                                <div className="payment-icon"><img src="/images/instapay.png" alt="انستا باي" /></div>
                                <span>انستا باي</span>
                            </div>
                            <div className={`payment-card ${form.payment === 'wallets' ? 'active' : ''}`} onClick={() => update('payment', 'wallets')}>
                                <div className="payment-icon"><i className="fa-solid fa-wallet text-slate-600"></i></div>
                                <span>محافظ بنكية</span>
                            </div>
                            <div className={`payment-card ${form.payment === 'fawry' ? 'active' : ''}`} onClick={simulateFawry}>
                                <div className="payment-icon"><img src="/images/فوري.png" alt="فوري" /></div>
                                <span>فوري</span>
                            </div>
                        </div>

                        {form.payment === 'instapay' && (
                            <div className="payment-form active">
                                <div className="instapay-options">
                                    <button type="button" className={`instapay-tab ${form.instapayTab === 'qr' ? 'active' : ''}`} onClick={() => update('instapayTab', 'qr')}>
                                        <i className="fa-solid fa-qrcode"></i> QR Code
                                    </button>
                                    <button type="button" className={`instapay-tab ${form.instapayTab === 'id' ? 'active' : ''}`} onClick={() => update('instapayTab', 'id')}>
                                        <i className="fa-solid fa-at"></i> المعرّف
                                    </button>
                                    <button type="button" className={`instapay-tab ${form.instapayTab === 'phone' ? 'active' : ''}`} onClick={() => update('instapayTab', 'phone')}>
                                        <i className="fa-solid fa-mobile-screen"></i> رقم الهاتف
                                    </button>
                                </div>
                                <div className="instapay-content">
                                    {form.instapayTab === 'qr' && (
                                        <div className="instapay-pane active">
                                            <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR Code" className="qr-image" />
                                            <p>قم بمسح الكود أعلاه باستخدام تطبيق انستا باي الخاص بك.</p>
                                        </div>
                                    )}
                                    {form.instapayTab === 'id' && (
                                        <div className="instapay-pane active">
                                            <p>حول إلى المعرّف التالي:</p>
                                            <div className="copy-box">
                                                <span className="copy-text">@any-service</span>
                                                <button type="button" className="btn-copy-code" onClick={() => navigator.clipboard?.writeText('@any-service')}>نسخ</button>
                                            </div>
                                        </div>
                                    )}
                                    {form.instapayTab === 'phone' && (
                                        <div className="instapay-pane active">
                                            <p>حول إلى رقم الهاتف التالي:</p>
                                            <div className="copy-box">
                                                <span className="copy-text">010038538293</span>
                                                <button type="button" className="btn-copy-code" onClick={() => navigator.clipboard?.writeText('010038538293')}>نسخ</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="booking-form-group mt-4">
                                    <label>الرقم المحول منه</label>
                                    <input type="text" value={form.senderPhone} onChange={e => update('senderPhone', e.target.value)} placeholder="أدخل رقم الهاتف الذي حولت منه" className="w-full rounded-[0.8rem] border border-slate-200 p-[1.2rem] text-[1.6rem]" />
                                </div>
                                <div className="booking-form-group">
                                    <label>إرفاق إيصال التحويل</label>
                                    <div className="compact-uploader">
                                        <input type="file" accept="image/*" className="booking-sr-only" multiple onChange={e => addFiles(e.target.files, true)} />
                                        <label className="btn-upload booking-btn-outline cursor-pointer">
                                            <i className="fa-solid fa-plus"></i> إضافة صور
                                            <input type="file" accept="image/*" className="hidden" multiple onChange={e => addFiles(e.target.files, true)} />
                                        </label>
                                        <div className="upload-preview-container">
                                            {receiptFiles.length === 0 ? (
                                                <p className="upload-placeholder">اسحب الصور هنا أو اضغط للإضافة (بحد أقصى 3 صور)</p>
                                            ) : (
                                                <div className="upload-preview-list">
                                                    {receiptFiles.map((file, i) => (
                                                        <div className="upload-preview-item" key={file.preview}>
                                                            <img src={file.preview} />
                                                            <button type="button" className="upload-remove-btn" onClick={() => removeFile(i, true)}><i className="fa-solid fa-xmark"></i></button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div className="upload-count">{receiptFiles.length}/3</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {form.payment === 'wallets' && (
                            <div className="payment-form active">
                                <div className="wallets-grid">
                                    {wallets.map(w => (
                                        <div key={w.id} className={`wallet-option ${wallet.id === w.id ? 'active' : ''}`} onClick={() => setWallet(w)}>
                                            <img src={w.image} alt={w.prefix} />
                                            <span>{w.prefix}</span>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="wallet-details mt-4">
                                    <p>حول إلى الرقم التالي:</p>
                                    <div className="copy-box">
                                        <span className="copy-text">{wallet.number}</span>
                                        <button type="button" className="btn-copy-code" onClick={() => navigator.clipboard?.writeText(wallet.number)}>نسخ</button>
                                    </div>
                                    
                                    <p className="mt-3">أو استخدم كود التحويل السريع:</p>
                                    <div className="copy-box ussd-box">
                                        <span className="copy-text">{wallet.ussd.replace('AMOUNT', finalPrice.toString())}</span>
                                        <button type="button" className="btn-copy-code" onClick={() => navigator.clipboard?.writeText(wallet.ussd.replace('AMOUNT', finalPrice.toString()))}>نسخ</button>
                                    </div>
                                </div>

                                <div className="booking-form-group mt-4">
                                    <label>الرقم المحول منه</label>
                                    <input type="text" value={form.senderPhone} onChange={e => update('senderPhone', e.target.value)} placeholder="أدخل رقم الهاتف الذي حولت منه" className="w-full rounded-[0.8rem] border border-slate-200 p-[1.2rem] text-[1.6rem]" />
                                </div>
                                <div className="booking-form-group">
                                    <label>صورة رسالة التأكيد</label>
                                    <div className="compact-uploader">
                                        <input type="file" accept="image/*" className="booking-sr-only" multiple onChange={e => addFiles(e.target.files, true)} />
                                        <label className="btn-upload booking-btn-outline cursor-pointer">
                                            <i className="fa-solid fa-plus"></i> إضافة صور
                                            <input type="file" accept="image/*" className="hidden" multiple onChange={e => addFiles(e.target.files, true)} />
                                        </label>
                                        <div className="upload-preview-container">
                                            {receiptFiles.length === 0 ? (
                                                <p className="upload-placeholder">اسحب الصور هنا أو اضغط للإضافة (بحد أقصى 3 صور)</p>
                                            ) : (
                                                <div className="upload-preview-list">
                                                    {receiptFiles.map((file, i) => (
                                                        <div className="preview-thumb" key={file.preview}>
                                                            <img src={file.preview} />
                                                            <span className="remove-thumb" onClick={() => removeFile(i, true)}><i className="fa-solid fa-xmark"></i></span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div className="upload-count">{receiptFiles.length}/3</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {form.payment === 'fawry' && (
                            <div className="payment-form active">
                                {fawryLoading ? (
                                    <div className="fawry-loading">
                                        <div className="spinner"></div>
                                        <p>جاري إنشاء كود الدفع...</p>
                                    </div>
                                ) : (
                                    <div className="fawry-result">
                                        <div className="fawry-code-box">
                                            <span className="fawry-ref">938475028</span>
                                            <button type="button" className="btn-copy-code" onClick={() => navigator.clipboard?.writeText('938475028')}>نسخ الكود</button>
                                        </div>
                                        <div className="fawry-instructions">
                                            <p>1. توجه إلى أقرب منفذ فوري.</p>
                                            <p>2. اطلب الدفع باستخدام "كود فوري باي" أو الدفع المرجعي.</p>
                                            <p>3. أعطِ التاجر الكود الموضح أعلاه.</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="discount-section">
                            <h3 className="discount-title">هل لديك كود خصم؟</h3>
                            <div className="discount-input-wrapper">
                                <div className="discount-icon-container">
                                    <img src="/images/discound-present (1).png" alt="هدية خصم" className="discount-present-icon" />
                                </div>
                                <input type="text" id="discount-code-input" value={form.discount} onChange={e => update('discount', e.target.value)} placeholder="أدخل كود الخصم هنا (مثال: KHDMA50)" />
                                <button type="button" className="btn-activate-discount" onClick={applyDiscount}>تفعيل</button>
                            </div>
                            {discount.message && (
                                <div className={`discount-message mt-[1rem] block text-[1.4rem] ${discount.type === 'success' ? 'text-green-600' : discount.type === 'expired' ? 'text-amber-600' : 'text-red-500'}`}>{discount.message}</div>
                            )}
                        </div>
                    </section>
                )}
                
                {error && <p role="alert" className="mt-[1rem] rounded-[0.5rem] bg-red-100 p-[1rem] text-[1.4rem] text-red-600">{error}</p>}

                <div className="action-buttons-container">
                    {step > 1 && <button className="btn-secondary" onClick={() => setStep(s => s - 1)}>رجوع</button>}
                    <button className="booking-btn-primary" onClick={goNext}>{step === 4 ? 'تأكيد ودفع' : 'التالي'}</button>
                </div>
            </div>
        </main>

        {success && (
            <div className="booking-modal-overlay">
                <div className="booking-modal-content success-modal-content">
                    <div className="success-icon-wrapper">
                        <i className="fa-solid fa-check"></i>
                    </div>
                    <h2>تم تأكيد الطلب بنجاح!</h2>
                    <p>سيتواصل معك الفني في أقرب وقت للوصول في الموعد المحدد.</p>
                    <Link to="/services" className="btn-success-return">
                        <span>العودة لصفحة الخدمات</span>
                        <i className="fa-solid fa-arrow-left"></i>
                    </Link>
                </div>
            </div>
        )}
        
        <LegacyChatbot />
    </div>
  )
}
