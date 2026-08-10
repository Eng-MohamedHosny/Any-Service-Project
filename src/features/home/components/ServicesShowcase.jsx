import React, { useRef } from 'react'
import useInfiniteCarousel from '@hooks/useInfiniteCarousel'
import { categories } from '@data/services'

const homeCategories = categories.map(({ name, homeDescription, image }) => ({ title: name, desc: homeDescription, img: image }))

export function ServicesCarousel({ onCategoryClick, onViewAll }) {
  const trackRef = useRef(null)

  const scroll = (dir) => {
    const track = trackRef.current
    if (!track?.carouselControls) return
    dir > 0 ? track.carouselControls.goPrev() : track.carouselControls.goNext()
  }

  useInfiniteCarousel(trackRef, homeCategories.length, { interval: 2500 })

  return (
    <section className="w-full my-[8rem] flex flex-col items-center">
      <h2 className="section-heading text-[2.8rem] mb-[3.2rem] reveal">تصفح جميع الخدمات</h2>
      <div className="flex items-center w-full max-w-[1200px] gap-[1.6rem] px-[2rem] reveal">
        <button onClick={() => scroll(1)} className="shrink-0 z-10 w-[4.8rem] h-[4.8rem] flex items-center justify-center border border-[#eef0f2] rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,.05)] cursor-pointer">
          <svg className="w-[2.4rem] h-[2.4rem] stroke-[#1e293b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>

        <div ref={trackRef} className="flex gap-[2.4rem] w-full overflow-x-auto py-[2.4rem] px-[calc(50%-9rem)] scroll-smooth snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
          {[...homeCategories, ...homeCategories, ...homeCategories].map((cat, index) => (
            <button type="button" onClick={() => onCategoryClick(cat.title)} key={`${cat.title}-${index}`} className="service-card flex-none w-[18rem] h-[20rem] flex flex-col items-center justify-center p-[1.6rem] border border-[#eef0f2] rounded-[1.6rem] bg-white opacity-80 scale-95 snap-center transition-all duration-300 cursor-pointer hover:opacity-100 hover:scale-105 hover:border-brand hover:shadow-[0_8px_24px_rgba(0,0,0,.08)] [&.selected]:opacity-100 [&.selected]:scale-105 [&.selected]:border-brand [&.selected]:shadow-[0_8px_24px_rgba(0,0,0,.08)]">
              <div className="w-[13rem] h-[12rem] flex items-center justify-center mb-[1.6rem] overflow-hidden rounded-[1.6rem] bg-[#f5f6f6]">
                <img src={cat.img} alt={cat.title} className="w-[10rem] h-[10rem] object-contain" />
              </div>
              <h3 className="m-0 text-[#1e293b] font-suisse font-bold text-[1.6rem] text-center">{cat.title}</h3>
            </button>
          ))}
        </div>

        <button onClick={() => scroll(-1)} className="shrink-0 z-10 w-[4.8rem] h-[4.8rem] flex items-center justify-center border border-[#eef0f2] rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,.05)] cursor-pointer">
          <svg className="w-[2.4rem] h-[2.4rem] stroke-[#1e293b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
      </div>

      <button onClick={onViewAll} className="flex items-center gap-[0.8rem] mt-[4.8rem] py-[1.2rem] px-[2.4rem] border border-brand rounded-[0.8rem] bg-transparent text-brand font-ibm font-semibold text-[1.6rem] cursor-pointer hover:bg-[#f0fdf4] transition-colors">
        <svg className="w-[2rem] h-[2rem] stroke-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
        عرض المزيد من الخدمات
      </button>
    </section>
  )
}

export function ServicesGrid({ onCategoryClick, onViewAll }) {
  return (
    <section className="w-full flex flex-col items-center mb-[8rem] px-[2rem]">
      <div className="text-center mb-[4.8rem] reveal">
        <span className="block text-brand text-[1.4rem] font-semibold mb-[1.2rem]">كل ما تحتاجه... في مكان واحد</span>
        <h2 className="section-heading text-[3.2rem] mb-[1.6rem]">خدمات احترافية لأي احتياج منزلي</h2>
        <p className="text-text-secondary text-[1.6rem] leading-[1.6]">نوفر لك مجموعة واسعة من الخدمات المنزلية الاحترافية<br />على يد فنيين موثوقين وبأسعار تنافسية</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[1.2rem] md:gap-[2.4rem] w-full max-w-[1200px] mb-[4.8rem]">
        {homeCategories.map((cat) => (
          <button type="button" key={cat.title} onClick={() => onCategoryClick(cat.title)} className="group flex flex-col p-[1.6rem] md:p-[2.4rem] border border-[#eef0f2] rounded-[1.6rem] bg-white cursor-pointer transition-all duration-300 hover:-translate-y-[5px] hover:border-[#cbd5e1] hover:shadow-[0_12px_32px_rgba(0,0,0,.06)] text-right reveal">
            <div className="w-full h-[10rem] md:h-[14rem] flex items-center justify-center mb-[1.6rem] md:mb-[2.4rem]">
              <img src={cat.img} alt={cat.title} className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex flex-1 flex-col">
              <h3 className="mb-[0.8rem] text-[#1e293b] font-suisse font-bold text-[1.4rem] md:text-[1.8rem] text-right">{cat.title}</h3>
              <p className="flex-1 mb-[1.6rem] md:mb-[2.4rem] text-[#64748b] text-[1.2rem] md:text-[1.4rem] leading-[1.6] text-right">{cat.desc}</p>
              <span className="self-start w-[4rem] h-[4rem] flex items-center justify-center border border-[#eef0f2] rounded-full bg-white cursor-pointer transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                <svg className="w-[2rem] h-[2rem] stroke-[#64748b] transition-colors duration-300 group-hover:stroke-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
              </span>
            </div>
          </button>
        ))}
      </div>

      <button onClick={onViewAll} className="flex items-center gap-[0.8rem] py-[1.2rem] px-[2.4rem] border border-brand rounded-[0.8rem] bg-transparent text-brand font-ibm font-semibold text-[1.6rem] cursor-pointer hover:bg-[#f0fdf4] transition-colors reveal">
        <svg className="w-[2rem] h-[2rem] stroke-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
        عرض المزيد من الخدمات
      </button>
    </section>
  )
}
