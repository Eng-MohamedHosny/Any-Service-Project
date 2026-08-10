import React from 'react'

export default function WhyUsSection() {
  return (
    <section className="w-full flex flex-col items-center mt-[8rem] mb-[8rem] px-[2rem]">
      <h2 className="section-title section-heading text-[2.8rem] mb-[3.2rem] reveal">لماذا نحن</h2>
      <div className="max-w-[1200px] w-full border border-[#eef0f2] rounded-[1.6rem] overflow-hidden bg-[#fafafa] flex flex-col">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row reveal border-b border-[#eef0f2]">
          <div className="w-full md:w-1/2 p-[4.8rem] flex flex-col justify-center border-b md:border-b-0 md:border-l border-[#eef0f2]">
            <div className="mb-[2.4rem] flex h-[6.4rem] w-[6.4rem] items-center justify-center rounded-full bg-[#fef0d7] text-[#f59e0b]">
              <svg className="h-[3.2rem] w-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            </div>
            <h3 className="font-suisse text-[2.4rem] font-bold text-[#1e293b] mb-[1.6rem]">فنيون محترفون وموثوقون</h3>
            <p className="font-ibm text-[1.6rem] leading-[1.8] text-[#64748b] font-medium">نوفر لك نخبة من أفضل الفنيين والمهنيين الذين تم اختيارهم بعناية واختبار كفاءتهم لضمان تقديم أعلى جودة في جميع الخدمات المنزلية.</p>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center p-[3.2rem] bg-[#f5f6f6] border-b md:border-b-0 border-[#eef0f2]">
            <img src="/images/فنيون محترفون.png" alt="فنيون محترفون" className="w-full h-full max-h-[40rem] object-cover rounded-[1.6rem]" />
          </div>
        </div>

        {/* Row 2 - reversed on desktop */}
        <div className="flex flex-col md:flex-row-reverse reveal border-b border-[#eef0f2]">
          <div className="w-full md:w-1/2 p-[4.8rem] flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#eef0f2]">
            <div className="mb-[2.4rem] flex h-[6.4rem] w-[6.4rem] items-center justify-center rounded-full bg-[#ede9fe] text-[#8b5cf6]">
              <svg className="h-[3.2rem] w-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            </div>
            <h3 className="font-suisse text-[2.4rem] font-bold text-[#1e293b] mb-[1.6rem]">توافر على مدار 24 ساعة</h3>
            <p className="font-ibm text-[1.6rem] leading-[1.8] text-[#64748b] font-medium">نحن هنا لخدمتك في أي وقت تحتاجه. فريقنا متاح على مدار 24 ساعة طوال أيام الأسبوع للاستجابة السريعة وتلبية جميع طلباتك في أي وقت بكل احترافية.</p>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center p-[3.2rem] bg-white border-b md:border-b-0 border-[#eef0f2]">
            <img src="/images/طوال24.png" alt="توافر 24 ساعة" className="w-full h-full max-h-[40rem] object-cover rounded-[1.6rem]" />
          </div>
        </div>

        {/* Row 3 */}
        <div className="flex flex-col md:flex-row reveal">
          <div className="w-full md:w-1/2 p-[4.8rem] flex flex-col justify-center border-b md:border-b-0 md:border-l border-[#eef0f2]">
            <div className="mb-[2.4rem] flex h-[6.4rem] w-[6.4rem] items-center justify-center rounded-full bg-[#d1fae5] text-emerald-500">
              <svg className="h-[3.2rem] w-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>
            </div>
            <h3 className="font-suisse text-[2.4rem] font-bold text-[#1e293b] mb-[1.6rem]">توافر كل طرق الدفع</h3>
            <p className="font-ibm text-[1.6rem] leading-[1.8] text-[#64748b] font-medium">لتسهيل تجربتك، وفرنا لك خيارات دفع متعددة تناسب الجميع. يمكنك الدفع نقداً عند الاستلام أو عبر المحافظ الإلكترونية مثل فودافون كاش واتصالات كاش، بالإضافة إلى الدفع السريع والآمن عبر إنستاباي.</p>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center p-[3.2rem] bg-[#f5f6f6]">
            <div className="grid grid-cols-2 gap-[1.6rem] w-full max-w-[32rem]">
              <div className="payment-method-card"><img src="/images/instapay.png" alt="إنستاباي" className="max-w-[80%] max-h-full object-contain" /></div>
              <div className="payment-method-card"><img src="/images/vodafone.png" alt="فودافون كاش" className="max-w-[50%] max-h-full object-contain" /></div>
              <div className="payment-method-card"><img src="/images/etisalat.png" alt="اتصالات كاش" className="max-w-[65%] max-h-full object-contain scale-150" /></div>
              <div className="payment-method-card"><img src="/images/cash.png" alt="نقداً" className="max-w-[75%] max-h-full object-contain" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
