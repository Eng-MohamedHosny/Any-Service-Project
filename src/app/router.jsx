import { Suspense, lazy } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import Layout from '@components/layout/Layout'
import ErrorBoundary from '@components/ErrorBoundary'

// Lazy load all pages for code-splitting
const HomePage = lazy(() => import('@pages/HomePage'))
const ServicesPage = lazy(() => import('@pages/ServicesPage'))
const ServiceProfilePage = lazy(() => import('@pages/ServiceProfilePage'))
const BookingPage = lazy(() => import('@pages/BookingPage'))
const ContactPage = lazy(() => import('@pages/ContactPage'))
const LoginPage = lazy(() => import('@pages/LoginPage'))

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" role="status" aria-label="جاري التحميل">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin" />
        <p className="text-text-secondary text-lg">جاري التحميل...</p>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-suisse text-8xl font-bold text-brand mb-4">404</h1>
      <h2 className="font-suisse text-3xl font-bold text-text-primary mb-4">الصفحة غير موجودة</h2>
      <p className="text-text-secondary text-lg mb-8">عذراً، الصفحة التي تبحث عنها غير متوفرة.</p>
      <a href="/" className="bg-brand text-white px-8 py-3 rounded-xl font-semibold hover:bg-brand-dark transition-colors">
        العودة للرئيسية
      </a>
    </div>
  )
}

function LegacyRouteRedirect({ to }) {
  const location = useLocation()
  return <Navigate to={`${to}${location.search}${location.hash}`} replace />
}

export default function AppRouter() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<LegacyRouteRedirect to="/" />} />
        <Route path="/services" element={<Layout><ServicesPage /></Layout>} />
        <Route path="/services.html" element={<LegacyRouteRedirect to="/services" />} />
        <Route path="/service-profile" element={<Layout><ServiceProfilePage /></Layout>} />
        <Route path="/service-profile.html" element={<LegacyRouteRedirect to="/service-profile" />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/booking.html" element={<LegacyRouteRedirect to="/booking" />} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/contact.html" element={<LegacyRouteRedirect to="/contact" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login.html" element={<LegacyRouteRedirect to="/login" />} />
        <Route path="*" element={<Layout><NotFoundPage /></Layout>} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
