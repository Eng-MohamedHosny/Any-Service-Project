import React from "react";
import { Link } from "react-router-dom";

export default function ProfileHeader({ title, parent, desc, img, carouselImages, currentSlide, nextSlide, prevSlide, setCurrentSlide, getHeroClass }) {
	return (
		<>
			{/* Breadcrumb */}
			<div className="mx-auto w-full max-w-[1200px] px-[2rem]">
				<nav className="block h-auto w-auto bg-transparent pt-[2rem] md:pt-[3rem] pb-[2rem] text-right text-[1.4rem] text-text-muted">
					<Link className="text-text-muted no-underline transition-colors duration-200 hover:text-brand" to="/services">
						الخدمات
					</Link>{" "}
					/{" "}
					{parent && (
						<>
							<Link className="text-text-muted no-underline transition-colors duration-200 hover:text-brand" to={`/services?category=${encodeURIComponent(parent)}`} id="bc-parent-cat">
								{parent}
							</Link>{" "}
							/{" "}
						</>
					)}
					<span className="font-semibold text-[#333]" id="bc-current-cat">
						{title}
					</span>
				</nav>
			</div>

			{/* Hero Carousel */}
			<div className="mx-auto w-full max-w-[1200px] px-[2rem]">
				<section className={`relative z-[1] mb-[-5rem] overflow-hidden rounded-[1.6rem] transition-[background] duration-500 ${getHeroClass(title)}`}>
					<div className="relative h-[450px] overflow-hidden max-md:h-auto max-md:aspect-video" dir="ltr">
						<div className="flex transition-transform duration-500 ease-in-out h-full" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
							{carouselImages.map((src, i) => (
								<div key={i} className="min-w-full h-full flex-shrink-0">
									<img src={src} alt={`${title} ${i + 1}`} className="w-full h-full object-cover" />
								</div>
							))}
						</div>
					</div>

					<button
						className="absolute right-[2rem] top-1/2 z-10 flex h-[4rem] w-[4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white/80 p-0 transition-colors duration-200 hover:bg-white"
						id="carousel-btn-next"
						onClick={prevSlide}
					>
						<svg className="h-[2rem] w-[2rem] text-[#333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="9 18 15 12 9 6"></polyline>
						</svg>
					</button>
					<button
						className="absolute left-[2rem] top-1/2 z-10 flex h-[4rem] w-[4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white/80 p-0 transition-colors duration-200 hover:bg-white"
						id="carousel-btn-prev"
						onClick={nextSlide}
					>
						<svg className="h-[2rem] w-[2rem] text-[#333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="15 18 9 12 15 6"></polyline>
						</svg>
					</button>

					<div className="absolute bottom-[7rem] left-1/2 z-10 flex -translate-x-1/2 gap-[0.8rem]" id="carousel-nav">
						{carouselImages.map((_, i) => (
							<button key={i} className={`h-[1rem] w-[1rem] cursor-pointer rounded-full border-0 p-0 ${currentSlide === i ? "bg-white" : "bg-white/50"}`} onClick={() => setCurrentSlide(i)} />
						))}
					</div>
				</section>
			</div>

			{/* Service Summary Box */}
			<div className="mx-auto w-full max-w-[1200px] px-[2rem]">
				<section
					className="sp-summary-card sp-reveal visible relative z-10 mx-auto mb-[3rem] md:w-[95%] lg:w-full max-w-[900px] rounded-[2rem] py-[24px] border border-[#eee] bg-white/85  p-[1.5rem] md:p-[2rem] text-center shadow-[0_10px_40px_rgba(0,0,0,0.05)] backdrop-blur-[16px]"
					id="section-overview"
				>
					<div className="flex items-center justify-between flex-row md:flex-row">
						<div className="flex-1 text-center md:text-center">
							<h1 className="mb-[1rem] font-suisse text-[2.4rem] md:text-[3.8rem] font-bold text-[#222]" id="summary-title">
								{title}
							</h1>
							<p className="mx-auto md:mx-0 max-w-[600px] text-[1.4rem] md:text-[2rem] font-medium text-[#555]" id="summary-desc">
								{desc}
							</p>
						</div>
						<div className="summary-icon flex items-center justify-center mt-4 md:mt-0 transition-transform duration-400 hover:scale-[1.08] hover:-rotate-3">
							<img className="h-auto w-[100px] md:w-[200px]" src={img} alt="Icon" id="summary-main-icon" />
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
