import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookingProvider, useBooking, bookingSteps } from '../context/BookingContext'
import StepDetails from './StepDetails'
import StepDateTime from './StepDateTime'
import StepSummary from './StepSummary'
import StepPayment from './StepPayment'

function BookingWizardContent() {
  const { 
    step, setStep, form, isCleaning, success, error, goNext, 
    serviceTitle, serviceDescription, serviceImage, basePrice, fullPrice, discount, finalPrice 
  } = useBooking()

  useEffect(() => {
    document.body.classList.add('bg-surface-secondary')
    return () => {
      document.body.classList.remove('bg-surface-secondary')
    }
  }, [])

  if (success) {
    return (
      <main className="mx-[2.4rem] overflow-hidden rounded-[2.4rem] border border-border bg-white shadow-sm">
        <div className="flex min-h-[60vh] flex-col items-center justify-center p-[4rem] text-center">
          <div className="mb-[2.4rem] flex h-[8rem] w-[8rem] items-center justify-center rounded-full bg-brand/10 text-[3.2rem] text-brand">
            <i className="fa-solid fa-check"></i>
          </div>
          <h2 className="mb-[1.6rem] font-suisse text-[3.2rem] font-bold text-slate-900">تم تأكيد طلبك بنجاح!</h2>
          <p className="mb-[3.2rem] max-w-[50rem] text-[1.8rem] leading-[1.6] text-slate-600">
            شكراً لثقتك بنا. سيتم التواصل معك قريباً لتأكيد الموعد النهائي. رقم طلبك هو <strong className="text-brand">#AK-{Math.floor(Math.random() * 9000) + 1000}</strong>
          </p>
          <div className="flex gap-[1.6rem]">
            <Link to="/" className="rounded-[1.2rem] border border-slate-200 bg-white px-[3.2rem] py-[1.4rem] text-[1.6rem] font-bold text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand">العودة للرئيسية</Link>
            <Link to="/profile" className="rounded-[1.2rem] bg-brand px-[3.2rem] py-[1.4rem] text-[1.6rem] font-bold text-white transition-colors hover:bg-brand-dark">تتبع الطلب</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <div className="booking-page-root" dir="rtl">
      <header className="bg-white px-[5%] py-[2rem] border-b border-slate-200 mb-[3.2rem]">
        <div className="flex justify-between items-center max-w-[1200px] mx-auto mb-[3.2rem] md:mb-[2rem]">
          <div>
            <h1 className="text-[2.4rem] font-bold text-slate-900 mb-[0.5rem]">حجز خدمة</h1>
            <p className="text-slate-500 text-[1.6rem] font-semibold">أكمل الخطوات التالية لإتمام طلبك</p>
          </div>
        </div>
        
        <div className="mx-auto flex max-w-[1000px] items-start justify-between max-md:flex-wrap">
          {bookingSteps.map((s, i) => (
            <React.Fragment key={i}>
              <div className="z-[2] flex w-1/4 flex-col items-center gap-[1rem] bg-transparent text-center max-md:w-1/2" data-step={i + 1}>
                <div className={`flex h-[48px] w-[48px] items-center justify-center rounded-full border-2 text-[1.6rem] font-bold transition-all duration-300 ${step >= i + 1 ? 'border-[#018556] bg-[#018556] pt-[3px] text-white shadow-[0_0_0_5px_#e6f3ef,0_4px_10px_rgba(23,105,74,0.3)]' : 'border-slate-200 bg-white text-slate-500'}`}>
                  {step > i + 1 ? <i className="fa-solid fa-check"></i> : <i className={s.icon}></i>}
                </div>
                <div className="flex flex-col gap-[0.3rem] px-[0.5rem]">
                  <div className={`text-[1.6rem] font-bold ${step >= i + 1 ? 'text-[#018556]' : 'text-[#1a1d1f]'}`}>
                    {s.label}
                  </div>
                </div>
              </div>
              {i < bookingSteps.length - 1 && (
                <div className="z-[1] mt-[22px] h-[4px] flex-1 rounded bg-slate-200 transition-all duration-500 max-md:hidden"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1400px] items-start gap-[2rem] px-[5%] max-md:flex-col my-[2rem]">
        
        {/* Left Sidebar: Order Summary (RTL places this on the right) */}
        <aside className="sticky top-[2rem] w-[380px] shrink-0 max-md:static max-md:w-full max-md:order-[-1]">
          <div className="flex min-h-[490px] flex-col rounded-[1.5rem] border border-slate-200 bg-white p-[1.5rem] shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
            <div className="mb-[2rem] flex items-center justify-start gap-[1rem]">
              <button type="button" className="flex items-center justify-center cursor-pointer border-none bg-transparent p-[0.5rem] text-[#1a1d1f]" onClick={() => window.history.back()}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <h3 className="text-[1.25rem] font-bold text-[#1a1d1f]">حجز خدمة جديدة</h3>
            </div>

            <h4 className="mb-[1.5rem] text-[1.8rem] font-bold text-[#1a1d1f]">ملخص الطلب</h4>

            <div className="mb-[1rem] flex items-start justify-between rounded-[1rem] border border-slate-200 bg-slate-50 p-[1.5rem]">
              <div className="flex-1">
                <h5 className="mb-[0.5rem] text-[1.8rem] font-bold text-[#1a1d1f]">{serviceTitle}</h5>
                <p className="text-right text-[1.5rem] font-semibold leading-[1.5] text-slate-500">{serviceDescription}</p>
              </div>
              <div className="flex items-center gap-[1rem]">
                <img src={serviceImage} alt="الخدمة" className="w-[124px] aspect-square rounded-[0.5rem] object-contain mix-blend-multiply" onError={(e) => e.currentTarget.src = '/images/placeholder.png'} />
                <span className="flex">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#018556" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6"/>
                  </svg>
                </span>
              </div>
            </div>

            <div className="mb-[1.5rem] flex flex-col gap-[0.5rem]">
              <div className="flex flex-row-reverse items-center justify-between rounded-[0.8rem] border border-slate-200 bg-white p-[1rem]">
                <div className="text-[1.6rem] font-semibold text-slate-500">{form.date ? new Intl.DateTimeFormat('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${form.date}T12:00:00`)) : '—'}</div>
                <div className="flex items-center gap-[1.2rem] text-[1.6rem] font-semibold text-[#1a1d1f]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  موعد الخدمة
                </div>
              </div>
              <div className="flex flex-row-reverse items-center justify-between rounded-[0.8rem] border border-slate-200 bg-white p-[1rem]">
                <div className="text-[1.6rem] font-semibold text-slate-500">{form.time || '—'}</div>
                <div className="flex items-center gap-[1.2rem] text-[1.6rem] font-semibold text-[#1a1d1f]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  وقت الخدمة
                </div>
              </div>
              <div className="flex flex-row-reverse items-center justify-between rounded-[0.8rem] border border-slate-200 bg-white p-[1rem]">
                <div className="text-[1.6rem] font-semibold text-slate-500">{form.address || '—'}</div>
                <div className="flex items-center gap-[1.2rem] text-[1.6rem] font-semibold text-[#1a1d1f]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  عنوان الخدمة
                </div>
              </div>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-[0.5rem] rounded-[0.8rem] border-t-2 border-dashed border-slate-200 bg-[#f0fdf4] p-[1.5rem]">
              <span className="text-[1.4rem] text-slate-500">الإجمالي</span>
              <div className="text-[2.2rem] font-extrabold text-[#016a44]">
                <strong className="text-[2.2rem] font-bold">{finalPrice}</strong> ج.م
              </div>
              {discount.rate > 0 && (
                <div className="mt-[0.5rem] block basis-full rounded-[8px] bg-[#ecfdf5] px-[1rem] py-[0.5rem] text-center text-[1.3rem] font-semibold text-[#10b981] transition-all duration-300">
                  لقد وفرت: <strong className="text-[1.3rem] font-bold">{fullPrice - finalPrice}</strong> ج.م
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Right Column: Wizard Steps (RTL places this on the left) */}
        <div className="flex min-h-[490px] grow flex-col rounded-[12px] border border-slate-200 bg-white p-[2rem] shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
          <div>
            {step === 1 && <StepDetails />}
            {step === 2 && <StepDateTime />}
            {step === 3 && <StepSummary />}
            {step === 4 && <StepPayment />}
          </div>

          {error && (
            <div className="mb-[2.4rem] mt-[2rem] flex items-center gap-[1.2rem] rounded-[1.2rem] border border-red-200 bg-red-50 p-[1.6rem] text-[1.4rem] font-medium text-red-600">
              <i className="fa-solid fa-circle-exclamation text-[1.8rem]"></i>
              <p>{error}</p>
            </div>
          )}

          <div className="mt-auto flex justify-end gap-[1.5rem] border-t border-slate-200 pt-[2rem]">
            {step > 1 && (
              <button 
                type="button" 
                onClick={() => { setStep(s => Math.max(1, s - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
                className="cursor-pointer rounded-[8px] border border-slate-200 bg-white px-[2.5rem] py-[1rem] text-[1.6rem] font-medium text-[#1a1d1f] transition-all hover:bg-slate-50"
              >
                رجوع
              </button>
            )}
            
            <button 
              type="button" 
              onClick={goNext} 
              className="cursor-pointer rounded-[8px] border-none bg-[#018556] px-[2.5rem] py-[1rem] text-[1.6rem] font-semibold text-white transition-all hover:bg-[#016a44]"
            >
              {step === 4 ? 'تأكيد ودفع' : 'التالي'}
            </button>
          </div>
        </div>
        
      </main>
    </div>
  )
}

export default function BookingWizard() {
  return (
    <BookingProvider>
      <BookingWizardContent />
    </BookingProvider>
  )
}
