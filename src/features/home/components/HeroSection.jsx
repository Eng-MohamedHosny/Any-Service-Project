import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@components/layout/Header";

export default function HeroSection() {
	const navigate = useNavigate();

	return (
		<div className="relative m-[1.2rem] min-[480px]:m-[2.4rem] overflow-hidden rounded-[2.4rem] border border-[#eef0f2] bg-[#f5f6f6] pb-[4rem] shadow-[0_10px_40px_rgba(0,0,0,0.02)] lg:pb-[3.2rem]">
			<Header />
			<main className="container px-[1.6rem] max-w-[2000px] md:px-[4rem] lg:pl-0 lg:pr-[10rem] flex flex-col justify-center items-center">
				<section className="section--1 w-full  pt-[3.2rem] lg:pt-[7.2rem] flex flex-col lg:grid lg:grid-cols-[1.2fr_1fr] gap-[1.6rem] lg:gap-[4rem] items-center text-center lg:text-right">
					<div className="content reveal max-w-full lg:max-w-[65.5rem] min-w-0">
						<h3 className="text-brand text-[2rem] font-bold font-suisse leading-[4.8rem]">كل الخدمات المنزلية بين يديك</h3>
						<h1 className="font-suisse text-[3.8rem] md:text-[4.8rem] leading-[1.3] md:leading-[6rem] font-semibold my-[1.6rem]">
							احجز أفضل الفنيين
							<br />
							لجميع احتياجاتك المنزلية
						</h1>
						<p className="text-[#76797c] text-[1.8rem] leading-[3rem] font-medium text-center lg:text-right"> &bull; فنيون موثوقون &bull; اسعار مناسبة &bull; خدمة سريعة</p>

						<div className="tags flex flex-wrap justify-center lg:justify-start gap-[1.6rem] my-[3.2rem]">
							{[
								{ icon: "/images/thunderbolt-icon.svg", title: "حجز سريع", desc: "في أقل من دقيقتين" },
								{ icon: "/images/shield-icon.svg", title: "فنيون موثوقون", desc: "تم التحقق منهم" },
								{ icon: "/images/price-tag-icon.svg", title: "أسعار مناسبة", desc: "بدون رسوم خفية" },
							].map((tag) => (
								<div key={tag.title} className="tag flex items-center justify-start w-full max-w-[24rem] lg:max-w-[20rem] h-[7rem] bg-white rounded-[1.2rem] gap-[1.6rem] border-2 border-[#edeeee] shrink-0 p-2">
									<div className="image rounded-full bg-[#f5f4f1] w-[5rem] h-[5rem] flex justify-center items-center mr-[1.2rem]">
										<img src={tag.icon} alt="" className="w-[3rem] h-[3rem]" />
									</div>
									<div className="tag-content text-right">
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

						<div className="call-to-action-btns flex flex-col md:flex-row gap-[2.4rem] items-center my-[3.2rem] justify-center lg:justify-center">
							<button
								id="btn-provide-service"
								className="CTA w-full max-w-[400px] md:max-w-none md:w-[22.6rem] h-[4.4rem] rounded-sm border border-[#edeeee] bg-white text-[#1e293b] flex items-center justify-center font-medium text-[1.5rem] gap-[1.6rem] cursor-pointer hover:bg-[#f8fafc] hover:border-[#cbd5e1] transition-colors"
							>
								<svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
									<path d="M15.7 11.717a6 6 0 1 0-7.392 0 10.008 10.008 0 0 0-6.308 9.283v1a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-1a10.008 10.008 0 0 0-6.3-9.283zm-7.7-4.717a4 4 0 1 1 4 4 4 4 0 0 1-4-4zm-4 14a8 8 0 0 1 16 0z" />
								</svg>
								انضم كمقدم خدمة
							</button>
							<button
								id="btn-book-service"
								onClick={() => navigate("/services")}
								className="CTA w-full max-w-[400px] md:max-w-none md:w-[22.6rem] h-[4.4rem] rounded-sm bg-brand text-white flex items-center justify-center font-medium text-[1.5rem] gap-[1.6rem] cursor-pointer hover:bg-brand-dark transition-colors"
							>
								<svg className="w-7 h-7 fill-white" viewBox="0 0 512 512">
									<path d="M452 40h-24V0h-40v40H124V0H84v40H60C26.916 40 0 66.916 0 100v352c0 33.084 26.916 60 60 60h392c33.084 0 60-26.916 60-60V100C512 66.916 485.084 40 452 40zM472 452c0 11.028-8.972 20-20 20H60c-11.028 0-20-8.972-20-20V188h432v264zM472 148H40v-48c0-11.028 8.972-20 20-20h24v40h40V80h264v40h40V80h24c11.028 0 20 8.972 20 20v48z" />
									<rect x="76" y="230" width="40" height="40" />
									<rect x="156" y="230" width="40" height="40" />
									<rect x="236" y="230" width="40" height="40" />
									<rect x="316" y="230" width="40" height="40" />
									<rect x="396" y="230" width="40" height="40" />
									<rect x="76" y="310" width="40" height="40" />
									<rect x="156" y="310" width="40" height="40" />
									<rect x="236" y="310" width="40" height="40" />
									<rect x="316" y="310" width="40" height="40" />
									<rect x="76" y="390" width="40" height="40" />
									<rect x="156" y="390" width="40" height="40" />
									<rect x="236" y="390" width="40" height="40" />
									<rect x="316" y="390" width="40" height="40" />
									<rect x="396" y="310" width="40" height="40" />
								</svg>
								احجز خدمة الأن
							</button>
						</div>

						<div className="download-part flex flex-col items-center gap-[1.6rem] mt-4">
							<p className="text-[1.6rem] font-ibm text-text-muted font-semibold">حمل التطبيق الأن</p>
							<div className="download-links flex justify-center items-center flex-row gap-[1.6rem]">
								<a href="#" className="hover:-translate-y-[3px] transition-transform">
									<img src="/images/google-play.svg" alt="google-play-icon.png" className="h-[4rem]" />
								</a>
								<a href="#" className="hover:-translate-y-[3px] transition-transform">
									<img src="/images/apple-store.svg" alt="apple-store-icon.png" className="h-[4rem]" />
								</a>
							</div>
						</div>
					</div>

					<div className="phone-img reveal w-full flex justify-center lg:justify-end mt-[4rem] lg:mt-0 relative right-[4rem] lg:right-0 self-center lg:self-auto max-w-[50rem] lg:max-w-none -mb-[4rem] lg:-mb-[6rem]">
						<img src="/images/section1-phone-img.png" alt="" className="max-w-full h-auto object-contain lg:object-left" />
					</div>
				</section>
			</main>
		</div>
	);
}
