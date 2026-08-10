import React from 'react'
import { useBooking } from '../context/BookingContext'

export default function StepDetails() {
  const { form, update, isCleaning, files, addFiles, removeFile, setFiles } = useBooking()

  return (
    <section className="animate-[revealForm_0.5s_ease_forwards] space-y-[3.2rem]">
      <div>
        <h2 className="mb-[0.8rem] font-suisse text-[2.8rem] font-bold text-slate-900">توصيف العطل / الطلب</h2>
        <p className="text-right text-[1.6rem] text-slate-500">الرجاء كتابة تفاصيل طلبك بدقة لمساعدتنا في تقديم أفضل خدمة.</p>
      </div>
      
      {isCleaning && (
        <div className="rounded-[1.6rem] border border-slate-200 bg-[#fafafa] p-[2.4rem] md:p-[3.2rem]">
          <div className="mb-[3.2rem]">
            <h3 className="mb-[0.8rem] font-suisse text-[2.4rem] font-bold text-slate-900">اختر تفاصيل خدمتك</h3>
            <p className="text-[1.6rem] text-slate-500">اختر المعلومات المناسبة لنقدم لك أفضل خدمة</p>
          </div>

          <div className="mb-[3.2rem]">
            <div className="mb-[1.6rem] flex items-center gap-[1.2rem]">
              <i className="fa-solid fa-ruler text-[2.4rem] text-brand-light"></i>
              <span className="text-[1.8rem] font-bold text-slate-900">المساحة التقريبية</span>
            </div>
            <div className="grid grid-cols-2 gap-[1.6rem] md:grid-cols-4">
              {[
                {id: 'less_70', label: 'أقل من 70 م2'},
                {id: '100_150', label: '100 - 150 م2'},
                {id: '150_200', label: '150 - 200 م2'},
                {id: 'more_200', label: 'أكثر من 200 م2'}
              ].map(opt => (
                <label className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-[1.6rem] border-2 p-[2rem] text-center transition-all hover:-translate-y-1 hover:shadow-md ${form.area === opt.id ? 'border-brand bg-[#f0fdf4]' : 'border-slate-200 bg-white'}`} key={opt.id}>
                  <input type="radio" name="area" value={opt.id} checked={form.area === opt.id} onChange={() => update('area', opt.id)} className="absolute opacity-0" />
                  <i className={`fa-solid fa-house mb-[1.2rem] text-[3.2rem] transition-colors ${form.area === opt.id ? 'text-brand' : 'text-slate-400 group-hover:text-brand-light'}`}></i>
                  <span className={`text-[1.4rem] font-semibold md:text-[1.6rem] ${form.area === opt.id ? 'text-brand' : 'text-slate-700'}`}>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-[3.2rem]">
            <div className="mb-[1.6rem] flex items-center gap-[1.2rem]">
              <i className="fa-solid fa-bed text-[2.4rem] text-brand-light"></i>
              <span className="text-[1.8rem] font-bold text-slate-900">عدد الغرف</span>
            </div>
            <div className="grid grid-cols-2 gap-[1.6rem] md:grid-cols-5">
              {[
                {id: '1', label: 'غرفة واحدة'},
                {id: '2', label: 'غرفتين'},
                {id: '3', label: '3 غرف'},
                {id: '4', label: '4 غرف'},
                {id: '5', label: '5 غرف أو أكثر'}
              ].map(opt => (
                <label className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-[1.6rem] border-2 p-[2rem] text-center transition-all hover:-translate-y-1 hover:shadow-md ${form.rooms === opt.id ? 'border-brand bg-[#f0fdf4]' : 'border-slate-200 bg-white'}`} key={opt.id}>
                  <input type="radio" name="rooms" value={opt.id} checked={form.rooms === opt.id} onChange={() => update('rooms', opt.id)} className="absolute opacity-0" />
                  <i className={`fa-solid fa-bed mb-[1.2rem] text-[3.2rem] transition-colors ${form.rooms === opt.id ? 'text-brand' : 'text-slate-400 group-hover:text-brand-light'}`}></i>
                  <span className={`text-[1.4rem] font-semibold md:text-[1.6rem] ${form.rooms === opt.id ? 'text-brand' : 'text-slate-700'}`}>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[1.6rem] md:flex-row md:items-center">
            <div className="mb-[1.6rem] flex items-center gap-[1.2rem] md:mb-0 md:w-[20rem]">
              <i className="fa-regular fa-user text-[2.4rem] text-brand-light"></i>
              <span className="text-[1.8rem] font-bold text-slate-900">نوع العامل المطلوب</span>
            </div>
            <div className="flex flex-wrap gap-[1.6rem]">
              <label className={`group relative flex cursor-pointer items-center gap-[1.6rem] rounded-[1.6rem] border-2 p-[1.6rem] px-[2.4rem] transition-all hover:-translate-y-1 hover:shadow-md ${form.worker === 'female' ? 'border-brand bg-[#f0fdf4]' : 'border-slate-200 bg-white'}`}>
                <input type="radio" name="worker_gender" value="female" checked={form.worker === 'female'} onChange={() => update('worker', 'female')} className="absolute opacity-0" />
                <span className={`text-[1.8rem] font-semibold ${form.worker === 'female' ? 'text-brand' : 'text-slate-700'}`}>أنثى</span>
                <div className={`flex h-[4.8rem] w-[4.8rem] items-center justify-center rounded-full text-[2rem] transition-colors ${form.worker === 'female' ? 'bg-brand text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-brand-light group-hover:text-white'}`}>
                  <i className="fa-solid fa-user-nurse"></i>
                </div>
              </label>
              <label className={`group relative flex cursor-pointer items-center gap-[1.6rem] rounded-[1.6rem] border-2 p-[1.6rem] px-[2.4rem] transition-all hover:-translate-y-1 hover:shadow-md ${form.worker === 'male' ? 'border-brand bg-[#f0fdf4]' : 'border-slate-200 bg-white'}`}>
                <input type="radio" name="worker_gender" value="male" checked={form.worker === 'male'} onChange={() => update('worker', 'male')} className="absolute opacity-0" />
                <span className={`text-[1.8rem] font-semibold ${form.worker === 'male' ? 'text-brand' : 'text-slate-700'}`}>ذكر</span>
                <div className={`flex h-[4.8rem] w-[4.8rem] items-center justify-center rounded-full text-[2rem] transition-colors ${form.worker === 'male' ? 'bg-brand text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-brand-light group-hover:text-white'}`}>
                  <i className="fa-solid fa-user-tie"></i>
                </div>
              </label>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-[1rem]">
        <label htmlFor="order-description" className="text-[1.6rem] font-bold text-slate-900">تفاصيل الطلب</label>
        <div className="relative">
          <textarea id="order-description" rows={isCleaning ? 3 : 5} placeholder={isCleaning ? "مثال: أحتاج إلى تنظيف شامل للشقة، 3 غرف وصالة..." : "أخبرنا بتفاصيل المشكلة أو طلبك هنا..."} value={form.details} onChange={(e) => update('details', e.target.value)} maxLength={300} className="w-full resize-y rounded-[1.6rem] border border-slate-200 bg-slate-50 p-[1.6rem] pb-[4rem] text-[1.6rem] text-slate-800 transition-all focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10"></textarea>
          <div className="absolute bottom-[1.6rem] left-[1.6rem] text-[1.4rem] font-medium text-slate-400"><span>{form.details.length}</span>/300</div>
        </div>
      </div>

      <div className="flex flex-col gap-[1rem]">
        <label className="text-[1.6rem] font-bold text-slate-900">إرفاق صور (اختياري)</label>
        <div>
          <div className="group flex cursor-pointer flex-col items-center justify-center rounded-[1.6rem] border-2 border-dashed border-slate-300 bg-slate-50 p-[4.8rem] text-center transition-all hover:border-brand hover:bg-brand/5" onClick={() => document.getElementById('file-input').click()}>
            <div className="mb-[1.6rem] flex h-[6.4rem] w-[6.4rem] items-center justify-center rounded-full bg-white text-[2.8rem] text-slate-400 shadow-sm transition-colors group-hover:text-brand">
              <i className="fa-regular fa-image"></i>
            </div>
            <div>
              <h3 className="mb-[0.8rem] text-[1.8rem] font-bold text-slate-900">رفع صور للطلب</h3>
              <p className="mb-[0.4rem] text-[1.4rem] text-slate-500">اسحب وأفلت الصور هنا أو انقر للتصفح</p>
              <p className="text-[1.3rem] text-slate-400">الحد الأقصى 3 صور (PNG, JPG) بحجم 5MB لكل صورة</p>
            </div>
            <button type="button" className="mt-[2.4rem] rounded-full bg-white px-[2.4rem] py-[1.2rem] text-[1.4rem] font-bold text-brand shadow-sm transition-all hover:bg-brand hover:text-white">
              <i className="fa-solid fa-upload ml-[0.8rem]"></i> اختيار الصور
            </button>
            <input type="file" id="file-input" multiple accept="image/png, image/jpeg, image/jpg" className="hidden" onChange={(e) => addFiles(e.target.files)} />
          </div>

          {files.length > 0 && (
            <div className="mt-[2.4rem]">
              <div className="mb-[1.6rem] flex items-center justify-between">
                <h4 className="text-[1.6rem] font-bold text-slate-900">الصور المرفقة (<span className="text-brand">{files.length}</span>/3)</h4>
                <button type="button" className="text-[1.4rem] text-red-500 hover:underline" onClick={() => setFiles([])}>مسح الكل</button>
              </div>
              <div className="grid grid-cols-2 gap-[1.6rem] md:grid-cols-3">
                {files.map((file, i) => (
                  <div className="group relative overflow-hidden rounded-[1.2rem] border border-slate-200 bg-white" key={file.preview}>
                    <img src={file.preview} alt="Preview" className="h-[12rem] w-full object-cover transition-transform duration-300 group-hover:scale-110" />
                    <div className="absolute inset-0 flex items-center justify-center gap-[1.2rem] bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <button type="button" className="flex h-[4rem] w-[4rem] items-center justify-center rounded-full bg-white text-[1.6rem] text-slate-700 hover:bg-slate-100" onClick={() => removeFile(i)}>
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-[1.2rem] text-white">
                      <div className="truncate text-[1.2rem] font-medium" title={file.file.name}>{file.file.name}</div>
                      <div className="text-[1.1rem] text-slate-300">{(file.file.size / 1024).toFixed(2)} KB</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
