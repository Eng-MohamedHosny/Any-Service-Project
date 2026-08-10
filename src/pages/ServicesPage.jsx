import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, searchServices, normalizeArabic } from '@data/services'
import ServiceCard from '@components/ui/ServiceCard'

// ==========================================
// 1. Animated Search Box Component
// ==========================================
function AnimatedSearch({ value, onChange, placeholderPhrases = ["ابحث عن خدمة..."] }) {
  const [placeholder, setPlaceholder] = useState("ابحث عن خدمة...");
  const [isFocused, setIsFocused] = useState(false);
  
  const typeState = useRef({
    phraseIndex: 0,
    charIndex: 0,
    isDeleting: false,
    timeoutId: null
  });
  
  // Use a ref to store phrases to avoid infinite re-renders if passed inline
  const phrasesRef = useRef(placeholderPhrases);
  useEffect(() => {
    phrasesRef.current = placeholderPhrases;
  }, [placeholderPhrases]);

  useEffect(() => {
    if (isFocused || phrasesRef.current.length === 0) {
      if (typeState.current.timeoutId) {
        clearTimeout(typeState.current.timeoutId);
      }
      return;
    }
    
    // Reset typing state on mount (useful for SPA nav and StrictMode)
    typeState.current.charIndex = 0;
    typeState.current.isDeleting = false;
    
    const type = () => {
      const phrases = phrasesRef.current;
      if (phrases.length === 0) return;
      
      const state = typeState.current;
      const currentPhrase = phrases[state.phraseIndex % phrases.length];
      
      if (state.isDeleting) {
        setPlaceholder(currentPhrase.substring(0, state.charIndex - 1));
        state.charIndex--;
      } else {
        setPlaceholder(currentPhrase.substring(0, state.charIndex + 1));
        state.charIndex++;
      }
      
      let typeSpeed = state.isDeleting ? 30 : 80;
      
      if (!state.isDeleting && state.charIndex === currentPhrase.length) {
        typeSpeed = 1500;
        state.isDeleting = true;
      } else if (state.isDeleting && state.charIndex === 0) {
        state.isDeleting = false;
        state.phraseIndex++;
        typeSpeed = 500;
      }
      
      state.timeoutId = setTimeout(type, typeSpeed);
    };
    
    // Start typing immediately
    type();
    
    return () => clearTimeout(typeState.current.timeoutId);
  }, [isFocused]);

  return (
    <div className="flex justify-center items-center gap-[1.5rem] max-w-[900px] w-full mx-auto mb-[3.2rem]">
      <div className="flex items-center bg-white border border-slate-200 rounded-[16px] px-[1.5rem] h-[56px] flex-grow transition-all duration-300 focus-within:border-emerald focus-within:shadow-[0_0_0_3px_rgba(5,150,105,0.1)]">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => {
            setIsFocused(true);
            setPlaceholder("ابحث عن خدمة...");
          }}
          onBlur={() => {
            if (!value) setIsFocused(false);
          }}
          placeholder={placeholder}
          aria-label="البحث عن خدمة"
          className="border-none outline-none w-full h-full text-[2.4rem] text-text-dark bg-transparent placeholder:text-slate-400"
        />
        <button className="bg-transparent border-none cursor-pointer text-text-secondary flex items-center justify-center p-0 outline-none">
          <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>
      <button className="flex items-center gap-[0.8rem] bg-white border border-slate-200 px-[2.4rem] rounded-[16px] text-[1.6rem] text-text-dark cursor-pointer transition-all duration-300 h-[56px] font-medium whitespace-nowrap shrink-0 hover:border-border-hover hover:bg-slate-50">
        <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"></path>
        </svg>
        فلتر
      </button>
    </div>
  );
}

// ==========================================
// 2. Category Card Component
// ==========================================
function SubcategoryCard({ sub, parentCategory }) {
  const query = new URLSearchParams({
    title: sub.title,
    desc: sub.desc || `أفضل الفنيين المتخصصين لتقديم خدمات ${sub.title} بأعلى جودة.`,
    img: sub.img || parentCategory.image || '',
    parent: parentCategory.name,
  }).toString()

  return <ServiceCard title={sub.title} description={sub.desc || `أفضل الفنيين المتخصصين لتقديم خدمات ${sub.title} بأعلى جودة.`} image={sub.img || parentCategory.image} to={`/service-profile?${query}`} />
}

// ==========================================
// 4. Quick Services Carousel Component
// ==========================================
function QuickServicesCarousel() {
  const trackRef = useRef(null)
  const trackContainerRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const autoSlideInterval = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  
  const quickServices = [
    { title: 'تركيب حنفية', price: '120 ج.م', img: '/services-images/حنفية-Photoroom.png' },
    { title: 'تركيب أنبوبة غاز', price: '150 ج.م', img: '/services-images/انبوبه-Photoroom.png' },
    { title: 'تسليك مجاري', price: '180 ج.م', img: '/services-images/مصفاية حوض-Photoroom.png' },
    { title: 'تركيب ستارة', price: '100 ج.م', img: '/services-images/ستاره-Photoroom.png' },
    { title: 'تركيب تلفزيون', price: '150 ج.م', img: '/services-images/علاقة تلفيزيون-Photoroom.png' },
    { title: 'تركيب مروحة سقف', price: '180 ج.م', img: '/services-images/مروحة-Photoroom.png' },
  ]
  const numOriginalCards = quickServices.length
  
  // Clone cards for infinite loop
  const displayServices = [...quickServices, ...quickServices]

  const getItemWidth = () => {
    if (!trackRef.current) return 0;
    const firstChild = trackRef.current.children[0];
    if (!firstChild) return 0;
    const gap = parseFloat(window.getComputedStyle(trackRef.current).gap) || 0;
    return firstChild.offsetWidth + gap;
  }

  const updateSliderPosition = useCallback((animate = true) => {
    const track = trackRef.current;
    if (!track) return;
    if (animate) {
      track.style.transition = "transform 0.5s ease-in-out";
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
    } else {
      track.style.transition = "none";
      setIsTransitioning(false);
    }
    const itemWidth = getItemWidth();
    // In RTL, translating positive X moves the track right, revealing items on the left
    track.style.transform = `translateX(${currentIndex * itemWidth}px)`;
  }, [currentIndex]);

  useEffect(() => {
    updateSliderPosition(true);
    
    // Check loop condition
    if (currentIndex === numOriginalCards) {
      const timer = setTimeout(() => {
        setCurrentIndex(0);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, numOriginalCards, updateSliderPosition])

  // Need an effect for handling the instant snap back when currentIndex drops to 0 (handled by above effect mostly)
  // Actually, if we just snapped back to 0, we need to run updateSliderPosition(false) when currentIndex turns 0
  useEffect(() => {
    if (currentIndex === 0) {
      updateSliderPosition(false);
    }
  }, [currentIndex, updateSliderPosition])

  const moveToNext = useCallback(() => {
    if (isTransitioning) return;
    setCurrentIndex(prev => prev + 1);
  }, [isTransitioning]);

  const moveToPrev = useCallback(() => {
    if (isTransitioning) return;
    if (currentIndex === 0) {
      // Instantly snap to the cloned version
      const track = trackRef.current;
      track.style.transition = "none";
      const itemWidth = getItemWidth();
      track.style.transform = `translateX(${numOriginalCards * itemWidth}px)`;
      // Force a reflow
      track.offsetHeight;
      setCurrentIndex(numOriginalCards - 1);
      setTimeout(() => {
        track.style.transition = "transform 0.5s ease-in-out";
        track.style.transform = `translateX(${(numOriginalCards - 1) * itemWidth}px)`;
      }, 50);
    } else {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex, isTransitioning, numOriginalCards]);

  const startAutoSlide = useCallback(() => {
    if (!autoSlideInterval.current && !isHovering) {
      autoSlideInterval.current = setInterval(moveToNext, 3000);
    }
  }, [isHovering, moveToNext]);

  const stopAutoSlide = useCallback(() => {
    if (autoSlideInterval.current) {
      clearInterval(autoSlideInterval.current);
      autoSlideInterval.current = null;
    }
  }, []);

  const resetAutoSlide = () => {
    stopAutoSlide();
    startAutoSlide();
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, [startAutoSlide, stopAutoSlide]);

  return (
    <section className="bg-surface-secondary py-[5rem] overflow-hidden m-[2.4rem] rounded-[2.4rem]" aria-label="خدمات سريعة">
      <div 
        className="max-w-[1432px] mx-[20px] px-[3rem] flex items-center gap-[2.5rem]"
        ref={trackContainerRef}
        onMouseEnter={() => { setIsHovering(true); stopAutoSlide(); }}
        onMouseLeave={() => { setIsHovering(false); startAutoSlide(); }}
      >
        <div className="shrink-0 w-auto max-w-[200px]">
          <h2 className="text-[2.4rem] text-text-dark leading-[1.4] mb-[0.8rem] font-suisse font-bold">خدمات سريعة<br/><span className="text-emerald font-bold">الأكثر طلباً</span></h2>
          <p className="text-[1.4rem] font-bold text-text-secondary">حلول سريعة لمشاكل يومية</p>
        </div>
        
        <div className="flex items-center flex-grow gap-[1.5rem] overflow-hidden">
          <button 
            onClick={() => { moveToPrev(); resetAutoSlide(); }} 
            className="w-[40px] h-[40px] shrink-0 rounded-full bg-white border border-slate-200 flex items-center justify-center cursor-pointer text-text-dark shadow-[0_2px_4px_rgba(0,0,0,0.05)] transition-all duration-300 hover:bg-slate-50 hover:border-border-hover hover:text-emerald z-10" 
            aria-label="السابق"
          >
            <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
          
          <div className="flex-grow overflow-hidden relative">
            <div ref={trackRef} className="flex gap-[1.5rem] w-max py-[1rem] will-change-transform">
              {displayServices.map((service, index) => (
                <div 
                  key={`${service.title}-${index}`} 
                  className="min-w-[260px] bg-white border border-[#e2e8f0] rounded-[12px] p-[2rem] flex flex-row-reverse justify-between items-center transition-all duration-300 cursor-pointer hover:-translate-y-[5px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.05)] hover:border-[#cbd5e1]"
                  aria-hidden={index >= numOriginalCards}
                >
                  <div className="flex flex-col gap-[0.5rem] text-right">
                    <h4 className="text-[1.6rem] text-text-dark m-0 font-semibold font-suisse">{service.title}</h4>
                    <p className="text-[1.3rem] text-text-secondary m-0">يبدأ من</p>
                    <span className="text-[1.6rem] font-bold text-emerald">{service.price}</span>
                  </div>
                  <div className="w-[90px] h-[90px] flex items-center justify-center">
                    <img src={service.img} alt={service.title} className="max-w-full max-h-full object-contain" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            onClick={() => { moveToNext(); resetAutoSlide(); }} 
            className="w-[40px] h-[40px] shrink-0 rounded-full bg-white border border-slate-200 flex items-center justify-center cursor-pointer text-text-dark shadow-[0_2px_4px_rgba(0,0,0,0.05)] transition-all duration-300 hover:bg-slate-50 hover:border-border-hover hover:text-emerald z-10" 
            aria-label="التالي"
          >
            <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 5. Features Banner Component
// ==========================================
function FeaturesBanner() {
  const features = [
    { title: 'دعم على مدار الساعة', desc: 'نحن هنا لخدمتك في أي وقت', icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path> },
    { title: 'جودة مضمونة', desc: 'ضمان على جميع الخدمات', icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path> },
    { title: 'خدمة سريعة', desc: 'استجابة فورية في أقل وقت', icon: <><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></> },
    { title: 'موثوقون ومعتمدون', desc: 'فنيون معتمدون وخدمة آمنة', icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path> },
  ]

  return (
    <div className="bg-surface-secondary rounded-[2.4rem] p-[3.2rem_4.8rem] flex justify-center items-center m-[2.4rem_auto] max-w-[1200px] gap-[4rem]">
      {features.map((f, i) => (
        <div key={i} className="contents">
          <div className="flex flex-col items-center text-center gap-[1.2rem]">
            <div className="w-[4.8rem] h-[4.8rem] flex items-center justify-center">
              <svg className="w-[3.2rem] h-[3.2rem] text-emerald" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{f.icon}</svg>
            </div>
            <div>
              <h4 className="text-text-dark text-[1.6rem] mb-[0.4rem] font-bold font-suisse">{f.title}</h4>
              <p className="text-[1.4rem] text-text-secondary m-0">{f.desc}</p>
            </div>
          </div>
          {i < features.length - 1 && <div className="w-[1px] h-[6rem] bg-slate-200"></div>}
        </div>
      ))}
    </div>
  )
}

// ==========================================
// Main Page Component
// ==========================================
export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [filteredCategories, setFilteredCategories] = useState(categories)
  const [subSearchQuery, setSubSearchQuery] = useState('')
  
  // Animation states for view switching
  const [isMainVisible, setIsMainVisible] = useState(true)
  const [isSubVisible, setIsSubVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const defaultPhrases = [
    "ابحث عن: تنظيف منازل...",
    "ابحث عن: سباكة...",
    "ابحث عن: تركيب كاميرات...",
    "ابحث عن: فني تكييف...",
    "ابحث عن: نقاشة...",
    "ابحث عن: عفش ونقل..."
  ];

  // Handle URL category param
  useEffect(() => {
    const categoryParam = searchParams.get('category')
    if (categoryParam) {
      const found = categories.find((c) =>
        c.name === categoryParam ||
        c.subcategories.some((s) => s.title === categoryParam)
      )
      if (found) {
        showSubView(found, true)
      }
    }
  }, [searchParams])

  // Search handler for main categories
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredCategories(categories)
      return
    }
    const results = searchServices(searchQuery)
    setFilteredCategories(results)
  }, [searchQuery])

  const showSubView = (category, instant = false) => {
    setSelectedCategory(category)
    setSubSearchQuery('')
    
    if (instant) {
      setIsMainVisible(false)
      setIsSubVisible(true)
    } else {
      setIsTransitioning(true)
      setIsMainVisible(false)
      setTimeout(() => {
        setIsSubVisible(true)
        setIsTransitioning(false)
      }, 300)
    }
  }

  const showMainView = () => {
    setIsTransitioning(true)
    setIsSubVisible(false)
    setTimeout(() => {
      setSelectedCategory(null)
      setSearchParams({})
      setIsMainVisible(true)
      setIsTransitioning(false)
    }, 300)
  }

  const filteredSubs = selectedCategory?.subcategories.filter((sub) => {
    if (!subSearchQuery.trim()) return true
    const query = normalizeArabic(subSearchQuery)
    const title = normalizeArabic(sub.title)
    const desc = sub.desc ? normalizeArabic(sub.desc) : ''
    return title.includes(query) || desc.includes(query)
  }) || []

  const subPhrases = selectedCategory 
    ? selectedCategory.subcategories.map(s => `ابحث عن: ${s.title}...`)
    : defaultPhrases;

  return (
    <div className="p-0 m-0">
      <div className="bg-surface-secondary rounded-[2.4rem] m-[2.4rem] border border-border shadow-[0_10px_40px_rgba(0,0,0,0.02)] overflow-hidden">
        
        {/* MAIN VIEW */}
        <div style={{ display: isSubVisible && !isTransitioning ? 'none' : 'block', opacity: isMainVisible ? 1 : 0, transition: 'opacity 0.4s ease' }}>
          <section className="p-[4rem_2rem_2.5rem] text-center">
            <h1 className="text-[3.2rem] text-text-dark mb-[1.2rem] font-bold font-suisse">جميع الخدمات التي تحتاجها في مكان واحد</h1>
            <p className="text-[1.6rem] text-text-secondary mb-[3.2rem]">اختر الخدمة التي تناسبك ونحن نصلك بأفضل مقدمي الخدمة في منطقتك</p>
            <AnimatedSearch
              value={searchQuery}
              onChange={setSearchQuery}
              placeholderPhrases={defaultPhrases}
            />
          </section>

          <section className="w-full flex flex-col items-center p-[3rem_2rem_4rem]">
            {filteredCategories.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2.4rem] w-full max-w-[1200px]">
                {filteredCategories.map((category) => (
                  <ServiceCard
                    key={category.id}
                    title={category.name}
                    description={category.description}
                    image={category.image}
                    onClick={() => showSubView(category)}
                  />
                ))}
              </div>
            ) : (
              <div id="no-results-state" className="flex flex-col items-center justify-center text-center p-[4rem_2rem] max-w-[500px] mx-auto bg-white border border-border rounded-[1.6rem] shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                  <div className="w-[6.4rem] h-[6.4rem] rounded-full bg-[#f8fafc] flex items-center justify-center text-[#94a3b8] mb-[2rem]">
                      <svg className="w-[3.2rem] h-[3.2rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  </div>
                  <h3 className="text-[2rem] text-text-primary mb-[1.2rem] font-bold font-suisse">عذراً، لا توجد نتائج للبحث</h3>
                  <p className="text-[1.5rem] text-text-secondary leading-[1.6] m-0">يرجى التأكد من الكلمة المدخلة والمحاولة مرة أخرى</p>
              </div>
            )}
          </section>
        </div>

        {/* SUB VIEW */}
        <div style={{ display: isMainVisible && !isTransitioning ? 'none' : 'block', opacity: isSubVisible ? 1 : 0, transition: 'opacity 0.4s ease' }}>
          {selectedCategory && (
            <section className="transition-opacity duration-400 ease">
              <div className="relative p-[4rem_2rem_2.5rem] text-center flex flex-col items-center">
                
                <button onClick={showMainView} className="absolute top-[4rem] right-[4rem] flex items-center gap-[0.8rem] bg-white border border-[#e2e8f0] rounded-[1.6rem] p-[0.9rem_1.8rem] text-[1.4rem] font-medium text-[rgb(66,66,66)] cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 z-10 hover:shadow-[0_6px_16px_rgba(0,0,0,0.1)] hover:border-[#cbd5e1]">
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  العودة للخدمات
                </button>

                <div className="text-center max-w-[700px] mx-auto mb-[3.2rem]">
                  <h2 className="text-[3.2rem] font-bold text-text-dark m-[0_0_1.2rem] font-suisse">{selectedCategory.name}</h2>
                  <p className="text-[1.6rem] text-text-secondary m-0">{selectedCategory.description}</p>
                </div>

                <div className="relative w-full max-w-[900px] mx-auto mb-[4rem] flex justify-center items-center">
                  <AnimatedSearch
                    value={subSearchQuery}
                    onChange={setSubSearchQuery}
                    placeholderPhrases={subPhrases}
                  />
                  
                  <div className="absolute right-[-270px] top-[50%] -translate-y-1/2 pointer-events-none hidden lg:block">
                    <img 
                      src={selectedCategory.image} 
                      alt={selectedCategory.name} 
                      className="w-[250px] h-[250px] object-contain transition-all duration-500 drop-shadow-[0_12px_32px_rgba(0,0,0,0.15)]" 
                      onError={(e) => { e.target.src = '/images/placeholder.png' }}
                    />
                  </div>
                </div>
              </div>

              <div className="w-full flex flex-col items-center p-[3rem_2rem_4rem]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2.4rem] w-full max-w-[1200px]">
                  {filteredSubs.map((sub, index) => (
                    <SubcategoryCard key={`${sub.title}-${index}`} sub={sub} parentCategory={selectedCategory} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

      </div>

      <QuickServicesCarousel />
      <FeaturesBanner />
    </div>
  )
}
