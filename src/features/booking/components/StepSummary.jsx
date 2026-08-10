import React from 'react'
import { useBooking, formatDate } from '../context/BookingContext'

export default function StepSummary() {
  const { form, serviceTitle, files } = useBooking()

  return (
    <section className="block animate-[fadeIn_0.4s_ease-in-out]">
      <h2 className="mb-[0.5rem] text-[2.2rem] font-bold text-[#1a1d1f]">تأكيد الطلب</h2>
      <p className="mb-[2rem] text-[1.6rem] font-medium text-slate-500">يرجى مراجعة تفاصيل طلبك قبل الانتقال للدفع.</p>

      <div className="rounded-[12px] border border-slate-200 bg-[#f8fafc] p-[1.5rem]">
        <h4 className="mb-[1.5rem] border-b border-slate-200 pb-[0.8rem] text-[1.8rem] font-bold text-[#016a44]">{serviceTitle}</h4>
        
        <div className="mb-[1.5rem]">
          <h5 className="mb-[0.5rem] text-[1.4rem] text-slate-500">التفاصيل</h5>
          <p className="text-[1.6rem] font-semibold text-[#1a1d1f]">{form.details || 'لا يوجد تفاصيل.'}</p>
        </div>
        
        <div className="mb-[1.5rem] grid grid-cols-2 gap-[1rem]">
          <div>
            <h5 className="mb-[0.5rem] text-[1.4rem] text-slate-500">الموعد</h5>
            <p className="text-[1.6rem] font-semibold text-[#1a1d1f]">
              {form.date ? new Intl.DateTimeFormat('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${form.date}T12:00:00`)) : '—'} - {form.time}
            </p>
          </div>
          <div>
            <h5 className="mb-[0.5rem] text-[1.4rem] text-slate-500">المرفقات</h5>
            <p className="text-[1.6rem] font-semibold text-[#1a1d1f]">{files.length} صور</p>
            <div className="mt-[0.8rem] flex gap-[0.8rem]">
              {files.map((file, i) => (
                <img key={i} src={file.preview} alt="مرفق الطلب" className="h-[6rem] w-[6rem] rounded-[0.5rem] object-cover" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
