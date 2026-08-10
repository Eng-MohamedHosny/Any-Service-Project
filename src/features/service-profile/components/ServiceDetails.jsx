import React, { useState } from 'react'

export default function ServiceDetails({ profileData, beforeAfter, faqs }) {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <>
      {/* What is included Section */}
      <div className="w-full max-w-[1200px] mx-auto px-[2rem]">
        <section className="sp-reveal mx-auto mb-[5rem] max-w-[900px] rounded-[2rem] border border-[#eee] bg-white p-[2rem] md:p-[4rem] shadow-[0_10px_40px_rgba(0,0,0,0.05)]" id="section-includes">
          <div className="section-title mb-[3rem] flex items-center gap-[2rem]">
            <span className="h-px flex-1 bg-[#e0e0e0]"></span>
            <h2 className="whitespace-nowrap font-suisse text-[2.4rem] font-bold text-[#222]">ماذا تشمل هذه الخدمة؟</h2>
            <span className="h-px flex-1 bg-[#e0e0e0]"></span>
          </div>
          <ul className="includes-list m-0 flex list-none flex-col gap-[1.5rem] p-0">
            {profileData.includes.map((inc, i) => (
              <li key={i} className={`sp-reveal sp-reveal-delay-${(i % 5) + 1} relative flex items-center gap-[1.5rem] overflow-hidden rounded-[1rem] border border-[#eee] bg-[#f9fafa] px-[1.5rem] py-[1rem] md:px-[2rem] md:py-[1.5rem] text-[1.3rem] md:text-[1.6rem] font-medium text-[#444] transition-all duration-300 hover:-translate-x-[5px] hover:bg-white hover:shadow-[0_4px_15px_rgba(0,0,0,0.05)]`}>
                <svg className="h-[28px] w-[28px] min-w-[28px] text-[rgb(0,138,84)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                <span id={`include-${i+1}`}>{inc}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(23,105,74,0.04)] to-transparent translate-x-full transition-transform duration-500 hover:-translate-x-full" />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Supported Types Section */}
      {profileData.showPestSection && (
        <div className="w-full max-w-[1200px] mx-auto px-[2rem]">
          <section className="sp-reveal mb-[6rem]" id="section-types">
            <h3 className="mb-[3rem] text-center font-suisse text-[2.2rem] text-[#222]">نتعامل مع جميع أنواع الحشرات والقوارض</h3>
            <div className="flex flex-wrap justify-center gap-[1.5rem]" id="types-grid">
              {['الصراصير', 'النمل الأبيض', 'بق الفراش', 'الفئران', 'النمل', 'العث'].map((type, i) => (
                <div key={i} className={`type-card group sp-reveal sp-reveal-delay-${(i % 5) + 1} relative flex h-[100px] w-[100px] md:h-[150px] md:w-[150px] flex-col items-center justify-center gap-[1.5rem] overflow-hidden rounded-[1.6rem] border border-[#eee] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-[5px] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(23,105,74,0.06)_0%,transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <img src={`https://placehold.co/50x50/fff/333?text=P${i+1}`} className="mx-auto h-[50px] w-[50px] rounded-full transition-transform duration-400 group-hover:scale-[1.18] group-hover:-rotate-[4deg]" alt="" />
                  <span className="text-[1.3rem] md:text-[1.6rem] font-medium text-[#333] z-10">{type}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Before & After Section */}
      {beforeAfter.before && (
        <div className="mx-auto w-full max-w-[1200px] px-[2rem]">
          <section className="sp-reveal mb-[6rem]" id="section-gallery">
            <div className="section-title mb-[3rem] flex items-center gap-[2rem]">
              <span className="h-px flex-1 bg-[#e0e0e0]"></span>
              <h2 className="whitespace-nowrap font-suisse text-[2.4rem] font-bold text-[#222]">قبل وبعد</h2>
              <span className="h-px flex-1 bg-[#e0e0e0]"></span>
            </div>
            
            <div className="relative mx-auto w-full max-w-[1000px] overflow-hidden rounded-[1.6rem]">
              <img-comparison-slider className="w-full h-[320px] sm:h-[400px] md:h-auto md:aspect-video">
                <img slot="first" src={beforeAfter.before} alt="قبل" className="h-full w-full object-cover" />
                <img slot="second" src={beforeAfter.after} alt="بعد" className="h-full w-full object-cover" />
                
                <div slot="handle" className="flex items-center justify-center w-[3rem] h-[3rem] md:w-[4rem] md:h-[4rem] bg-white rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.2)] cursor-ew-resize gap-[0.2rem]">
                  <svg className="w-[1.6rem] h-[1.6rem] text-[#333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  <svg className="w-[1.6rem] h-[1.6rem] text-[#333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </div>
              </img-comparison-slider>
              <div className="pointer-events-none absolute top-[2rem] flex w-full justify-between px-[2rem]">
                <span className="rounded-[2rem] bg-black/60 px-[1.5rem] py-[0.5rem] text-[1.4rem] font-medium text-white">قبل</span>
                <span className="rounded-[2rem] bg-black/60 px-[1.5rem] py-[0.5rem] text-[1.4rem] font-medium text-white">بعد</span>
              </div>
            </div>
            <p className="mt-[2rem] text-center text-[1.5rem] text-[#666]">فرق واضح في النتائج بعد استخدام طرقنا المتقدمة والمواد الآمنة والمعتمدة من وزارة الصحة.</p>
          </section>
        </div>
      )}

      {/* FAQ Section */}
      <div className="mx-auto w-full max-w-[1200px] px-[2rem]">
        <section className="sp-reveal mb-[6rem]" id="section-faq">
          <div className="mb-[3rem] flex items-center gap-[2rem]">
            <span className="h-px flex-1 bg-[#e0e0e0]"></span>
            <h2 className="whitespace-nowrap font-suisse text-[2.4rem] font-bold text-[#222]">الأسئلة الشائعة</h2>
            <span className="h-px flex-1 bg-[#e0e0e0]"></span>
          </div>
          <div className="mx-auto flex max-w-[860px] flex-col gap-[1.2rem]" id="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`sp-reveal sp-reveal-delay-${(i % 5) + 1}`}>
                <div className={`faq-item relative z-10 overflow-hidden rounded-[1.4rem] border bg-white/90 backdrop-blur-[8px] transition-all duration-300 ${openFaq === i ? 'border-brand shadow-[0_4px_20px_rgba(23,105,74,0.1)]' : 'border-[#eee] hover:border-[#c8e6d4] hover:shadow-[0_4px_18px_rgba(0,0,0,0.06)]'}`}>
                  <button type="button" className="flex w-full cursor-pointer items-center justify-between gap-[2rem] border-0 bg-transparent px-[1.5rem] py-[1.5rem] md:px-[2.4rem] md:py-[2rem] text-right" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span className={`faq-question pointer-events-none text-[1.4rem] md:text-[1.7rem] font-semibold leading-[1.5] transition-colors ${openFaq === i ? 'text-brand' : 'text-[#222]'}`}>{faq.q}</span>
                    <svg className={`h-[22px] w-[22px] min-w-[22px] shrink-0 text-[#aaa] transition-all duration-300 ${openFaq === i ? 'rotate-180 text-brand' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div className={`overflow-hidden px-[1.5rem] md:px-[2.4rem] transition-[max-height,padding] duration-300 ${openFaq === i ? 'max-h-[300px] pb-[2rem]' : 'max-h-0'}`}><p className="border-t border-[#f0f0f0] pt-[1.2rem] md:pt-[1.6rem] text-[1.3rem] md:text-[1.6rem] leading-[1.8] text-[#555]">{faq.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
