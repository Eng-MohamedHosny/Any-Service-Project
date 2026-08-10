import React from 'react'
import Footer from '@components/layout/Footer'
import useReveal from '@hooks/useReveal'

import HeroSection from '../features/home/components/HeroSection'
import { ServicesCarousel, ServicesGrid } from '../features/home/components/ServicesShowcase'
import WhyUsSection from '../features/home/components/WhyUsSection'
import TestimonialsSection from '../features/home/components/TestimonialsSection'

export default function HomePage() {
  useReveal(true)

  const openCategory = (category) => {
    window.location.href = `/services?category=${encodeURIComponent(category)}`
  }

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#1a1d1f]">
      <HeroSection />
      <ServicesCarousel onCategoryClick={openCategory} onViewAll={() => window.location.href = '/services'} />
      <ServicesGrid onCategoryClick={openCategory} onViewAll={() => window.location.href = '/services'} />
      <WhyUsSection />
      <TestimonialsSection />
      <Footer />
    </div>
  )
}
