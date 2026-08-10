import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getServiceProfileData, getCarouselImages, getFAQ, getBeforeAfterImages, getSubcategoryByTitle } from "@data/services";

import ProfileHeader from "../features/service-profile/components/ProfileHeader";
import ServiceDetails from "../features/service-profile/components/ServiceDetails";
import Reviews from "../features/service-profile/components/Reviews";

import "../styles/service-profile.css";

const ratingDistribution = [
	{ rating: 5, percent: 85, count: 980 },
	{ rating: 4, percent: 15, count: 180 },
	{ rating: 3, percent: 5, count: 50 },
	{ rating: 2, percent: 2, count: 20 },
	{ rating: 1, percent: 1, count: 15 },
];

// A small counter component to handle the number animation independently
const AnimatedCounter = ({ target, started }) => {
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!started) return;
		let start = null;
		const duration = 1800;
		const finalVal = parseInt(target, 10) || 0;

		const step = (timestamp) => {
			if (!start) start = timestamp;
			const progress = Math.min((timestamp - start) / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 3);
			setCount(Math.round(eased * finalVal));
			if (progress < 1) requestAnimationFrame(step);
		};
		requestAnimationFrame(step);
	}, [started, target]);

	return <>{count.toLocaleString("ar-EG")}</>;
};

export default function ServiceProfilePage() {
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();

	const title = searchParams.get("title") || "خدمة منزلية";
	const parent = searchParams.get("parent") || "";
	const desc = searchParams.get("desc") || "خدمة احترافية ومضمونة تلبي احتياجاتك";
	const img = searchParams.get("img") || "/images/placeholder.png";

	const profileData = getServiceProfileData(title);
	const subcategory = getSubcategoryByTitle(title);
	const subcategoryId = subcategory ? subcategory.id : title;
	const carouselImages = getCarouselImages(subcategoryId);
	const faqs = getFAQ(profileData.faqCategory);
	const beforeAfter = getBeforeAfterImages(subcategoryId);

	const [currentSlide, setCurrentSlide] = useState(0);
	const [activeSection, setActiveSection] = useState("section-overview");
	const [statsStarted, setStatsStarted] = useState(false);

	const [discountDropped, setDiscountDropped] = useState(false);
	const [showDiscountPopup, setShowDiscountPopup] = useState(false);
	const [showToast, setShowToast] = useState(false);
	const [copiedDiscount, setCopiedDiscount] = useState(false);

	const statsRef = useRef(null);

	// Carousel Navigation
	const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
	const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

	useEffect(() => {
		const timer = setInterval(nextSlide, 4000);
		return () => clearInterval(timer);
	}, [carouselImages.length]);

	// Scroll Reveal & ScrollSpy & Stats Observer
	useEffect(() => {
		const revealObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("visible");
						revealObserver.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
		);

		document.querySelectorAll(".sp-reveal").forEach((el) => revealObserver.observe(el));

		const spyObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setActiveSection(entry.target.id);
					}
				});
			},
			{ rootMargin: "-15% 0px -80% 0px", threshold: 0 },
		);

		document.querySelectorAll("section[id]").forEach((s) => spyObserver.observe(s));

		const statsObserver = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && !statsStarted) {
					setStatsStarted(true);
					document.querySelectorAll(".stat-item").forEach((item, index) => {
						setTimeout(() => {
							item.classList.add("animated");
						}, index * 150);
					});
				}
			},
			{ threshold: 0.4 },
		);

		if (statsRef.current) statsObserver.observe(statsRef.current);

		return () => {
			revealObserver.disconnect();
			spyObserver.disconnect();
			statsObserver.disconnect();
		};
	}, [statsStarted]);

	// Discount Widget Logic
	useEffect(() => {
		const dropTimer = setTimeout(() => {
			setDiscountDropped(true);
		}, 500);

		if (!sessionStorage.getItem("autoPopupShown")) {
			const timer = setTimeout(() => {
				setShowDiscountPopup(true);
				sessionStorage.setItem("autoPopupShown", "true");
				setTimeout(() => setShowDiscountPopup(false), 8000);
			}, 10000);
			return () => clearTimeout(timer);
		}
	}, []);

	const handleActivateDiscount = () => {
		setShowDiscountPopup(false);
		setShowToast(true);
		setTimeout(() => {
			navigate(`/booking?service=${encodeURIComponent(title)}&desc=${encodeURIComponent(desc)}&img=${encodeURIComponent(img)}&discount=NEW50`);
		}, 2000);
	};

	const getHeroClass = (t) => {
		if (t.includes("حشرات") || t.includes("مكافحة") || t.includes("رش")) return "from-[#0d3b26] to-[#1a6b41]";
		if (t.includes("نظافة") || t.includes("تنظيف") || t.includes("غسيل")) return "from-[#0d2b4a] to-[#1a5fa6]";
		if (t.includes("صيانة") || t.includes("تصليح") || t.includes("سباكة") || t.includes("كهرباء")) return "from-[#3a2000] to-[#b36200]";
		return "from-[#1a1a2e] to-[#16213e]";
	};

	const scrollToSection = (e, id) => {
		e.preventDefault();
		const target = document.getElementById(id);
		if (target) {
			window.scrollTo({
				top: target.offsetTop - 100,
				behavior: "smooth",
			});
		}
	};

	const tocItemClass = (sectionId) =>
		`flex w-full cursor-pointer items-center gap-[12px] whitespace-nowrap rounded-[10px] px-[6px] py-[9px] text-[14px] font-medium no-underline transition-colors ${activeSection === sectionId ? "bg-[#e4f2ec] text-brand" : "text-[#999] hover:bg-[#f0f7f4] hover:text-brand"}`;
	const tocIconClass = "h-[20px] w-[20px] min-w-[20px] shrink-0";
	const tocLabelClass = "text-[14px] opacity-0 transition-opacity duration-200 group-hover:opacity-100";

	return (
		<main className="relative bg-white text-[#1a1d1f]">
			<ProfileHeader
				title={title}
				parent={parent}
				desc={desc}
				img={img}
				carouselImages={carouselImages}
				currentSlide={currentSlide}
				nextSlide={nextSlide}
				prevSlide={prevSlide}
				setCurrentSlide={setCurrentSlide}
				getHeroClass={(t) => `bg-gradient-to-br ${getHeroClass(t)}`}
			/>

			<div className="w-full h-[38px] bg-[url('data:image/svg+xml,%3Csvg%20width=%2740%27%20height=%2740%27%20viewBox=%270%200%2040%2040%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cpath%20d=%27M0%2020%20L20%200%20L40%2020%20L40%2040%20L20%2020%20L0%2040%20Z%27%20fill=%27%2317694a%27%20opacity=%270.08%27/%3E%3C/svg%3E')] bg-repeat-x bg-[position:0_100%] bg-[size:40px_40px] animate-zigzag -mt-[1px] mb-[20px]"></div>

			<ServiceDetails profileData={profileData} beforeAfter={beforeAfter} faqs={faqs} />

			<Reviews ratingDistribution={ratingDistribution} />

			{/* Table of Contents (Floating Nav) */}
			<div className="hidden md:flex group fixed right-[2rem] top-1/2 z-[9999] w-[52px] -translate-y-1/2 flex-col items-start gap-[4px] overflow-hidden rounded-[16px] border border-[#e8e8e8] bg-white px-[10px] py-[14px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-[width,box-shadow] duration-300 hover:w-[175px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.13)]">
				<a href="#section-overview" onClick={(e) => scrollToSection(e, "section-overview")} className={tocItemClass("section-overview")} title="نظرة عامة">
					<svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<circle cx="12" cy="12" r="10"></circle>
						<line x1="12" y1="16" x2="12" y2="12"></line>
						<line x1="12" y1="8" x2="12.01" y2="8"></line>
					</svg>
					<span className={tocLabelClass}>نظرة عامة</span>
				</a>
				<a href="#section-includes" onClick={(e) => scrollToSection(e, "section-includes")} className={tocItemClass("section-includes")} title="ماذا تشمل">
					<svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
						<polyline points="14 2 14 8 20 8"></polyline>
						<line x1="16" y1="13" x2="8" y2="13"></line>
						<line x1="16" y1="17" x2="8" y2="17"></line>
						<polyline points="10 9 9 9 8 9"></polyline>
					</svg>
					<span className={tocLabelClass}>ماذا تشمل</span>
				</a>
				{profileData.showPestSection && (
					<a href="#section-types" onClick={(e) => scrollToSection(e, "section-types")} className={tocItemClass("section-types")} title="الأنواع المدعومة">
						<svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<circle cx="12" cy="12" r="10"></circle>
							<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
							<path d="M2 12h20"></path>
						</svg>
						<span className={tocLabelClass}>الأنواع</span>
					</a>
				)}
				<a href="#section-reviews" onClick={(e) => scrollToSection(e, "section-reviews")} className={tocItemClass("section-reviews")} title="التقييمات">
					<svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
					</svg>
					<span className={tocLabelClass}>التقييمات</span>
				</a>
				{beforeAfter.before && (
					<a href="#section-gallery" onClick={(e) => scrollToSection(e, "section-gallery")} className={tocItemClass("section-gallery")} title="معرض الصور">
						<svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
							<circle cx="8.5" cy="8.5" r="1.5"></circle>
							<polyline points="21 15 16 10 5 21"></polyline>
						</svg>
						<span className={tocLabelClass}>معرض الصور</span>
					</a>
				)}
				<a href="#section-faq" onClick={(e) => scrollToSection(e, "section-faq")} className={tocItemClass("section-faq")} title="الأسئلة الشائعة">
					<svg className={tocIconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<circle cx="12" cy="12" r="10"></circle>
						<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
						<line x1="12" y1="17" x2="12.01" y2="17"></line>
					</svg>
					<span className={tocLabelClass}>الأسئلة الشائعة</span>
				</a>
			</div>

			{/* Stats Counter Bar */}
			<div className="relative overflow-hidden bg-gradient-to-br from-[#0d3b26] to-[#17694a] py-[2.5rem] md:py-[4rem]" ref={statsRef}>
				<div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2760%27%20height=%2760%27%20viewBox=%270%200%2060%2060%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg%20fill=%27none%27%20fill-rule=%27evenodd%27%3E%3Cg%20fill=%27%23ffffff%27%20fill-opacity=%270.04%27%3E%3Cpath%20d=%27M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
				<div className="mx-auto w-full max-w-[1200px] px-[2rem]">
					<div className="relative grid grid-cols-2 md:grid-cols-4 gap-[2rem] divide-none md:divide-x md:divide-white/15 md:divide-x-reverse">
						<div className="stat-item text-center text-white">
							<span className="stat-number text-[2.8rem] md:text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white">
								<AnimatedCounter target={1245} started={statsStarted} />
							</span>
							<span className="stat-label mt-[0.8rem] block text-[1.2rem] md:text-[1.4rem] font-medium text-white/75">عميل سعيد</span>
						</div>
						<div className="stat-item text-center text-white">
							<span className="stat-number text-[2.8rem] md:text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white">
								<AnimatedCounter target={98} started={statsStarted} />
							</span>
							<span className="stat-suffix mr-[4px] inline-block text-[2rem] md:text-[3.2rem] font-bold text-[#a8e6c7]">%</span>
							<span className="stat-label mt-[0.8rem] block text-[1.2rem] md:text-[1.4rem] font-medium text-white/75">نسبة رضا العملاء</span>
						</div>
						<div className="stat-item text-center text-white">
							<span className="stat-number text-[2.8rem] md:text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white">
								<AnimatedCounter target={30} started={statsStarted} />
							</span>
							<span className="stat-label mt-[0.8rem] block text-[1.2rem] md:text-[1.4rem] font-medium text-white/75">يوم ضمان</span>
						</div>
						<div className="stat-item text-center text-white">
							<span className="stat-number text-[2.8rem] md:text-[4.4rem] font-extrabold leading-none tracking-[-1px] text-white">
								<AnimatedCounter target={2} started={statsStarted} />
							</span>
							<span className="stat-label mt-[0.8rem] block text-[1.2rem] md:text-[1.4rem] font-medium text-white/75">ساعة وصول أقصى</span>
						</div>
					</div>
				</div>
			</div>

			<div className="w-full h-[38px] bg-[url('data:image/svg+xml,%3Csvg%20width=%2740%27%20height=%2740%27%20viewBox=%270%200%2040%2040%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cpath%20d=%27M0%2020%20L20%200%20L40%2020%20L40%2040%20L20%2020%20L0%2040%20Z%27%20fill=%27%2317694a%27%20opacity=%270.08%27/%3E%3C/svg%3E')] bg-repeat-x bg-[position:0_100%] bg-[size:40px_40px] animate-zigzag -mt-[1px] mb-[20px]"></div>

			{/* Footer Benefits */}
			<div className="mx-auto mb-[3rem] flex w-full max-w-[1200px] flex-row justify-between border-b border-[#eee] px-[0.5rem] md:px-[2rem] py-[1.5rem] md:py-[3rem] gap-[0.5rem] md:gap-0">
				<div className="flex flex-1 flex-col md:flex-row items-center justify-start md:justify-start gap-[0.4rem] md:gap-[1rem] text-[0.75rem] sm:text-[0.9rem] md:text-[1.6rem] font-medium text-[#333] text-center md:text-right">
					<svg className="h-[1.8rem] w-[1.8rem] md:h-[2.4rem] md:w-[2.4rem] text-brand shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<circle cx="12" cy="12" r="10"></circle>
						<polyline points="12 6 12 12 16 14"></polyline>
					</svg>
					<span className="leading-tight">خدمة سريعة</span>
				</div>
				<div className="flex flex-1 flex-col md:flex-row items-center justify-start md:justify-center gap-[0.4rem] md:gap-[1rem] text-[0.75rem] sm:text-[0.9rem] md:text-[1.6rem] font-medium text-[#333] text-center md:text-right">
					<svg className="h-[1.8rem] w-[1.8rem] md:h-[2.4rem] md:w-[2.4rem] text-brand shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
						<polyline points="22 4 12 14.01 9 11.01"></polyline>
					</svg>
					<span className="leading-tight">ضمان رضا العميل</span>
				</div>
				<div className="flex flex-1 flex-col md:flex-row items-center justify-start md:justify-center gap-[0.4rem] md:gap-[1rem] text-[0.75rem] sm:text-[0.9rem] md:text-[1.6rem] font-medium text-[#333] text-center md:text-right">
					<svg className="h-[1.8rem] w-[1.8rem] md:h-[2.4rem] md:w-[2.4rem] text-brand shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
					</svg>
					<span className="leading-tight">أسعار تنافسية</span>
				</div>
				<div className="flex flex-1 flex-col md:flex-row items-center justify-start md:justify-end gap-[0.4rem] md:gap-[1rem] text-[0.75rem] sm:text-[0.9rem] md:text-[1.6rem] font-medium text-[#333] text-center md:text-right">
					<svg className="h-[1.8rem] w-[1.8rem] md:h-[2.4rem] md:w-[2.4rem] text-brand shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<circle cx="12" cy="12" r="10"></circle>
						<path d="M12 8v4l3 3"></path>
					</svg>
					<span className="leading-tight">دعم على مدار الساعة</span>
				</div>
			</div>

			{/* Sticky Booking Bar */}
			<div className="fixed bottom-[1rem] md:bottom-[2rem] left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] max-w-[1200px] bg-white shadow-[0_10px_50px_rgba(0,0,0,0.15)] z-[100] py-[1rem] md:py-[1rem] border border-[#eee] rounded-[20px] md:rounded-[20px]">
				<div className="flex items-center justify-between md:justify-center lg:justify-between flex-row gap-[1rem] md:gap-[6rem] lg:gap-0 text-right px-[1.2rem] md:px-[2.5rem]">
					<div className="hidden lg:flex items-center gap-[1.5rem]">
						<div className="w-[4.8rem] h-[4.8rem] bg-[#f5f6f6] rounded-full flex items-center justify-center text-brand">
							<svg className="w-[2.4rem] h-[2.4rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
								<path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
							</svg>
						</div>
						<div>
							<h4 className="font-suisse font-bold text-[1.6rem] text-[#222]">تحتاج استشارة؟</h4>
							<p className="text-[1.3rem] text-[#777]">تواصل مع فريق الدعم وسنساعدك</p>
						</div>
					</div>

					<div className="text-right flex-shrink-0">
						<span className="block text-[1.1rem] md:text-[1.4rem] text-[#555] leading-none mb-[0.2rem] md:mb-0">السعر يبدأ من</span>
						<div className="text-[1.6rem] md:text-[2.4rem] text-brand font-bold flex items-baseline justify-start gap-[0.3rem] md:gap-[0.5rem]">
							<strong className="text-[2.2rem] md:text-[3.2rem]">150</strong>
							<span className="text-[1.4rem] md:text-[1.8rem]">ج.م</span>
						</div>
						<small className="hidden md:block text-[1.2rem] text-[#888]">{profileData.priceNote || "يختلف السعر حسب حجم ونطاق الخدمة المطلوبة"}</small>
					</div>

					<div className="flex items-center gap-[0.5rem] md:gap-[1rem] flex-1 md:flex-none justify-end overflow-hidden">
						<button
							onClick={() => navigate(`/booking?service=${encodeURIComponent(title)}&desc=${encodeURIComponent(desc)}&img=${encodeURIComponent(img)}`)}
							className="flex-1 md:flex-none flex items-center justify-center gap-[0.5rem] md:gap-[1rem] px-[0.5rem] sm:px-[1.2rem] md:px-[3rem] h-[5.5rem] sm:h-[6rem] rounded-[1.2rem] text-[1.3rem] sm:text-[1.5rem] md:text-[1.7rem] font-bold cursor-pointer transition-colors bg-brand text-white border-none hover:bg-[#115744] overflow-hidden relative group shadow-md"
						>
							<span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-500 group-hover:translate-x-[150%] skew-x-[-25deg]" />
							<svg className="w-[1.6rem] h-[1.6rem] md:w-[2rem] md:h-[2rem] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
								<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
								<line x1="16" y1="2" x2="16" y2="6"></line>
								<line x1="8" y1="2" x2="8" y2="6"></line>
								<line x1="3" y1="10" x2="21" y2="10"></line>
							</svg>
							<span className="whitespace-nowrap">
								اطلب <span className="hidden sm:inline">الخدمة </span>الآن
							</span>
						</button>
						<button className="flex-initial md:flex-none flex items-center justify-center gap-[0.5rem] md:gap-[1rem] px-[0.8rem] sm:px-[1.2rem] md:px-[2.4rem] h-[5.5rem] sm:h-[6rem] rounded-[1.2rem] text-[1.3rem] sm:text-[1.4rem] md:text-[1.6rem] font-bold cursor-pointer transition-colors bg-transparent text-brand border-2 border-brand hover:bg-[#f0f7f5]">
							<svg className="w-[1.6rem] h-[1.6rem] md:w-[2rem] md:h-[2rem] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
								<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
							</svg>
							<span className="whitespace-nowrap">تواصل معنا</span>
						</button>
					</div>
				</div>
			</div>

			{/* Floating Discount Widget */}
			<div
				className={`sp-floating-discount ${discountDropped ? "animate-drop" : "opacity-0"} ${showDiscountPopup ? "show-popup" : ""}`}
			>
				<div className="discount-toggle" onClick={() => setShowDiscountPopup(true)}>
					<img src="/images/discound-present (1).png" alt="هدية خصم" />
					<span className="pulse-ring"></span>
				</div>
				<div
					className={`absolute bottom-[75px] md:bottom-[85px] left-0 bg-gradient-to-br from-white via-[#f4f6f9] to-[#e2e6ea] border border-[#d1d5db] rounded-[1.6rem] p-[2rem] w-[280px] md:w-[320px] shadow-[0_15px_35px_rgba(0,0,0,0.15)] transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-[1] ${showDiscountPopup ? "opacity-100 visible translate-x-0" : "opacity-0 invisible -translate-x-[30px]"}`}
				>
					<button className="absolute top-[10px] left-[10px] bg-transparent border-none text-[2.4rem] color-[#999] cursor-pointer leading-none p-0 transition-colors hover:text-[#333]" onClick={() => setShowDiscountPopup(false)}>
						&times;
					</button>
					<div className="inline-block bg-brand text-white text-[1.1rem] font-bold px-[0.8rem] py-[0.3rem] rounded-[2rem] mb-[1rem]">عرض خاص</div>
					<h3 className="font-suisse text-[1.5rem] md:text-[1.8rem] text-[#1f2937] mb-[0.5rem] font-bold">🎉 خصم 50% للعملاء الجدد!</h3>
					<p className="text-[1.2rem] md:text-[1.3rem] text-[#4b5563] mb-[1.5rem] leading-[1.4]">استخدم كود الخصم واستمتع بنصف السعر على أول طلب لك معنا.</p>
					<div className="flex items-center justify-between bg-white border-2 border-dashed border-[#9ca3af] rounded-[0.8rem] px-[0.8rem] py-[0.5rem] mb-[1.5rem]">
						<span className="text-[1.6rem] font-extrabold text-brand tracking-[1px] font-mono">NEW50</span>
						<button
							className="bg-[#4b5563] text-white border-none px-[0.8rem] py-[0.5rem] rounded-[0.4rem] text-[1.1rem] font-semibold cursor-pointer transition-colors hover:bg-[#374151]"
							onClick={() => {
								navigator.clipboard.writeText("NEW50");
								setCopiedDiscount(true);
								setTimeout(() => setCopiedDiscount(false), 2000);
							}}
						>
							{copiedDiscount ? "تم النسخ!" : "نسخ الكود"}
						</button>
					</div>
					<button
						className="block text-center bg-gradient-to-br from-brand to-[#0e402d] text-white text-[1.5rem] font-bold p-[1.2rem] rounded-[3rem] no-underline border border-white/10 shadow-[0_4px_15px_rgba(23,105,74,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 relative overflow-hidden cursor-pointer hover:-translate-y-[3px] hover:shadow-[0_8px_25px_rgba(23,105,74,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] w-full group"
						onClick={handleActivateDiscount}
					>
						<span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-500 group-hover:translate-x-[150%] skew-x-[-25deg]" />
						تفعيل الخصم
					</button>
				</div>
			</div>

			{/* Toast Notification */}
			<div
				className={`fixed left-1/2 -translate-x-1/2 bg-[#17694a] text-white px-[3rem] py-[1.5rem] rounded-[3rem] text-[1.6rem] font-bold shadow-[0_10px_30px_rgba(23,105,74,0.4)] z-[9999] flex items-center gap-[1rem] transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${showToast ? "top-[40px]" : "-top-[100px]"}`}
			>
				<svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
					<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
					<polyline points="22 4 12 14.01 9 11.01"></polyline>
				</svg>
				<span>تم تفعيل خصم 50% بنجاح! جاري تحويلك للحجز...</span>
			</div>
		</main>
	);
}
