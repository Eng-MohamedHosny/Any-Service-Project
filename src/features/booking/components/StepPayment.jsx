import React from 'react'
import { useBooking } from '../context/BookingContext'

export default function StepPayment() {
  const { 
    form, update, fawryLoading, simulateFawry, wallets, wallet, setWallet,
    finalPrice, receiptFiles, addFiles, removeFile, discount, applyDiscount 
  } = useBooking()

  return (
    <section className="block animate-[fadeIn_0.4s_ease-in-out]">
      <h2 className="mb-[0.5rem] text-[2.2rem] font-bold text-[#1a1d1f]">الدفع</h2>
      <p className="mb-[2rem] text-[1.6rem] font-medium text-slate-500">اختر طريقة الدفع المناسبة لك.</p>

      <div className="mb-[4rem] flex gap-[1rem]">
        <div className={`cursor-pointer rounded-[8px] border border-slate-200 p-[1.2rem] text-center text-[1.5rem] font-semibold transition-all flex-1 ${form.payment === 'instapay' ? 'border-[#018556] bg-[#e6f3ef]' : ''}`} onClick={() => update('payment', 'instapay')}>
          <div className="mb-[0.8rem] flex h-[50px] items-center justify-center text-[3rem]">
            <img src="/images/instapay.png" alt="انستا باي" className="max-h-full object-contain scale-[2.2]" />
          </div>
          <span>انستا باي</span>
        </div>
        <div className={`cursor-pointer rounded-[8px] border border-slate-200 p-[1.2rem] text-center text-[1.5rem] font-semibold transition-all flex-1 ${form.payment === 'wallets' ? 'border-[#018556] bg-[#e6f3ef]' : ''}`} onClick={() => update('payment', 'wallets')}>
          <div className="mb-[0.8rem] flex h-[50px] items-center justify-center text-[3rem]">
            <i className="fa-solid fa-wallet text-slate-600"></i>
          </div>
          <span>محافظ بنكية</span>
        </div>
        <div className={`cursor-pointer rounded-[8px] border border-slate-200 p-[1.2rem] text-center text-[1.5rem] font-semibold transition-all flex-1 ${form.payment === 'fawry' ? 'border-[#018556] bg-[#e6f3ef]' : ''}`} onClick={simulateFawry}>
          <div className="mb-[0.8rem] flex h-[50px] items-center justify-center text-[3rem]">
            <img src="/images/فوري.png" alt="فوري" className="max-h-full object-contain" />
          </div>
          <span>فوري</span>
        </div>
      </div>

      {form.payment === 'instapay' && (
        <div className="block">
          <div className="mb-[2rem] flex gap-[1rem]">
            <button type="button" className={`flex flex-1 cursor-pointer items-center justify-center gap-[0.6rem] rounded-[5rem] border border-slate-200 p-[1rem] font-semibold transition-all ${form.instapayTab === 'qr' ? 'border-[#018556] bg-[#e6f3ef] text-[#018556]' : 'bg-[#f8fafc] text-slate-500'}`} onClick={() => update('instapayTab', 'qr')}>
              <i className="fa-solid fa-qrcode text-[1.6rem]"></i> QR Code
            </button>
            <button type="button" className={`flex flex-1 cursor-pointer items-center justify-center gap-[0.6rem] rounded-[5rem] border border-slate-200 p-[1rem] font-semibold transition-all ${form.instapayTab === 'id' ? 'border-[#018556] bg-[#e6f3ef] text-[#018556]' : 'bg-[#f8fafc] text-slate-500'}`} onClick={() => update('instapayTab', 'id')}>
              <i className="fa-solid fa-at text-[1.6rem]"></i> المعرّف
            </button>
            <button type="button" className={`flex flex-1 cursor-pointer items-center justify-center gap-[0.6rem] rounded-[5rem] border border-slate-200 p-[1rem] font-semibold transition-all ${form.instapayTab === 'phone' ? 'border-[#018556] bg-[#e6f3ef] text-[#018556]' : 'bg-[#f8fafc] text-slate-500'}`} onClick={() => update('instapayTab', 'phone')}>
              <i className="fa-solid fa-mobile-screen text-[1.6rem]"></i> رقم الهاتف
            </button>
          </div>
          
          <div>
            {form.instapayTab === 'qr' && (
              <div className="mb-[1.5rem] rounded-[8px] bg-[#f8fafc] p-[1.5rem] text-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR Code" className="mx-auto mb-[1rem] block h-[150px] w-[150px] rounded-[8px] border border-slate-200" />
                <p className="text-[1.6rem] text-slate-600">قم بمسح الكود أعلاه باستخدام تطبيق انستا باي الخاص بك.</p>
              </div>
            )}
            {form.instapayTab === 'id' && (
              <div className="mb-[1.5rem] rounded-[8px] bg-[#f8fafc] p-[1.5rem] text-center">
                <p className="text-[1.6rem] text-slate-600">حول إلى المعرّف التالي:</p>
                <div className="mt-[1rem] flex items-center justify-between rounded-[5rem] border border-slate-200 bg-white px-[1.5rem] py-[1rem]">
                  <span className="text-[1.8rem] font-bold tracking-[1px]" dir="ltr">@any-service</span>
                  <button type="button" className="flex h-[40px] min-w-[80px] items-center justify-center rounded-[5rem] bg-[#018556] px-[1.5rem] text-[1.3rem] font-semibold text-white" onClick={() => navigator.clipboard?.writeText('@any-service')}>نسخ</button>
                </div>
              </div>
            )}
            {form.instapayTab === 'phone' && (
              <div className="mb-[1.5rem] rounded-[8px] bg-[#f8fafc] p-[1.5rem] text-center">
                <p className="text-[1.6rem] text-slate-600">حول إلى رقم الهاتف التالي:</p>
                <div className="mt-[1rem] flex items-center justify-between rounded-[5rem] border border-slate-200 bg-white px-[1.5rem] py-[1rem]">
                  <span className="text-[1.8rem] font-bold tracking-[1px]" dir="ltr">010038538293</span>
                  <button type="button" className="flex h-[40px] min-w-[80px] items-center justify-center rounded-[5rem] bg-[#018556] px-[1.5rem] text-[1.3rem] font-semibold text-white" onClick={() => navigator.clipboard?.writeText('010038538293')}>نسخ</button>
                </div>
              </div>
            )}
          </div>

          <div className="mb-[1.5rem] mt-4">
            <label className="mb-[0.8rem] block text-[1.6rem] font-bold text-[#1a1d1f]">الرقم المحول منه</label>
            <input type="text" value={form.senderPhone} onChange={e => update('senderPhone', e.target.value)} placeholder="أدخل رقم الهاتف الذي حولت منه" className="w-full rounded-[8px] border border-slate-200 p-[1rem_1.2rem] text-[1.6rem] font-medium transition-all focus:border-[#018556] focus:shadow-[0_0_0_3px_#e6f3ef] focus:outline-none" />
          </div>

          <div className="mb-[1.5rem]">
            <label className="mb-[0.8rem] block text-[1.6rem] font-bold text-[#1a1d1f]">إرفاق إيصال التحويل</label>
            <div className="flex items-center gap-[1.5rem] rounded-[8px] border border-dashed border-slate-200 bg-[#f8fafc] p-[1.5rem] transition-all">
              <input type="file" accept="image/*" className="hidden" id="receipt-upload" multiple onChange={e => addFiles(e.target.files, true)} />
              <label htmlFor="receipt-upload" className="cursor-pointer rounded-[8px] border border-slate-200 bg-transparent px-[1.5rem] py-[0.8rem] text-[1.3rem] text-[#1a1d1f] hover:bg-[#f8fafc]">
                <i className="fa-solid fa-plus"></i> إضافة صور
              </label>
              <div className="flex min-h-[48px] flex-1 items-center gap-[1rem]">
                {receiptFiles.length === 0 ? (
                  <p className="m-0 text-[1.3rem] text-slate-500">اسحب الصور هنا أو اضغط للإضافة (بحد أقصى 3 صور)</p>
                ) : (
                  <div className="flex gap-[0.8rem]">
                    {receiptFiles.map((file, i) => (
                      <div key={file.preview} className="relative h-[48px] w-[48px] rounded-[8px] border border-slate-200 bg-white">
                        <img src={file.preview} className="h-full w-full rounded-[8px] object-cover" />
                        <button type="button" onClick={() => removeFile(i, true)} className="absolute -right-2 -top-2 flex h-[20px] w-[20px] cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white p-0 text-[1rem] text-red-500 shadow-[0_2px_4px_rgba(0,0,0,0.1)] hover:bg-slate-50">
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-[1.2rem] font-semibold text-slate-500">{receiptFiles.length}/3</div>
            </div>
          </div>
        </div>
      )}

      {form.payment === 'wallets' && (
        <div className="block">
          <div className="mb-[20px] flex flex-wrap justify-center gap-[1.5rem]">
            {wallets.map(w => (
              <div key={w.id} className={`flex h-[100px] w-[108px] cursor-pointer flex-col items-center justify-center gap-[0.5rem] rounded-[8px] border border-slate-200 bg-[#f8fafc] transition-all ${wallet.id === w.id ? 'border-[#018556] bg-[#e6f3ef]' : ''}`} onClick={() => setWallet(w)}>
                <img src={w.image} alt={w.prefix} className={`block h-[48px] w-[48px] object-contain ${w.id === 'etisalat' ? 'scale-[2.5]' : ''}`} />
                <span className={`block text-[1.8rem] font-extrabold ${w.id === 'vodafone' || w.id === 'etisalat' ? 'text-[#e60000]' : w.id === 'orange' ? 'text-[#ff7900]' : 'text-[#5c2d91]'}`} dir="ltr">{w.prefix}</span>
              </div>
            ))}
          </div>

          <div className="mb-[10px] rounded-[8px] bg-[#f8fafc] px-[1.5rem] py-[2rem]">
            <p className="mb-[0.5rem] text-[1.6rem] font-bold text-[#1a1d1f]">حول إلى الرقم التالي:</p>
            <div className="mt-[1rem] flex items-center justify-between rounded-[5rem] border border-slate-200 bg-white px-[1.5rem] py-[1rem]">
              <span className="text-[1.8rem] font-bold tracking-[1px]" dir="ltr">{wallet.number}</span>
              <button type="button" className="flex h-[40px] min-w-[80px] items-center justify-center rounded-[5rem] bg-[#018556] px-[1.5rem] text-[1.3rem] font-semibold text-white" onClick={() => navigator.clipboard?.writeText(wallet.number)}>نسخ</button>
            </div>
            
            <p className="mt-3 text-[1.6rem] font-bold text-[#1a1d1f]">أو استخدم كود التحويل السريع:</p>
            <div className="mt-[1rem] flex items-center justify-between rounded-[5rem] border border-slate-200 bg-white px-[1.5rem] py-[1rem]">
              <span className="text-[1.8rem] font-bold tracking-[1px] text-[#018556]" dir="ltr">{wallet.ussd.replace('AMOUNT', finalPrice.toString())}</span>
              <button type="button" className="flex h-[40px] min-w-[80px] items-center justify-center rounded-[5rem] bg-[#018556] px-[1.5rem] text-[1.3rem] font-semibold text-white" onClick={() => navigator.clipboard?.writeText(wallet.ussd.replace('AMOUNT', finalPrice.toString()))}>نسخ</button>
            </div>
          </div>

          <div className="mb-[1.5rem] mt-4">
            <label className="mb-[0.8rem] block text-[1.6rem] font-bold text-[#1a1d1f]">الرقم المحول منه</label>
            <input type="text" value={form.senderPhone} onChange={e => update('senderPhone', e.target.value)} placeholder="أدخل رقم الهاتف الذي حولت منه" className="w-full rounded-[8px] border border-slate-200 p-[1rem_1.2rem] text-[1.6rem] font-medium transition-all focus:border-[#018556] focus:shadow-[0_0_0_3px_#e6f3ef] focus:outline-none" />
          </div>

          <div className="mb-[1.5rem]">
            <label className="mb-[0.8rem] block text-[1.6rem] font-bold text-[#1a1d1f]">صورة رسالة التأكيد</label>
            <div className="flex items-center gap-[1.5rem] rounded-[8px] border border-dashed border-slate-200 bg-[#f8fafc] p-[1.5rem] transition-all">
              <input type="file" accept="image/*" className="hidden" id="receipt-upload-wallet" multiple onChange={e => addFiles(e.target.files, true)} />
              <label htmlFor="receipt-upload-wallet" className="cursor-pointer rounded-[8px] border border-slate-200 bg-transparent px-[1.5rem] py-[0.8rem] text-[1.3rem] text-[#1a1d1f] hover:bg-[#f8fafc]">
                <i className="fa-solid fa-plus"></i> إضافة صور
              </label>
              <div className="flex min-h-[48px] flex-1 items-center gap-[1rem]">
                {receiptFiles.length === 0 ? (
                  <p className="m-0 text-[1.3rem] text-slate-500">اسحب الصور هنا أو اضغط للإضافة (بحد أقصى 3 صور)</p>
                ) : (
                  <div className="flex gap-[0.8rem]">
                    {receiptFiles.map((file, i) => (
                      <div key={file.preview} className="relative h-[48px] w-[48px] rounded-[8px] border border-slate-200 bg-white">
                        <img src={file.preview} className="h-full w-full rounded-[8px] object-cover" />
                        <button type="button" onClick={() => removeFile(i, true)} className="absolute -right-2 -top-2 flex h-[20px] w-[20px] cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white p-0 text-[1rem] text-red-500 shadow-[0_2px_4px_rgba(0,0,0,0.1)] hover:bg-slate-50">
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-[1.2rem] font-semibold text-slate-500">{receiptFiles.length}/3</div>
            </div>
          </div>
        </div>
      )}

      {form.payment === 'fawry' && (
        <div className="block">
          {fawryLoading ? (
            <div className="flex flex-col items-center justify-center py-[4rem]">
              <div className="mb-[1.5rem] h-[50px] w-[50px] animate-[spin_1s_linear_infinite] rounded-full border-[5px] border-slate-200 border-t-[#018556]"></div>
              <p className="text-[1.6rem] font-bold text-slate-600">جاري إنشاء كود الدفع...</p>
            </div>
          ) : (
            <div className="rounded-[8px] border-2 border-dashed border-slate-200 bg-[#f8fafc] p-[2rem] text-center">
              <div className="relative mx-auto mb-[2rem] flex flex-col items-center gap-[1.5rem] overflow-hidden rounded-[8px] bg-[url(https://upload.wikimedia.org/wikipedia/commons/e/e9/UPC-A-036000291452.svg)] bg-cover bg-center bg-no-repeat px-[1rem] py-[3rem] before:absolute before:inset-0 before:z-[1] before:bg-white/85">
                <span className="relative z-[2] text-[4.5rem] font-black tracking-[6px] text-black">938475028</span>
                <button type="button" className="relative z-[2] flex h-[40px] min-w-[80px] items-center justify-center rounded-[5rem] bg-[#018556] px-[1.5rem] text-[1.3rem] font-semibold text-white" onClick={() => navigator.clipboard?.writeText('938475028')}>نسخ الكود</button>
              </div>
              <div className="text-right text-[1.4rem] text-slate-500">
                <p className="mb-[0.5rem]">1. توجه إلى أقرب منفذ فوري.</p>
                <p className="mb-[0.5rem]">2. اطلب الدفع باستخدام "كود فوري باي" أو الدفع المرجعي.</p>
                <p className="mb-[0.5rem]">3. أعطِ التاجر الكود الموضح أعلاه.</p>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mb-[2.5rem] rounded-[12px] border border-slate-200 bg-white p-[2rem] shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <h3 className="mb-[1.5rem] text-[1.6rem] font-bold text-[#016a44]">هل لديك كود خصم؟</h3>
        <div className="flex items-center rounded-[5rem] border-2 border-slate-200 bg-white p-[0.5rem] transition-all focus-within:border-[#018556] focus-within:shadow-[0_4px_12px_rgba(23,105,74,0.1)]">
          <div className="flex items-center justify-center px-[1.5rem]">
            <img src="/images/discound-present (1).png" alt="هدية خصم" className="h-[44px] w-[44px] animate-[floatPresent_3s_ease-in-out_infinite] object-contain" />
          </div>
          <input type="text" id="discount-code-input" value={form.discount} onChange={e => update('discount', e.target.value)} placeholder="أدخل كود الخصم هنا (مثال: KHDMA50)" className="flex-1 rounded-none border-none bg-transparent p-[1rem_1.5rem] text-[1.6rem] font-bold tracking-[1px] text-[#1a1d1f] shadow-none outline-none placeholder:font-medium placeholder:tracking-normal placeholder:text-slate-400" />
          <button type="button" className="cursor-pointer rounded-[4rem] border-none bg-gradient-to-br from-[#018556] to-[#016a44] px-[2.5rem] py-[1rem] text-[1.5rem] font-bold text-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(23,105,74,0.3)]" onClick={applyDiscount}>تفعيل</button>
        </div>
        
        {discount.message && (
          <div className={`mt-[1rem] flex items-center gap-[0.8rem] text-[1.4rem] font-semibold ${discount.type === 'success' ? 'text-[#10b981]' : discount.type === 'expired' ? 'text-[#f59e0b]' : 'text-[#ef4444]'}`}>
            {discount.message}
          </div>
        )}
      </div>
    </section>
  )
}
