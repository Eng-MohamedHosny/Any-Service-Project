import React, { useRef, useState } from 'react'
import useInfiniteCarousel from '@hooks/useInfiniteCarousel'

const testimonials = [
  { name: 'م/محمد حسني', location: 'سوهاج', text: 'خدمة ممتازة وسريعة! الفريق كان محترف جداً ووصل في الوقت المتفق عليه. أنصح الجميع بالتعامل معهم.' },
  { name: 'م/ حازم زيادن', location: 'اخميم', text: 'تجربة رائعة من البداية للنهاية، الدعم متواصل والأسعار مناسبة جداً بالنسبة للجودة المقدمة.' },
  { name: 'م/محمد عبد الحميد', location: 'المراغه', text: 'تعامل احترافي وسرعة في التنفيذ وجودة العمل تفوق التوقعات. سأتعامل معهم مرة أخرى بالتأكيد.' },
  { name: 'م/عبدالرحمن أكرم', location: 'سوهاج', text: 'من أفضل التطبيقات اللي تعاملت معها، كل الخدمات اللي أحتاجها في مكان واحد وبسهولة.' },
  { name: 'م/محمد سعيد', location: 'أخميم', text: 'تطبيق ممتاز وفكرة رائعة وفرت علينا الكثير من الجهد والوقت. أنصح بتجربته.' },
  { name: 'م/عمرو مصطفي', location: 'سوهاج', text: 'خدمة موثوقة وفنيين على أعلى مستوى، شكراً لكم على هذا المجهود والاهتمام بالتفاصيل.' },
]

export default function TestimonialsSection() {
  const trackRef = useRef(null)
  const [activeDot, setActiveDot] = useState(0)

  useInfiniteCarousel(trackRef, testimonials.length, {
    interval: 3000,
    onIndexChange: setActiveDot,
  })

  const scrollToCard = (index) => {
    const track = trackRef.current
    if (!track?.carouselControls) return
    const cards = track.querySelectorAll('.testimonial-card')
    const targetIndex = index + testimonials.length
    if (!cards[targetIndex]) return
    track.carouselControls.goTo(targetIndex)
    setActiveDot(index)
  }

  const goPrev = () => {
    trackRef.current?.carouselControls?.goPrev()
  }

  const goNext = () => {
    trackRef.current?.carouselControls?.goNext()
  }

  return (
    <section className="reveal bg-[#f5f6f6] rounded-[2.4rem] mx-auto max-w-[120rem] my-[2.4rem] py-[8rem] pb-[6rem] px-0 border border-[#eef0f2] shadow-[0_10px_40px_rgba(0,0,0,0.02)] overflow-hidden">
      <div className="max-w-[120rem] mx-auto px-[2rem]">
        <h2 className="font-suisse text-[3.6rem] font-bold text-[#1a1d1f] text-center mb-[4.8rem] reveal">آراء عملائنا</h2>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center items-center gap-[2rem] md:gap-[4rem] mb-[6.4rem] reveal">
          <div className="flex flex-col items-center gap-[0.8rem]">
            <span className="text-[#059669] text-[2.8rem] font-bold flex items-center gap-[0.8rem]">+25K</span>
            <span className="text-[#64748b] text-[1.6rem]">عميل سعيد</span>
          </div>
          <div className="hidden md:block w-px h-[4rem] bg-[#e2e8f0]" />
          <div className="flex flex-col items-center gap-[0.8rem]">
            <span className="text-[#059669] text-[2.8rem] font-bold flex items-center gap-[0.8rem]">4.8 <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24"><path fill="#facc15" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg></span>
            <span className="text-[#64748b] text-[1.6rem]">متوسط التقييم</span>
          </div>
          <div className="hidden md:block w-px h-[4rem] bg-[#e2e8f0]" />
          <div className="flex flex-col items-center gap-[0.8rem]">
            <span className="text-[#059669] text-[2.8rem] font-bold">98%</span>
            <span className="text-[#64748b] text-[1.6rem]">نسبة رضا العملاء</span>
          </div>
          <div className="hidden md:block w-px h-[4rem] bg-[#e2e8f0]" />
          <div className="flex flex-col items-center gap-[0.8rem]">
            <span className="text-[#059669] text-[2.8rem] font-bold">+50K</span>
            <span className="text-[#64748b] text-[1.6rem]">طلب مكتمل</span>
          </div>
        </div>

        {/* Slider */}
        <div className="relative flex items-center gap-[2rem] mb-[2.4rem]">
          <button onClick={goNext} className="w-[4.8rem] h-[4.8rem] rounded-full bg-[#f1f5f9] border-none flex justify-center items-center cursor-pointer text-[#059669] transition-all hover:bg-[#e2e8f0] shrink-0">
            <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
          </button>

          <div className="flex-1 overflow-hidden">
            <div ref={trackRef} className="slider-track flex gap-[2.4rem] overflow-x-auto scroll-smooth snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
              {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
                <div key={`${t.name}-${i}`} className="testimonial-card snap-center flex-none flex flex-col bg-white rounded-[1.6rem] p-[2.4rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] w-[calc(100%-1.8rem)] min-w-[28rem] md:w-[calc(50%-1.8rem)] lg:w-[calc(33.333%-1.8rem)] xl:w-[calc(25%-1.8rem)]">
                  <div className="flex justify-between items-start mb-[1.6rem]">
                    <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="#059669"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" /></svg>
                    <div className="flex gap-[0.4rem]">
                      {[...Array(5)].map((_, j) => (
                        <svg key={j} className="w-[1.6rem] h-[1.6rem]" viewBox="0 0 24 24"><path fill="#facc15" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-[#475569] text-[1.5rem] leading-[1.8] mb-[2.4rem] flex-1 text-right">{t.text}</p>
                  <div className="flex items-center gap-[1.6rem] border-t border-[#f1f5f9] pt-[1.6rem]">
                    <div className="w-[4.8rem] h-[4.8rem] rounded-full bg-[#f1f5f9] flex items-center justify-center text-[#94a3b8]">
                      <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" /></svg>
                    </div>
                    <div className="flex flex-col gap-[0.4rem] text-right">
                      <div className="flex items-center justify-end gap-[0.8rem]">
                        <span className="font-semibold text-[#1a1d1f] text-[1.4rem]">{t.name}</span>
                        <svg className="w-[1.6rem] h-[1.6rem]" viewBox="0 0 24 24" fill="#059669"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
                      </div>
                      <span className="text-[#94a3b8] text-[1.2rem]">{t.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={goPrev} className="w-[4.8rem] h-[4.8rem] rounded-full bg-[#f1f5f9] border-none flex justify-center items-center cursor-pointer text-[#059669] transition-all hover:bg-[#e2e8f0] shrink-0">
            <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-[0.8rem] mb-[6.4rem]">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => scrollToCard(i)} className={`w-[0.8rem] h-[0.8rem] rounded-full transition-colors cursor-pointer ${i === activeDot ? 'bg-[#059669]' : 'bg-[#cbd5e1]'}`} />
          ))}
        </div>

        {/* Features Banner */}
        <div className="bg-white rounded-[2.4rem] py-[3.2rem] px-[4.8rem] flex flex-col md:flex-row justify-between items-center gap-[2rem] md:gap-0">
          {[
            { icon: 'phone', title: 'دعم على مدار الساعة', desc: 'نحن هنا لخدمتك في أي وقت' },
            { icon: 'shield', title: 'جودة مضمونة', desc: 'ضمان على جميع الخدمات' },
            { icon: 'clock', title: 'خدمة سريعة', desc: 'استجابة فورية في أقل وقت' },
            { icon: 'check', title: 'موثوقون ومعتمدون', desc: 'فنيون معتمدون وخدمة آمنة' },
          ].map((item, idx) => (
            <React.Fragment key={item.title}>
              <div className="flex flex-col items-center text-center gap-[1.2rem]">
                <div className="w-[4.8rem] h-[4.8rem] flex items-center justify-center">
                  <svg className="w-[3.2rem] h-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {item.icon === 'phone' && <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />}
                    {item.icon === 'shield' && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}
                    {item.icon === 'clock' && <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>}
                    {item.icon === 'check' && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#1a1d1f] text-[1.6rem] mb-[0.4rem] font-suisse font-bold">{item.title}</h4>
                  <p className="text-[#64748b] text-[1.4rem]">{item.desc}</p>
                </div>
              </div>
              {idx < 3 && <div className="hidden md:block w-px h-[6.4rem] bg-[#e2e8f0]" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
