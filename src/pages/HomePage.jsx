import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '@components/layout/Header'
import Footer from '@components/layout/Footer'
import LegacyChatbot from '@components/LegacyChatbot'
import { categories } from '@data/services'
import useInfiniteCarousel from '@hooks/useInfiniteCarousel'
import '@styles/home.css'

function useReveal(enabled) {
  useEffect(() => {
    if (!enabled) return undefined
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('active')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' })

    document.querySelectorAll('.home-page .reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [enabled])
}

/* ───────────────────────────────────────────────
   Reveal on scroll (matches original .reveal)
   ─────────────────────────────────────────────── */
/* ─── Services Carousel ─── */
const homeCategories = categories.map(({ name, homeDescription, image }) => ({ title: name, desc: homeDescription, img: image }))

function ServicesCarousel({ onCategoryClick, onViewAll }) {
  const trackRef = useRef(null)

  const scroll = (dir) => {
    const track = trackRef.current
    if (!track?.carouselControls) return
    dir > 0 ? track.carouselControls.goPrev() : track.carouselControls.goNext()
  }

  useInfiniteCarousel(trackRef, homeCategories.length, { interval: 2500 })

  return (
    <section className="services-carousel-section">
      <h2 className="section-heading text-[2.8rem] mb-[3.2rem] reveal">تصفح جميع الخدمات</h2>
      <div className="carousel-wrapper reveal">
        <button onClick={() => scroll(1)} className="carousel-btn right-btn">
          <svg className="w-[2.4rem] h-[2.4rem] stroke-[#1e293b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>

        <div ref={trackRef} id="services-track" className="carousel-track">
          {[...homeCategories, ...homeCategories, ...homeCategories].map((cat, index) => (
              <button type="button" onClick={() => onCategoryClick(cat.title)} key={`${cat.title}-${index}`} className="service-card">
              <div className="img-placeholder">
                <img src={cat.img} alt={cat.title} />
              </div>
              <h3>{cat.title}</h3>
            </button>
          ))}
        </div>

        <button onClick={() => scroll(-1)} className="carousel-btn left-btn">
          <svg className="w-[2.4rem] h-[2.4rem] stroke-[#1e293b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
      </div>

      <button onClick={onViewAll} className="view-all-btn">
        <svg className="w-[2rem] h-[2rem] stroke-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
        عرض المزيد من الخدمات
      </button>
    </section>
  )
}

/* ─── Services Grid ─── */
function ServicesGrid({ onCategoryClick, onViewAll }) {
  return (
    <section className="services-grid-section">
      <div className="services-header text-center mb-[4.8rem] reveal">
        <span className="subtitle block text-brand text-[1.4rem] font-semibold mb-[1.2rem]">كل ما تحتاجه... في مكان واحد</span>
        <h2 className="main-title section-heading text-[3.2rem] mb-[1.6rem]">خدمات احترافية لأي احتياج منزلي</h2>
        <p className="description text-text-secondary text-[1.6rem] leading-[1.6]">نوفر لك مجموعة واسعة من الخدمات المنزلية الاحترافية<br />على يد فنيين موثوقين وبأسعار تنافسية</p>
      </div>

      <div className="s-grid">
        {homeCategories.map((cat) => (
          <button type="button" key={cat.title} onClick={() => onCategoryClick(cat.title)} className="s-card reveal text-right">
            <div className="s-card-img">
              <img src={cat.img} alt={cat.title} />
            </div>
            <div className="s-card-content">
              <h3>{cat.title}</h3>
              <p>{cat.desc}</p>
              <span className="arrow-btn">
                <svg className="w-[2rem] h-[2rem] stroke-[#64748b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
              </span>
            </div>
          </button>
        ))}
      </div>

      <button onClick={onViewAll} className="view-all-btn reveal">
        <svg className="w-[2rem] h-[2rem] stroke-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
        عرض المزيد من الخدمات
      </button>
    </section>
  )
}

/* ─── Why Us Section ─── */
function WhyUsSection() {
  return (
    <section className="why-us-section w-full flex flex-col items-center mt-[8rem] mb-[8rem] px-[2rem]">
      <h2 className="section-title section-heading text-[2.8rem] mb-[3.2rem] reveal">لماذا نحن</h2>
      <div className="why-us-grid max-w-[1200px] w-full border border-[#eef0f2] rounded-[1.6rem] overflow-hidden bg-[#fafafa] grid grid-cols-1">
        {/* Row 1 */}
        <div className="why-row reveal flex border-b border-[#eef0f2]">
          <div className="why-content flex-[0_0_50%] w-1/2 p-[4.8rem] flex flex-col justify-center border-l border-[#eef0f2]">
            <div className="why-icon mb-[2.4rem] flex h-[6.4rem] w-[6.4rem] items-center justify-center rounded-full bg-[#fef0d7] text-[#f59e0b]">
              <svg className="h-[3.2rem] w-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            </div>
            <h3 className="font-suisse text-[2.4rem] font-bold text-[#1e293b] mb-[1.6rem]">فنيون محترفون وموثوقون</h3>
            <p className="font-ibm text-[1.6rem] leading-[1.8] text-[#64748b] font-medium">نوفر لك نخبة من أفضل الفنيين والمهنيين الذين تم اختيارهم بعناية واختبار كفاءتهم لضمان تقديم أعلى جودة في جميع الخدمات المنزلية.</p>
          </div>
          <div className="why-image flex-[0_0_50%] w-1/2 flex items-center justify-center p-[3.2rem] bg-[#f5f6f6]">
            <img src="/images/فنيون محترفون.png" alt="فنيون محترفون" className="w-full h-full max-h-[40rem] object-cover rounded-[1.6rem]" />
          </div>
        </div>

        {/* Row 2 - reversed */}
        <div className="why-row reverse reveal flex border-b border-[#eef0f2]">
          <div className="why-content flex-[0_0_50%] w-1/2 p-[4.8rem] flex flex-col justify-center border-r border-[#eef0f2]">
            <div className="why-icon mb-[2.4rem] flex h-[6.4rem] w-[6.4rem] items-center justify-center rounded-full bg-[#ede9fe] text-[#8b5cf6]">
              <svg className="h-[3.2rem] w-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            </div>
            <h3 className="font-suisse text-[2.4rem] font-bold text-[#1e293b] mb-[1.6rem]">توافر على مدار 24 ساعة</h3>
            <p className="font-ibm text-[1.6rem] leading-[1.8] text-[#64748b] font-medium">نحن هنا لخدمتك في أي وقت تحتاجه. فريقنا متاح على مدار 24 ساعة طوال أيام الأسبوع للاستجابة السريعة وتلبية جميع طلباتك في أي وقت بكل احترافية.</p>
          </div>
          <div className="why-image flex-[0_0_50%] w-1/2 flex items-center justify-center p-[3.2rem] bg-white">
            <img src="/images/طوال24.png" alt="توافر 24 ساعة" className="w-full h-full max-h-[40rem] object-cover rounded-[1.6rem]" />
          </div>
        </div>

        {/* Row 3 */}
        <div className="why-row reveal flex">
          <div className="why-content flex-[0_0_50%] w-1/2 p-[4.8rem] flex flex-col justify-center border-l border-[#eef0f2]">
            <div className="why-icon mb-[2.4rem] flex h-[6.4rem] w-[6.4rem] items-center justify-center rounded-full bg-[#d1fae5] text-emerald-500">
              <svg className="h-[3.2rem] w-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>
            </div>
            <h3 className="font-suisse text-[2.4rem] font-bold text-[#1e293b] mb-[1.6rem]">توافر كل طرق الدفع</h3>
            <p className="font-ibm text-[1.6rem] leading-[1.8] text-[#64748b] font-medium">لتسهيل تجربتك، وفرنا لك خيارات دفع متعددة تناسب الجميع. يمكنك الدفع نقداً عند الاستلام أو عبر المحافظ الإلكترونية مثل فودافون كاش واتصالات كاش، بالإضافة إلى الدفع السريع والآمن عبر إنستاباي.</p>
          </div>
          <div className="why-image flex-[0_0_50%] w-1/2 flex items-center justify-center p-[3.2rem] bg-[#f5f6f6]">
            <div className="payment-methods-grid grid grid-cols-2 gap-[1.6rem] w-full max-w-[32rem]">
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

/* ─── Testimonials Section ─── */
const testimonials = [
  { name: 'م/محمد حسني', location: 'سوهاج', text: 'خدمة ممتازة وسريعة! الفريق كان محترف جداً ووصل في الوقت المتفق عليه. أنصح الجميع بالتعامل معهم.' },
  { name: 'م/ حازم زيادن', location: 'اخميم', text: 'تجربة رائعة من البداية للنهاية، الدعم متواصل والأسعار مناسبة جداً بالنسبة للجودة المقدمة.' },
  { name: 'م/محمد عبد الحميد', location: 'المراغه', text: 'تعامل احترافي وسرعة في التنفيذ وجودة العمل تفوق التوقعات. سأتعامل معهم مرة أخرى بالتأكيد.' },
  { name: 'م/عبدالرحمن أكرم', location: 'سوهاج', text: 'من أفضل التطبيقات اللي تعاملت معها، كل الخدمات اللي أحتاجها في مكان واحد وبسهولة.' },
  { name: 'م/محمد سعيد', location: 'أخميم', text: 'تطبيق ممتاز وفكرة رائعة وفرت علينا الكثير من الجهد والوقت. أنصح بتجربته.' },
  { name: 'م/عمرو مصطفي', location: 'سوهاج', text: 'خدمة موثوقة وفنيين على أعلى مستوى، شكراً لكم على هذا المجهود والاهتمام بالتفاصيل.' },
]

function TestimonialsSection() {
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
    <section className="testimonials-section reveal bg-[#f5f6f6] rounded-[2.4rem] mx-auto max-w-[120rem] my-[2.4rem] py-[8rem] pb-[6rem] px-0 border border-[#eef0f2] shadow-[0_10px_40px_rgba(0,0,0,0.02)] overflow-hidden">
      <div className="testimonials-container max-w-[120rem] mx-auto px-[2rem]">
        <h2 className="font-suisse text-[3.6rem] font-bold text-[#1a1d1f] text-center mb-[4.8rem] reveal">آراء عملائنا</h2>

        {/* Stats Row */}
        <div className="stats-row flex justify-center items-center gap-[4rem] mb-[6.4rem] reveal">
          <div className="stat-item flex flex-col items-center gap-[0.8rem]">
            <span className="stat-number text-[#059669] text-[2.8rem] font-bold flex items-center gap-[0.8rem]">+25K</span>
            <span className="stat-label text-[#64748b] text-[1.6rem]">عميل سعيد</span>
          </div>
          <div className="stat-divider w-px h-[4rem] bg-[#e2e8f0]" />
          <div className="stat-item flex flex-col items-center gap-[0.8rem]">
            <span className="stat-number text-[#059669] text-[2.8rem] font-bold flex items-center gap-[0.8rem]">4.8 <svg className="star-icon w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24"><path fill="#facc15" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg></span>
            <span className="stat-label text-[#64748b] text-[1.6rem]">متوسط التقييم</span>
          </div>
          <div className="stat-divider w-px h-[4rem] bg-[#e2e8f0]" />
          <div className="stat-item flex flex-col items-center gap-[0.8rem]">
            <span className="stat-number text-[#059669] text-[2.8rem] font-bold">98%</span>
            <span className="stat-label text-[#64748b] text-[1.6rem]">نسبة رضا العملاء</span>
          </div>
          <div className="stat-divider w-px h-[4rem] bg-[#e2e8f0]" />
          <div className="stat-item flex flex-col items-center gap-[0.8rem]">
            <span className="stat-number text-[#059669] text-[2.8rem] font-bold">+50K</span>
            <span className="stat-label text-[#64748b] text-[1.6rem]">طلب مكتمل</span>
          </div>
        </div>

        {/* Slider */}
        <div className="slider-wrapper relative flex items-center gap-[2rem] mb-[2.4rem]">
          <button onClick={goNext} className="slider-btn next-btn w-[4.8rem] h-[4.8rem] rounded-full bg-[#f1f5f9] border-none flex justify-center items-center cursor-pointer text-[#059669] transition-all hover:bg-[#e2e8f0] shrink-0">
            <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
          </button>

          <div className="slider-track-container flex-1 overflow-hidden">
            <div ref={trackRef} className="slider-track flex gap-[2.4rem] overflow-x-auto scroll-smooth">
              {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
                <div key={`${t.name}-${i}`} className="testimonial-card shrink-0 flex flex-col bg-white rounded-[1.6rem] p-[2.4rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)]" style={{ flex: '0 0 calc(25% - 1.8rem)', minWidth: '28rem', scrollSnapAlign: 'center' }}>
                  <div className="card-top flex justify-between items-start mb-[1.6rem]">
                    <svg className="quote-icon w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="#059669"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" /></svg>
                    <div className="stars flex gap-[0.4rem]">
                      {[...Array(5)].map((_, j) => (
                        <svg key={j} className="w-[1.6rem] h-[1.6rem]" viewBox="0 0 24 24"><path fill="#facc15" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      ))}
                    </div>
                  </div>
                  <p className="review-text text-[#475569] text-[1.5rem] leading-[1.8] mb-[2.4rem] flex-1">{t.text}</p>
                  <div className="user-info flex items-center gap-[1.6rem] border-t border-[#f1f5f9] pt-[1.6rem]">
                    <div className="user-avatar placeholder-avatar w-[4.8rem] h-[4.8rem] rounded-full bg-[#f1f5f9] flex items-center justify-center text-[#94a3b8]">
                      <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" /></svg>
                    </div>
                    <div className="user-details flex flex-col gap-[0.4rem]">
                      <div className="name-row flex items-center gap-[0.8rem]">
                        <span className="user-name font-semibold text-[#1a1d1f] text-[1.4rem]">{t.name}</span>
                        <svg className="verify-icon w-[1.6rem] h-[1.6rem]" viewBox="0 0 24 24" fill="#059669"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
                      </div>
                      <span className="user-location text-[#94a3b8] text-[1.2rem]">{t.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={goPrev} className="slider-btn prev-btn w-[4.8rem] h-[4.8rem] rounded-full bg-[#f1f5f9] border-none flex justify-center items-center cursor-pointer text-[#059669] transition-all hover:bg-[#e2e8f0] shrink-0">
            <svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
        </div>

        {/* Dots */}
        <div className="slider-dots flex justify-center gap-[0.8rem] mb-[6.4rem]">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => scrollToCard(i)} className={`w-[0.8rem] h-[0.8rem] rounded-full transition-colors cursor-pointer ${i === activeDot ? 'bg-[#059669]' : 'bg-[#cbd5e1]'}`} />
          ))}
        </div>

        {/* Features Banner */}
        <div className="features-banner bg-white rounded-[2.4rem] py-[3.2rem] px-[4.8rem] flex justify-between items-center">
          {[
            { icon: 'phone', title: 'دعم على مدار الساعة', desc: 'نحن هنا لخدمتك في أي وقت' },
            { icon: 'shield', title: 'جودة مضمونة', desc: 'ضمان على جميع الخدمات' },
            { icon: 'clock', title: 'خدمة سريعة', desc: 'استجابة فورية في أقل وقت' },
            { icon: 'check', title: 'موثوقون ومعتمدون', desc: 'فنيون معتمدون وخدمة آمنة' },
          ].map((item, idx) => (
            <div key={item.title} className="feature-item flex flex-col items-center text-center gap-[1.2rem]">
              <div className="feature-icon w-[4.8rem] h-[4.8rem] flex items-center justify-center">
                <svg className="w-[3.2rem] h-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {item.icon === 'phone' && <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />}
                  {item.icon === 'shield' && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}
                  {item.icon === 'clock' && <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>}
                  {item.icon === 'check' && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}
                </svg>
              </div>
              <div className="feature-text">
                <h4 className="text-[#1a1d1f] text-[1.6rem] mb-[0.4rem] font-suisse font-bold">{item.title}</h4>
                <p className="text-[#64748b] text-[1.4rem]">{item.desc}</p>
              </div>
            </div>
          ))}
          {/* Dividers between items */}
          {[0, 1, 2].map((i) => (
            <div key={i} className="feature-divider w-px h-[6.4rem] bg-[#e2e8f0]" />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Main Home Page ─── */
export default function HomePage() {
  const navigate = useNavigate()
  useReveal(true)

  const openCategory = (category) => {
    navigate(`/services?category=${encodeURIComponent(category)}`)
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-card">
        <Header />
        <main className="container">
          <section className="section--1">
            <div className="content reveal">
              <h3 className="text-brand text-[2rem] font-bold font-suisse leading-[4.8rem]">كل الخدمات المنزلية بين يديك</h3>
              <h1 className="font-suisse text-[4.8rem] leading-[6rem] font-semibold my-[1.6rem]">احجز أفضل الفنيين<br />لجميع احتياجاتك المنزلية</h1>
              <p className="text-[#76797c] text-[1.8rem] leading-[3rem] font-medium"> &bull;  فنيون موثوقون &bull; اسعار مناسبة &bull; خدمة سريعة</p>

              <div className="tags flex gap-[1.6rem] my-[3.2rem]">
                {[
                  { icon: '/images/thunderbolt-icon.svg', title: 'حجز سريع', desc: 'في أقل من دقيقتين' },
                  { icon: '/images/shield-icon.svg', title: 'فنيون موثوقون', desc: 'تم التحقق منهم' },
                  { icon: '/images/price-tag-icon.svg', title: 'أسعار مناسبة', desc: 'بدون رسوم خفية' },
                ].map((tag) => (
                  <div key={tag.title} className="tag flex items-center justify-start w-[20rem] h-[7rem] bg-white rounded-[1.2rem] gap-[1.6rem] border-2 border-[#edeeee] shrink-0">
                    <div className="image rounded-full bg-[#f5f4f1] w-[5rem] h-[5rem] flex justify-center items-center mr-[1.2rem]">
                      <img src={tag.icon} alt="" className="w-[3rem] h-[3rem]" />
                    </div>
                    <div className="tag-content">
                      <h4 className="font-suisse text-[14px] mb-1 font-bold">{tag.title}</h4>
                      <p className="font-suisse text-text-muted text-[1.2rem] font-bold">{tag.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="statistics flex items-center justify-between w-full my-[4rem]">
                <div className="stat flex-1 flex flex-col items-center justify-center text-center px-[1.6rem]">
                  <div className="rating-value flex items-center justify-center gap-[0.8rem] mb-[0.8rem]">
                    <img src="/images/star-icon.svg" alt="" className="w-[2.2rem] h-[2.2rem]" />
                    <h4 className="text-[3.2rem] font-bold text-brand leading-none m-0">4.8</h4>
                  </div>
                  <p className="text-[1.5rem] font-semibold text-text-muted m-0 leading-[1.4]">متوسط التقييم</p>
                </div>
                <div className="stat flex-1 flex flex-col items-center justify-center text-center px-[1.6rem] border-r border-[#e5e7eb]">
                  <h4 className="text-[3.2rem] font-bold text-brand leading-none mb-[0.8rem]">+8K</h4>
                  <p className="text-[1.5rem] font-semibold text-text-muted m-0 leading-[1.4]">فني محترف</p>
                </div>
                <div className="stat flex-1 flex flex-col items-center justify-center text-center px-[1.6rem]">
                  <h4 className="text-[3.2rem] font-bold text-brand leading-none mb-[0.8rem]">+25K</h4>
                  <p className="text-[1.5rem] font-semibold text-text-muted m-0 leading-[1.4]">خدمة مكتملة</p>
                </div>
              </div>

              <div className="call-to-action-btns flex gap-[2.4rem] items-center my-[3.2rem] justify-center">
                <button id="btn-provide-service" className="CTA w-[22.6rem] h-[4.4rem] rounded-lg border border-[#edeeee] bg-white text-[#1e293b] flex items-center justify-center font-medium text-[1.5rem] gap-[1.6rem] cursor-pointer hover:bg-[#f8fafc] hover:border-[#cbd5e1] transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M15.7 11.717a6 6 0 1 0-7.392 0 10.008 10.008 0 0 0-6.308 9.283v1a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-1a10.008 10.008 0 0 0-6.3-9.283zm-7.7-4.717a4 4 0 1 1 4 4 4 4 0 0 1-4-4zm-4 14a8 8 0 0 1 16 0z" /></svg>
                  انضم كمقدم خدمة
                </button>
                <button id="btn-book-service" onClick={() => navigate('/services')} className="CTA w-[22.6rem] h-[4.4rem] rounded-lg bg-brand text-white flex items-center justify-center font-medium text-[1.5rem] gap-[1.6rem] cursor-pointer hover:bg-brand-dark transition-colors">
                  <svg className="w-5 h-5 fill-white" viewBox="0 0 512 512"><path d="M452 40h-24V0h-40v40H124V0H84v40H60C26.916 40 0 66.916 0 100v352c0 33.084 26.916 60 60 60h392c33.084 0 60-26.916 60-60V100C512 66.916 485.084 40 452 40zM472 452c0 11.028-8.972 20-20 20H60c-11.028 0-20-8.972-20-20V188h432v264zM472 148H40v-48c0-11.028 8.972-20 20-20h24v40h40V80h264v40h40V80h24c11.028 0 20 8.972 20 20v48z" /><rect x="76" y="230" width="40" height="40" /><rect x="156" y="230" width="40" height="40" /><rect x="236" y="230" width="40" height="40" /><rect x="316" y="230" width="40" height="40" /><rect x="396" y="230" width="40" height="40" /><rect x="76" y="310" width="40" height="40" /><rect x="156" y="310" width="40" height="40" /><rect x="236" y="310" width="40" height="40" /><rect x="316" y="310" width="40" height="40" /><rect x="76" y="390" width="40" height="40" /><rect x="156" y="390" width="40" height="40" /><rect x="236" y="390" width="40" height="40" /><rect x="316" y="390" width="40" height="40" /><rect x="396" y="310" width="40" height="40" /></svg>
                  احجز خدمة الأن
                </button>
              </div>

              <div className="download-part flex flex-col items-center gap-[1.6rem] mt-4">
                <p className="text-[1.6rem] font-ibm text-text-muted font-semibold">حمل التطبيق الأن</p>
                <div className="download-links flex justify-center items-center flex-row gap-[1.6rem]">
                  <a href="#" className="hover:-translate-y-[3px] transition-transform"><img src="/images/google-play.svg" alt="google-play-icon.png" className="h-[4rem]" /></a>
                  <a href="#" className="hover:-translate-y-[3px] transition-transform"><img src="/images/apple-store.svg" alt="apple-store-icon.png" className="h-[4rem]" /></a>
                </div>
              </div>
            </div>

            <div className="phone-img reveal">
              <img src="/images/section1-phone-img.png" alt="" />
            </div>
          </section>
        </main>
      </div>
      <ServicesCarousel onCategoryClick={openCategory} />
      <ServicesGrid onCategoryClick={openCategory} />
      <WhyUsSection />
      <TestimonialsSection />
      <Footer />
      <LegacyChatbot />
    </div>
  )
}
