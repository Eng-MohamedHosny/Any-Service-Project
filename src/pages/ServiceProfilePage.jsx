import React, { useEffect, useState, useRef } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { getServiceProfileData, getCarouselImages, getFAQ, getBeforeAfterImages } from '@data/services'
import '@styles/service-profile.css'

const ratingDistribution = [
  { rating: 5, percent: 85, count: 980 },
  { rating: 4, percent: 15, count: 180 },
  { rating: 3, percent: 5, count: 50 },
  { rating: 2, percent: 2, count: 20 },
  { rating: 1, percent: 1, count: 15 },
]

// A small counter component to handle the number animation independently
const AnimatedCounter = ({ target, started }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) return
    let start = null
    const duration = 1800
    const finalVal = parseInt(target, 10) || 0
    
    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * finalVal))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target])

  return <>{count.toLocaleString("ar-EG")}</>
}

export default function ServiceProfilePage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  
  const title = searchParams.get('title') || 'خدمة منزلية'
  const parent = searchParams.get('parent') || ''
  const desc = searchParams.get('desc') || 'خدمة احترافية ومضمونة تلبي احتياجاتك'
  const img = searchParams.get('img') || '/images/placeholder.png'

  const profileData = getServiceProfileData(title)
  const carouselImages = getCarouselImages(title)
  const faqs = getFAQ(profileData.faqCategory)
  const beforeAfter = getBeforeAfterImages(title)

  const [currentSlide, setCurrentSlide] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)
  const [activeSection, setActiveSection] = useState('section-overview')
  const [statsStarted, setStatsStarted] = useState(false)
  
  const [discountDropped, setDiscountDropped] = useState(false)
  const [showDiscountPopup, setShowDiscountPopup] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [copiedDiscount, setCopiedDiscount] = useState(false)

  const statsRef = useRef(null)

  // Carousel Navigation
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000)
    return () => clearInterval(timer)
  }, [carouselImages.length])

  // Scroll Reveal & ScrollSpy & Stats Observer
  useEffect(() => {
    // 1. Reveal Observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" })

    document.querySelectorAll('.sp-reveal').forEach(el => revealObserver.observe(el))

    // 2. ScrollSpy Observer
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, { rootMargin: "-15% 0px -80% 0px", threshold: 0 })

    document.querySelectorAll('section[id]').forEach(s => spyObserver.observe(s))

    // 3. Stats Observer
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !statsStarted) {
        setStatsStarted(true)
        document.querySelectorAll('.sp-stats-bar .stat-item').forEach((item, index) => {
          setTimeout(() => item.classList.add('animated'), index * 150)
        })
      }
    }, { threshold: 0.4 })
    
    if (statsRef.current) statsObserver.observe(statsRef.current)

    return () => {
      revealObserver.disconnect()
      spyObserver.disconnect()
      statsObserver.disconnect()
    }
  }, [statsStarted])

  // Discount Widget Logic
  useEffect(() => {
    if (!sessionStorage.getItem('giftDropped')) {
      setDiscountDropped(true)
      sessionStorage.setItem('giftDropped', 'true')
    }
    
    if (!sessionStorage.getItem('autoPopupShown')) {
      const timer = setTimeout(() => {
        setShowDiscountPopup(true)
        sessionStorage.setItem('autoPopupShown', 'true')
        setTimeout(() => setShowDiscountPopup(false), 8000)
      }, 10000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleActivateDiscount = () => {
    setShowDiscountPopup(false)
    setShowToast(true)
    setTimeout(() => {
      navigate(`/booking?service=${encodeURIComponent(title)}&desc=${encodeURIComponent(desc)}&img=${encodeURIComponent(img)}&discount=NEW50`)
    }, 2000)
  }

  const getHeroClass = (t) => {
    if (t.includes("حشرات") || t.includes("مكافحة") || t.includes("رش")) return "sp-hero-pest"
    if (t.includes("نظافة") || t.includes("تنظيف") || t.includes("غسيل")) return "sp-hero-clean"
    if (t.includes("صيانة") || t.includes("تصليح") || t.includes("سباكة") || t.includes("كهرباء")) return "sp-hero-maint"
    return "sp-hero-default"
  }

  const scrollToSection = (e, id) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: "smooth",
      })
    }
  }

  const tocItemClass = (sectionId) => `flex w-full cursor-pointer items-center gap-[12px] whitespace-nowrap rounded-[10px] px-[6px] py-[9px] text-[14px] font-medium no-underline transition-colors ${activeSection === sectionId ? 'bg-[#e4f2ec] text-brand' : 'text-[#999] hover:bg-[#f0f7f4] hover:text-brand'}`
  const tocIconClass = 'h-[20px] w-[20px] min-w-[20px] shrink-0'
  const tocLabelClass = 'text-[14px] opacity-0 transition-opacity duration-200 group-hover:opacity-100'

  return (
    <main className="service-profile-main relative">
      
      {/* Breadcrumb */}
      <div className="mx-auto w-full max-w-[1200px] px-[2rem]">
        <nav className="block h-auto w-auto bg-transparent pb-[2rem] text-right text-[1.4rem] text-text-muted">
          <Link className="text-text-muted no-underline transition-colors duration-200 hover:text-brand" to="/services">الخدمات</Link> /{' '}
          {parent && <><Link className="text-text-muted no-underline transition-colors duration-200 hover:text-brand" to={`/services?category=${encodeURIComponent(parent)}`} id="bc-parent-cat">{parent}</Link> /{' '}</>}
          <span className="font-semibold text-[#333]" id="bc-current-cat">{title}</span>
        </nav>
      </div>

      {/* Hero Carousel */}
      <div className="mx-auto w-full max-w-[1200px] px-[2rem]">
        <section className={`relative z-[1] mb-[-5rem] overflow-hidden rounded-[1.6rem] transition-[background] duration-500 ${getHeroClass(title)}`}>
          <div className="relative h-[450px] overflow-hidden max-md:h-[300px]" dir="ltr">
            <div 
              className="flex transition-transform duration-500 ease-in-out h-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {carouselImages.map((src, i) => (
                <div key={i} className="min-w-full h-full flex-shrink-0">
                  <img src={src} alt={`${title} ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
          
          <button className="absolute right-[2rem] top-1/2 z-10 flex h-[4rem] w-[4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white/80 p-0 transition-colors duration-200 hover:bg-white" id="carousel-btn-next" onClick={prevSlide}>
            <svg className="h-[2rem] w-[2rem] text-[#333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
          <button className="absolute left-[2rem] top-1/2 z-10 flex h-[4rem] w-[4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white/80 p-0 transition-colors duration-200 hover:bg-white" id="carousel-btn-prev" onClick={nextSlide}>
            <svg className="h-[2rem] w-[2rem] text-[#333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          
          <div className="absolute bottom-[7rem] left-1/2 z-10 flex -translate-x-1/2 gap-[0.8rem]" id="carousel-nav">
            {carouselImages.map((_, i) => (
              <button 
                key={i} 
                className={`h-[1rem] w-[1rem] cursor-pointer rounded-full border-0 p-0 ${currentSlide === i ? 'bg-white' : 'bg-white/50'}`}
                onClick={() => setCurrentSlide(i)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Service Summary Box */}
      <div className="mx-auto w-full max-w-[1200px] px-[2rem]">
        <section className="sp-summary-card sp-reveal visible relative z-10 mx-auto mb-[3rem] max-w-[900px] rounded-[2rem] border border-[#eee] bg-white/85 p-[2rem] text-center shadow-[0_10px_40px_rgba(0,0,0,0.05)] backdrop-blur-[16px]" id="section-overview">
          <div className="flex items-center justify-between">
            <div className="flex-1 text-center">
              <h1 className="mb-[1rem] font-suisse text-[3.8rem] font-bold text-[#222]" id="summary-title">{title}</h1>
              <p className="mx-auto max-w-[600px] text-[2rem] font-medium text-[#555]" id="summary-desc">{desc}</p>
            </div>
            <div className="summary-icon flex items-center justify-center">
              <img className="h-auto w-[200px]" src={img} alt="Icon" id="summary-main-icon" />
            </div>
          </div>
        </section>
      </div>

      {/* Zigzag Divider */}
      <div className="sp-zigzag-divider"></div>

      {/* What is included Section */}
      <div className="sp-container">
        <section className="sp-reveal mx-auto mb-[5rem] max-w-[900px] rounded-[2rem] border border-[#eee] bg-white p-[4rem] shadow-[0_10px_40px_rgba(0,0,0,0.05)]" id="section-includes">
          <div className="section-title mb-[3rem] flex items-center gap-[2rem]">
            <span className="h-px flex-1 bg-[#e0e0e0]"></span>
            <h2 className="whitespace-nowrap font-suisse text-[2.4rem] font-bold text-[#222]">ماذا تشمل هذه الخدمة؟</h2>
            <span className="h-px flex-1 bg-[#e0e0e0]"></span>
          </div>
          <ul className="includes-list m-0 flex list-none flex-col gap-[1.5rem] p-0">
            {profileData.includes.map((inc, i) => (
              <li key={i} className={`sp-reveal sp-reveal-delay-${(i % 5) + 1} relative flex items-center gap-[1.5rem] overflow-hidden rounded-[1rem] border border-[#eee] bg-[#f9fafa] px-[2rem] py-[1.5rem] text-[1.6rem] font-medium text-[#444] transition-all duration-300 hover:-translate-x-[5px] hover:bg-white hover:shadow-[0_4px_15px_rgba(0,0,0,0.05)]`}>
                <svg className="h-[28px] w-[28px] min-w-[28px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                <span id={`include-${i+1}`}>{inc}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Supported Types Section */}
      {profileData.showPestSection && (
        <div className="sp-container">
          <section className="sp-reveal mb-[6rem]" id="section-types">
            <h3 className="mb-[3rem] text-center font-suisse text-[2.2rem] text-[#222]">نتعامل مع جميع أنواع الحشرات والقوارض</h3>
            <div className="flex flex-wrap justify-center gap-[1.5rem]" id="types-grid">
              {['الصراصير', 'النمل الأبيض', 'بق الفراش', 'الفئران', 'النمل', 'العث'].map((type, i) => (
                <div key={i} className={`type-card sp-reveal sp-reveal-delay-${(i % 5) + 1} relative flex h-[150px] w-[150px] flex-col items-center justify-center gap-[1.5rem] overflow-hidden rounded-[1.6rem] border border-[#eee] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-[5px] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]`}>
                  <img src={`https://placehold.co/50x50/fff/333?text=P${i+1}`} className="mx-auto h-[50px] w-[50px] rounded-full" alt="" />
                  <span className="text-[1.6rem] font-medium text-[#333]">{type}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Customer Reviews */}
      <div className="mx-auto mb-[4rem] w-full max-w-[1200px] px-[2rem]">
        <section className="sp-reveal mb-[6rem]" id="section-reviews">
          <h3 className="mb-[3rem] text-center font-suisse text-[2.2rem] text-[#222]">تقييمات العملاء (1,245)</h3>
          <div className="grid grid-cols-[auto_1fr_1.5fr] gap-[4rem] rounded-[2rem] border border-[#eee] bg-white p-[4rem] max-[992px]:grid-cols-1 max-[992px]:gap-[3rem]">
            
            <div className="flex flex-col items-center justify-center border-l border-[#eee] pl-[4rem] text-center max-[992px]:border-b max-[992px]:border-l-0 max-[992px]:pb-[3rem] max-[992px]:pl-0">
              <div className="text-[5rem] font-bold leading-none text-[#222]">4.8</div>
              <div className="my-[1rem] text-[2rem] text-[#ffc107]">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <div className="mb-[1rem] text-[1.4rem] text-[#888]">من 5</div>
              <Link to="#" className="text-[1.4rem] font-medium text-brand no-underline">عرض جميع التقييمات</Link>
            </div>
            
            <div className="flex flex-col justify-center gap-[1rem] border-l border-[#eee] pl-[4rem] max-[992px]:border-b max-[992px]:border-l-0 max-[992px]:pb-[3rem] max-[992px]:pl-0">
              {ratingDistribution.map(({ rating, percent, count }) => (
                <div className="flex items-center gap-[1rem] text-[1.4rem] text-[#555]" key={rating}>
                  <span>{rating} ★</span>
                  <div className="h-[8px] flex-1 overflow-hidden rounded-[4px] bg-[#eee]"><div className="h-full rounded-[4px] bg-brand" style={{ width: `${percent}%` }} /></div>
                  <span>{count}</span>
                </div>
              ))}
            </div>
            
            <div className="sp-reveal flex flex-col justify-center">
              <div className="mb-[1.5rem] flex items-center justify-between">
                <div className="reviewer-info">
                  <h4 className="mb-[0.2rem] font-suisse text-[1.6rem] font-bold text-[#222]">أحمد محمد</h4>
                  <span className="text-[1.2rem] text-[#888]">منذ أسبوع</span>
                  <div className="mt-[0.5rem] text-[1.4rem] text-[#ffc107]"><span>★</span><span>★</span><span>★</span><span>★</span><span>★</span></div>
                </div>
                <img src="https://placehold.co/50x50/eaeaea/888?text=U" alt="User" className="h-[50px] w-[50px] rounded-full object-cover" />
              </div>
              <p className="text-[1.5rem] leading-[1.6] text-[#444]">خدمة ممتازة وسريعة، الفني كان محترف واستخدم مواد آمنة وما في أي ريحة مزعجة. أنصح بالتعامل معهم.</p>
            </div>
          </div>
        </section>
      </div>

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
              <img-comparison-slider>
                <img slot="first" src={beforeAfter.before} alt="قبل" className="h-full w-full object-cover" />
                <img slot="second" src={beforeAfter.after} alt="بعد" className="h-full w-full object-cover" />
                
                <div slot="handle" className="custom-handle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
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
                <div className={`relative z-10 overflow-hidden rounded-[1.4rem] border bg-white transition-all duration-300 ${openFaq === i ? 'border-brand shadow-[0_4px_20px_rgba(23,105,74,0.1)]' : 'border-[#eee] hover:border-[#c8e6d4] hover:shadow-[0_4px_18px_rgba(0,0,0,0.06)]'}`}>
                  <button type="button" className="flex w-full cursor-pointer items-center justify-between gap-[2rem] border-0 bg-transparent px-[2.4rem] py-[2rem] text-right" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span className={`pointer-events-none text-[1.7rem] font-semibold leading-[1.5] ${openFaq === i ? 'text-brand' : 'text-[#222]'}`}>{faq.q}</span>
                    <svg className={`h-[22px] w-[22px] min-w-[22px] shrink-0 text-[#aaa] transition-all duration-300 ${openFaq === i ? 'rotate-180 text-brand' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div className={`overflow-hidden px-[2.4rem] transition-[max-height,padding] duration-300 ${openFaq === i ? 'max-h-[300px] pb-[2rem]' : 'max-h-0'}`}><p className="border-t border-[#f0f0f0] pt-[1.6rem] text-[1.6rem] leading-[1.8] text-[#555]">{faq.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Table of Contents (Floating Nav) */}
      <div className="group fixed right-[2rem] top-1/2 z-[9999] flex w-[52px] -translate-y-1/2 flex-col items-start gap-[4px] overflow-hidden rounded-[16px] border border-[#e8e8e8] bg-white px-[10px] py-[14px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-[width,box-shadow] duration-300 hover:w-[175px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.13)]" id="sp-toc">
        <a href="#section-overview" onClick={(e) => scrollToSection(e, 'section-overview')} className={tocItemClass('section-overview')} title="نظرة عامة">
          <svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
          <span className={tocLabelClass}>نظرة عامة</span>
        </a>
        <a href="#section-includes" onClick={(e) => scrollToSection(e, 'section-includes')} className={tocItemClass('section-includes')} title="ماذا تشمل">
          <svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          <span className={tocLabelClass}>ماذا تشمل</span>
        </a>
        {profileData.showPestSection && (
          <a href="#section-types" onClick={(e) => scrollToSection(e, 'section-types')} className={tocItemClass('section-types')} title="الأنواع المدعومة">
            <svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
            <span className={tocLabelClass}>الأنواع</span>
          </a>
        )}
        <a href="#section-reviews" onClick={(e) => scrollToSection(e, 'section-reviews')} className={tocItemClass('section-reviews')} title="التقييمات">
          <svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <span className={tocLabelClass}>التقييمات</span>
        </a>
        {beforeAfter.before && (
          <a href="#section-gallery" onClick={(e) => scrollToSection(e, 'section-gallery')} className={tocItemClass('section-gallery')} title="معرض الصور">
            <svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            <span className={tocLabelClass}>معرض الصور</span>
          </a>
        )}
        <a href="#section-faq" onClick={(e) => scrollToSection(e, 'section-faq')} className={tocItemClass('section-faq')} title="الأسئلة الشائعة">
          <svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          <span className={tocLabelClass}>الأسئلة الشائعة</span>
        </a>
      </div>

      {/* Stats Counter Bar */}
      <div className="sp-stats-bar relative overflow-hidden bg-[linear-gradient(135deg,#0d3b26_0%,#17694a_100%)] py-[4rem]" id="sp-stats-bar" ref={statsRef}>
        <div className="mx-auto w-full max-w-[1200px] px-[2rem]">
          <div className="relative grid grid-cols-4 gap-[2rem] max-md:grid-cols-2">
            <div className={`stat-item text-center text-white${statsStarted ? ' animated' : ''}`}>
              <span className="text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white" data-target="1245"><AnimatedCounter target={1245} started={statsStarted} /></span>
              <span className="mt-[0.8rem] block text-[1.4rem] font-medium text-white/75">عميل سعيد</span>
            </div>
            <div className={`stat-item text-center text-white${statsStarted ? ' animated' : ''}`}>
              <span className="text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white" data-target="98"><AnimatedCounter target={98} started={statsStarted} /></span><span className="mr-[4px] inline-block text-[3.2rem] font-bold text-[#a8e6c7]">%</span>
              <span className="mt-[0.8rem] block text-[1.4rem] font-medium text-white/75">نسبة رضا العملاء</span>
            </div>
            <div className={`stat-item text-center text-white${statsStarted ? ' animated' : ''}`}>
              <span className="text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white" data-target="30"><AnimatedCounter target={30} started={statsStarted} /></span>
              <span className="mt-[0.8rem] block text-[1.4rem] font-medium text-white/75">يوم ضمان</span>
            </div>
            <div className={`stat-item text-center text-white${statsStarted ? ' animated' : ''}`}>
              <span className="text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white" data-target="2"><AnimatedCounter target={2} started={statsStarted} /></span>
              <span className="mt-[0.8rem] block text-[1.4rem] font-medium text-white/75">ساعة وصول أقصى</span>
            </div>
          </div>
        </div>
      </div>

      {/* Zigzag Divider */}
      <div className="sp-zigzag-divider"></div>

      {/* Footer Benefits */}
      <div className="mx-auto mb-[3rem] flex w-full max-w-[1200px] justify-between border-b border-[#eee] px-[2rem] py-[3rem] max-[992px]:flex-wrap max-[992px]:justify-center max-[992px]:gap-[2rem]">
        <div className="flex items-center gap-[1rem] text-[1.6rem] font-medium text-[#333]">
          <svg className="h-[2.4rem] w-[2.4rem] text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> خدمة سريعة
        </div>
        <div className="flex items-center gap-[1rem] text-[1.6rem] font-medium text-[#333]">
          <svg className="h-[2.4rem] w-[2.4rem] text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> ضمان رضا العميل
        </div>
        <div className="flex items-center gap-[1rem] text-[1.6rem] font-medium text-[#333]">
          <svg className="h-[2.4rem] w-[2.4rem] text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg> أسعار تنافسية
        </div>
        <div className="flex items-center gap-[1rem] text-[1.6rem] font-medium text-[#333]">
          <svg className="h-[2.4rem] w-[2.4rem] text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg> دعم على مدار الساعة
        </div>
      </div>

      {/* Sticky Booking Bar */}
      <div className="sticky-booking-bar">
        <div className="sp-container bar-content">
          <div className="support-contact">
            <div className="icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </div>
            <div>
              <h4>تحتاج استشارة؟</h4>
              <p>تواصل مع فريق الدعم وسنساعدك</p>
            </div>
          </div>
          <div className="price-info">
            <span>السعر يبدأ من</span>
            <div className="price"><strong>150</strong> ج.م</div>
            <small id="price-note">{profileData.priceNote || 'يختلف السعر حسب حجم ونطاق الخدمة المطلوبة'}</small>
          </div>
          <div className="action-buttons">
            <button onClick={() => navigate(`/booking?service=${encodeURIComponent(title)}&desc=${encodeURIComponent(desc)}&img=${encodeURIComponent(img)}`)} className="sp-btn-primary" id="btn-book-now">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              اطلب الخدمة الآن
            </button>
            <button className="sp-btn-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              تواصل عبر واتساب
            </button>
          </div>
        </div>
      </div>

      {/* Floating Discount Widget */}
      <div className={`sp-floating-discount ${discountDropped ? 'animate-drop' : ''} ${showDiscountPopup ? 'show-popup' : ''}`} id="floating-discount">
        <div className="discount-toggle" id="discount-toggle" onClick={() => setShowDiscountPopup(true)}>
          <img src="/images/discound-present%20(1).png" alt="هدية خصم" />
          <span className="pulse-ring"></span>
        </div>
        <div className="discount-popup" id="discount-popup">
          <button className="close-discount" id="close-discount" onClick={() => setShowDiscountPopup(false)}>&times;</button>
          <div className="discount-badge">عرض خاص</div>
          <h3>🎉 خصم 50% للعملاء الجدد!</h3>
          <p>استخدم كود الخصم واستمتع بنصف السعر على أول طلب لك معنا.</p>
          <div className="discount-code-box">
            <span className="code-text" id="promo-code">NEW50</span>
            <button className="sp-btn-copy" onClick={() => {
              navigator.clipboard.writeText('NEW50')
              setCopiedDiscount(true)
              setTimeout(() => setCopiedDiscount(false), 2000)
            }}>{copiedDiscount ? 'تم النسخ!' : 'نسخ الكود'}</button>
          </div>
          <button className="btn-order-now" onClick={handleActivateDiscount}>تفعيل الخصم</button>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="sp-toast show">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          <span>تم تفعيل خصم 50% بنجاح! جاري تحويلك للحجز...</span>
        </div>
      )}

    </main>
  )
}
