import { Link, useLocation } from 'react-router-dom'

function SocialIcon({ className = '', children, label, extraClasses = '' }) {
  return (
    <a href="#" className={`flex h-[4rem] w-[4rem] items-center justify-center rounded-full border border-white/20 text-[#cbd5e1] transition-all duration-200 hover:border-[#55e8a5] hover:text-white ${extraClasses}`} aria-label={label}>
      {children}
    </a>
  )
}

export default function Footer() {
  const location = useLocation()
  const isHome = location.pathname === '/' || location.pathname === '/index.html'

  return (
    <div className={`relative w-full overflow-visible rounded-t-[2rem] bg-[#1a1a1a] text-white p-[1.2rem] md:p-[2rem] ${isHome ? 'mt-[10rem] md:mt-[18.4rem]' : 'mt-[6rem]'}`}>
      {isHome && (
        <div className="relative flex min-h-[22rem] items-center justify-center overflow-visible rounded-[0.8rem] bg-[#d2fae8] md:h-[35rem] md:min-h-[35rem]">
          <div className="absolute inset-0 z-[1] rounded-[0.8rem] bg-[url('/images/footer-bg.png')] bg-bottom bg-no-repeat bg-cover" />
          <img src="/images/hand-img.png" alt="تطبيق أي خدمة" className="absolute bottom-[-6rem] left-[-15rem] z-[3] hidden h-[115%] scale-110 object-contain object-left-bottom drop-shadow-[-10px_20px_30px_rgba(0,0,0,0.15)] md:block lg:left-[-16rem] lg:h-[130%] lg:scale-120 xl:left-[-20rem]" style={{ pointerEvents: 'none' }} />
          <img src="/images/logo.png" alt="أي خدمة" className="absolute right-[8rem] top-[-8rem] z-[3] hidden w-[26rem] object-contain md:block lg:right-[18rem] lg:w-[32rem] xl:right-[32rem]" style={{ pointerEvents: 'none' }} />

          <div className="relative z-[2] flex h-full items-center justify-center px-[4rem] md:justify-between lg:px-[18rem] xl:px-[27rem]">
            <div className="flex w-full flex-col items-center justify-center py-[3.2rem] text-center md:flex-1 md:py-[6.4rem] md:pt-[12rem]">
              <h2 className="mb-[1.6rem] font-suisse text-[2.4rem] font-bold text-[#1a1d1f] md:text-[4.8rem]">حمل تطبيق أي خدمة</h2>
              <p className="mb-[2rem] text-[1.4rem] text-[#475569] md:mb-[4.8rem] md:text-[2rem]">فتح آفاق جديدة لتجاربك</p>
              <div className="flex flex-wrap justify-center gap-[1.6rem]">
                <a href="#" className="transition-transform duration-200 hover:-translate-y-1"><img src="/images/apple-store.svg" alt="App Store" className="h-[4rem] w-auto md:h-[4.8rem]" /></a>
                <a href="#" className="transition-transform duration-200 hover:-translate-y-1"><img src="/images/google-play.svg" alt="Google Play" className="h-[4rem] w-auto md:h-[4.8rem]" /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="rounded-b-[2.1rem] bg-[#1a1d1f] p-[4rem_1.6rem_2.4rem] text-white md:p-[6.4rem_4.8rem_3.2rem]">
        <div className="flex flex-col gap-[3.2rem] pb-[4.8rem] text-center md:flex-row md:flex-wrap md:text-right lg:gap-[4rem]">
          <div className="w-full md:w-auto md:flex-[2]">
            <img src="/images/logo.png" alt="أي خدمة" className="mx-auto mb-[2rem] h-[4.8rem] w-auto brightness-0 invert md:mx-0 md:mb-[2.4rem]" />
            <p className="mx-auto max-w-full text-[1.4rem] leading-[1.8] text-[#94a3b8] md:mx-0 md:max-w-[80%]">منصة تجمع بين العملاء ومقدمي الخدمات المحترفين<br />لتجربة سهلة وآمنة وموثوقة</p>
          </div>

          <div className="w-full md:w-auto md:flex-1">
            <h3 className="mb-[2.4rem] font-suisse text-[1.8rem] font-bold text-[#55e8a5]">أي خدمة</h3>
            <ul className="m-0 p-0 list-none">
              <li className="mb-[1.6rem]"><a href="#" className="text-[1.5rem] text-[#cbd5e1] transition-colors duration-200 hover:text-white">من نحن</a></li>
              <li className="mb-[1.6rem]"><a href="#" className="text-[1.5rem] text-[#cbd5e1] transition-colors duration-200 hover:text-white">انضم إلينا</a></li>
              <li className="mb-[1.6rem]"><a href="#" className="text-[1.5rem] text-[#cbd5e1] transition-colors duration-200 hover:text-white">المدونة</a></li>
              <li className="mb-[1.6rem]"><Link to="/contact" className="text-[1.5rem] text-[#cbd5e1] transition-colors duration-200 hover:text-white">تواصل معنا</Link></li>
            </ul>
          </div>

          <div className="w-full md:w-auto md:flex-1">
            <h3 className="mb-[2.4rem] font-suisse text-[1.8rem] font-bold text-[#55e8a5]">الخدمات</h3>
            <ul className="m-0 p-0 list-none">
              <li className="mb-[1.6rem]"><Link to="/services" className="text-[1.5rem] text-[#cbd5e1] transition-colors duration-200 hover:text-white">جميع الخدمات</Link></li>
              <li className="mb-[1.6rem]"><a href="#" className="text-[1.5rem] text-[#cbd5e1] transition-colors duration-200 hover:text-white">الطلب</a></li>
              <li className="mb-[1.6rem]"><a href="#" className="text-[1.5rem] text-[#cbd5e1] transition-colors duration-200 hover:text-white">العروض</a></li>
            </ul>
          </div>
          <div className="hidden lg:block lg:flex-[1.5]" />
        </div>

        <hr className="mb-[2.4rem] border-0 border-t border-white/10" />

        <div className="flex flex-col items-center justify-between gap-[2.4rem] text-center text-[1.4rem] text-[#94a3b8] md:flex-row md:text-right">
          <div className="flex flex-col items-center gap-[2rem] md:flex-row md:gap-[4.8rem]">
            <div className="flex items-center gap-[1rem] md:gap-[1.6rem]">
              <SocialIcon label="واتساب" extraClasses="border-[#22c55e] bg-[#22c55e] text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[1.8rem] w-[1.8rem]"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
              </SocialIcon>
              <SocialIcon label="اتصل بنا" extraClasses="border-white bg-white text-[#1a1d1f]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[1.8rem] w-[1.8rem]"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </SocialIcon>
            </div>

            <div className="flex items-center gap-[1rem] md:gap-[1.6rem]">
              <SocialIcon label="إكس"><svg viewBox="0 0 24 24" fill="currentColor" className="h-[1.8rem] w-[1.8rem]"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></SocialIcon>
              <SocialIcon label="يوتيوب"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[1.8rem] w-[1.8rem]"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg></SocialIcon>
              <SocialIcon label="فيسبوك"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[1.8rem] w-[1.8rem]"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></SocialIcon>
              <SocialIcon label="إنستغرام"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[1.8rem] w-[1.8rem]"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg></SocialIcon>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-y-[1.2rem] gap-x-[2rem] md:justify-end md:gap-[2.4rem]">
            <a href="#" className="text-[#94a3b8] transition-colors duration-200 hover:text-white">سياسة الخصوصية</a>
            <a href="#" className="text-[#94a3b8] transition-colors duration-200 hover:text-white">الشروط والأحكام</a>
            <span className="w-full md:w-auto">جميع الحقوق محفوظة © أي خدمة 2026</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
