import React from 'react'
import { Link } from 'react-router-dom'

export default function Reviews({ ratingDistribution }) {
  return (
    <div className="mx-auto mb-[4rem] w-full max-w-[1200px] px-[2rem]">
      <section className="sp-reveal mb-[6rem]" id="section-reviews">
        <h3 className="mb-[3rem] text-center font-suisse text-[2.2rem] text-[#222]">تقييمات العملاء (1,245)</h3>
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_1.5fr] gap-[3rem] lg:gap-[4rem] rounded-[2rem] border border-[#eee] bg-white p-[2rem] md:p-[4rem]">
          
          <div className="flex flex-col items-center justify-center lg:border-l border-b lg:border-b-0 border-[#eee] pb-[3rem] lg:pb-0 lg:pl-[4rem] pl-0 text-center">
            <div className="text-[3.5rem] md:text-[5rem] font-bold leading-none text-[#222]">4.8</div>
            <div className="my-[1rem] text-[2rem] text-[#ffc107]">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <div className="mb-[1rem] text-[1.4rem] text-[#888]">من 5</div>
            <Link to="#" className="text-[1.4rem] font-medium text-brand no-underline">عرض جميع التقييمات</Link>
          </div>
          
          <div className="flex flex-col justify-center gap-[1rem] lg:border-l border-b lg:border-b-0 border-[#eee] pb-[3rem] lg:pb-0 lg:pl-[4rem] pl-0">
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
  )
}
