import { Link, useLocation } from 'react-router-dom'
import '@styles/footer.css'

function SocialIcon({ className = '', children, label }) {
  return (
    <a href="#" className={`social-icon ${className}`} aria-label={label}>
      {children}
    </a>
  )
}

export default function Footer() {
  const location = useLocation()
  const isHome = location.pathname === '/' || location.pathname === '/index.html'

  return (
    <div className="footer-wrapper site-footer">
      {isHome && (
        <div className="app-download-banner">
          <div className="banner-bg" style={{ backgroundImage: "url('/images/footer-bg.png')" }} />
          <img src="/images/hand-img.png" alt="تطبيق أي خدمة" className="banner-hand-img" />
          <img src="/images/logo.png" alt="أي خدمة" className="banner-logo-img" />

          <div className="banner-content">
            <div className="download-text">
              <h2>حمل تطبيق أي خدمة</h2>
              <p>فتح آفاق جديدة لتجاربك</p>
              <div className="store-buttons">
                <a href="#"><img src="/images/apple-store.svg" alt="App Store" /></a>
                <a href="#"><img src="/images/google-play.svg" alt="Google Play" /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="main-footer">
        <div className="footer-top">
          <div className="footer-logo-col">
            <img src="/images/logo.png" alt="أي خدمة" className="footer-logo" />
            <p>منصة تجمع بين العملاء ومقدمي الخدمات المحترفين<br />لتجربة سهلة وآمنة وموثوقة</p>
          </div>

          <div className="footer-links-col">
            <h3>أي خدمة</h3>
            <ul>
              <li><a href="#">من نحن</a></li>
              <li><a href="#">انضم إلينا</a></li>
              <li><a href="#">المدونة</a></li>
              <li><Link to="/contact">تواصل معنا</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h3>الخدمات</h3>
            <ul>
              <li><Link to="/services">جميع الخدمات</Link></li>
              <li><a href="#">الطلب</a></li>
              <li><a href="#">العروض</a></li>
            </ul>
          </div>
          <div className="footer-spacer" />
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <div className="contact-buttons">
              <SocialIcon className="whatsapp-icon" label="واتساب">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
              </SocialIcon>
              <SocialIcon className="call-icon" label="اتصل بنا">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </SocialIcon>
            </div>

            <div className="social-links">
              <SocialIcon label="إكس"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></SocialIcon>
              <SocialIcon className="youtube-btn" label="يوتيوب"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg></SocialIcon>
              <SocialIcon className="fb-btn" label="فيسبوك"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></SocialIcon>
              <SocialIcon className="ig-btn" label="إنستغرام"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg></SocialIcon>
            </div>
          </div>

          <div className="footer-bottom-right">
            <a href="#">سياسة الخصوصية</a>
            <a href="#">الشروط والأحكام</a>
            <span>جميع الحقوق محفوظة © أي خدمة 2026</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
