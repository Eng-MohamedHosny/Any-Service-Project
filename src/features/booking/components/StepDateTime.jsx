import React from 'react'
import { useBooking } from '../context/BookingContext'

export default function StepDateTime() {
  const { form, update, datePickerRef, timeSlots } = useBooking()

  return (
    <section className="block animate-[fadeIn_0.4s_ease-in-out]">
      <h2 className="mb-[0.5rem] text-[2.2rem] font-bold text-[#1a1d1f]">تحديد موعد</h2>
      <p className="mb-[2rem] text-[1.6rem] font-medium text-slate-500">اختر التاريخ والوقت المناسبين لزيارة الفني.</p>
      
      <div className="flex flex-col overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="relative flex flex-col md:min-h-[380px] md:flex-row">
          <div className="flex flex-1 items-start justify-center px-[1rem] py-[2rem] md:pl-[320px] md:pr-[1rem]">
            <input type="text" ref={datePickerRef} className="hidden" />
          </div>
          
          <div className="flex max-h-[300px] flex-col gap-[1rem] overflow-y-auto border-t border-slate-200 p-[2rem] md:absolute md:bottom-0 md:left-0 md:top-0 md:max-h-[380px] md:w-[320px] md:border-r md:border-t-0">
            <div className="flex flex-col gap-[1.2rem]">
              {timeSlots.map((ts, i) => (
                <button 
                  key={i} 
                  className={`w-full cursor-pointer rounded-[3rem] border border-slate-200 bg-transparent p-[1.2rem] text-center text-[1.55rem] font-bold tracking-[0.5px] text-slate-600 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-[1px] hover:border-slate-300 hover:bg-slate-50 hover:shadow-[0_4px_6px_rgba(0,0,0,0.04)] ${form.time === ts ? '!translate-y-0 !border-[#018556] !bg-[#f0fdf4] !text-[#016a44] shadow-[0_0_0_2px_rgba(23,105,74,0.2)]' : ''}`}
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
    </section>
  )
}
