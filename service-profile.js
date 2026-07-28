document.addEventListener("DOMContentLoaded", () => {
	// ── 0. FLOATING DISCOUNT WIDGET (Event Delegation) ───────────────────────────
	document.addEventListener("click", (e) => {
		const floatingDiscount = document.getElementById("floating-discount");
		if (!floatingDiscount) return;

		// Toggle Popup
		if (e.target.closest("#discount-toggle")) {
			floatingDiscount.classList.toggle("show-popup");
		}

		// Close Popup
		if (e.target.closest("#close-discount")) {
			floatingDiscount.classList.remove("show-popup");
		}

		// Activate Discount Button
		if (e.target.closest("#btn-activate-discount")) {
			e.preventDefault();

			// Create toast if it doesn't exist
			let toast = document.getElementById("discount-toast");
			if (!toast) {
				toast = document.createElement("div");
				toast.id = "discount-toast";
				toast.className = "sp-toast";
				toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> <span>تم تفعيل خصم 50% بنجاح! جاري تحويلك للحجز...</span>`;
				document.body.appendChild(toast);
			}

			// Show toast
			setTimeout(() => toast.classList.add("show"), 10);

			// Redirect to stepper after 2 seconds
			setTimeout(() => {
				const urlParams = new URLSearchParams(window.location.search);
				urlParams.set("discount", "NEW50");
				window.location.href = "booking.html?" + urlParams.toString();
			}, 2000);
		}
	});

	// Auto-popup logic: show after 10s, hide after 4s, only once per session
	if (!sessionStorage.getItem("autoPopupShown")) {
		setTimeout(() => {
			const floatingDiscount = document.getElementById("floating-discount");
			if (floatingDiscount && !floatingDiscount.classList.contains("show-popup")) {
				floatingDiscount.classList.add("show-popup");
				sessionStorage.setItem("autoPopupShown", "true");

				// Close after 4 seconds
				setTimeout(() => {
					floatingDiscount.classList.remove("show-popup");
				}, 8000);
			}
		}, 10000);
	}
	// ── 1. SCROLL REVEAL ──────────────────────────────────────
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

	// Auto-tag all main section wrappers and their children
	document.querySelectorAll(".sp-container > section").forEach((section, i) => {
		section.classList.add("sp-reveal");
	});
	document.querySelectorAll(".feature-item, .includes-list li, .type-card, .faq-item, .review-sample").forEach((el, i) => {
		el.classList.add("sp-reveal", `sp-reveal-delay-${Math.min((i % 5) + 1, 5)}`);
	});
	document.querySelectorAll(".sp-reveal").forEach((el) => revealObserver.observe(el));

	// ── 2. HERO GRADIENT PER CATEGORY ────────────────────────
	const carousel = document.querySelector(".sp-hero-carousel");

	// ── 3. COUNTER ANIMATION ──────────────────────────────────
	const statsBar = document.getElementById("sp-stats-bar");
	let countersStarted = false;
	const animateCounter = (el) => {
		const target = parseInt(el.dataset.target, 10);
		const duration = 1800;
		const start = performance.now();
		const step = (now) => {
			const progress = Math.min((now - start) / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
			el.textContent = Math.round(eased * target).toLocaleString("ar-EG");
			if (progress < 1) requestAnimationFrame(step);
		};
		requestAnimationFrame(step);
	};

	if (statsBar) {
		const statsObserver = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && !countersStarted) {
					countersStarted = true;
					// Staggered pop-in for stat items
					document.querySelectorAll(".stat-item").forEach((item, i) => {
						setTimeout(() => {
							item.classList.add("animated");
							const numEl = item.querySelector(".stat-number");
							if (numEl) animateCounter(numEl);
						}, i * 150);
					});
				}
			},
			{ threshold: 0.4 },
		);
		statsObserver.observe(statsBar);
	}

	// --- Carousel Logic ---
	const track = document.getElementById("carousel-track");
	if (track) {
		const slides = Array.from(track.children);
		const rightButton = document.getElementById("carousel-btn-next"); // Right arrow in UI
		const leftButton = document.getElementById("carousel-btn-prev");  // Left arrow in UI
		const dotsNav = document.getElementById("carousel-nav");
		const dots = Array.from(dotsNav.children);

		// Get slide width based on first slide
		const slideWidth = slides[0].getBoundingClientRect().width;

		// Arrange the slides next to one another (RTL: next slide is to the left)
		const setSlidePosition = (slide, index) => {
			slide.style.left = -(slideWidth * index) + "px";
		};
		slides.forEach(setSlidePosition);

		const moveToSlide = (track, currentSlide, targetSlide) => {
			// Translate positively to move track right, revealing slides on the left
			track.style.transform = "translateX(" + Math.abs(parseFloat(targetSlide.style.left)) + "px)";
			currentSlide.classList.remove("current-slide");
			targetSlide.classList.add("current-slide");
		};

		const updateDots = (currentDot, targetDot) => {
			currentDot.classList.remove("current-indicator");
			targetDot.classList.add("current-indicator");
		};

		const moveToNext = () => {
			const currentSlide = track.querySelector(".current-slide");
			let nextSlide = currentSlide.nextElementSibling;
			const currentDot = dotsNav.querySelector(".current-indicator");
			let nextDot = currentDot.nextElementSibling;
			
			if (!nextSlide) {
				nextSlide = slides[0];
				nextDot = dots[0];
			}
			moveToSlide(track, currentSlide, nextSlide);
			updateDots(currentDot, nextDot);
		};

		const moveToPrev = () => {
			const currentSlide = track.querySelector(".current-slide");
			let prevSlide = currentSlide.previousElementSibling;
			const currentDot = dotsNav.querySelector(".current-indicator");
			let prevDot = currentDot.previousElementSibling;
			
			if (!prevSlide) {
				prevSlide = slides[slides.length - 1];
				prevDot = dots[dots.length - 1];
			}
			moveToSlide(track, currentSlide, prevSlide);
			updateDots(currentDot, prevDot);
		};

		// Click Left Arrow (Next in RTL)
		if (leftButton) {
			leftButton.addEventListener("click", moveToNext);
		}

		// Click Right Arrow (Prev in RTL)
		if (rightButton) {
			rightButton.addEventListener("click", moveToPrev);
		}

		// Click Indicators
		dotsNav.addEventListener("click", (e) => {
			const targetDot = e.target.closest("button");
			if (!targetDot) return;

			const currentSlide = track.querySelector(".current-slide");
			const currentDot = dotsNav.querySelector(".current-indicator");
			const targetIndex = dots.findIndex((dot) => dot === targetDot);
			const targetSlide = slides[targetIndex];

			moveToSlide(track, currentSlide, targetSlide);
			updateDots(currentDot, targetDot);
		});

		// Auto Scrolling
		let carouselInterval = setInterval(moveToPrev, 4000);

		// Pause auto-scroll on hover
		track.parentElement.addEventListener('mouseenter', () => {
			clearInterval(carouselInterval);
		});
		track.parentElement.addEventListener('mouseleave', () => {
			carouselInterval = setInterval(moveToPrev, 4000);
		});
	}

	// --- Dynamic URL Parameters ---
	// Example: service-profile.html?title=تطهير+الحشرات&parent=النظافة+والتعقيم
	const urlParams = new URLSearchParams(window.location.search);
	const titleParam = urlParams.get("title");
	const parentParam = urlParams.get("parent");
	const descParam = urlParams.get("desc");
	const imgParam = urlParams.get("img");

	if (titleParam) {
		document.getElementById("summary-title").textContent = titleParam;
		document.getElementById("bc-current-cat").textContent = titleParam;
		document.title = titleParam + " - أي خدمة";

		// ── 2. Apply hero gradient based on service category
		if (carousel) {
			if (titleParam.includes("حشرات") || titleParam.includes("مكافحة") || titleParam.includes("رش")) {
				carousel.classList.add("sp-hero-pest");
			} else if (titleParam.includes("نظافة") || titleParam.includes("تنظيف") || titleParam.includes("غسيل")) {
				carousel.classList.add("sp-hero-clean");
			} else if (titleParam.includes("صيانة") || titleParam.includes("تصليح") || titleParam.includes("سباكة") || titleParam.includes("كهرباء")) {
				carousel.classList.add("sp-hero-maint");
			} else {
				carousel.classList.add("sp-hero-default");
			}
		}
	}
	if (parentParam) {
		const parentEl = document.getElementById("bc-parent-cat");
		if (parentEl) {
			parentEl.textContent = parentParam;
			parentEl.href = "services.html?category=" + encodeURIComponent(parentParam);
		}
	}
	if (descParam) {
		document.getElementById("summary-desc").textContent = descParam;
	}

	if (imgParam) {
		const iconEl = document.getElementById("summary-main-icon");
		if (iconEl) {
			iconEl.src = imgParam;
		}
	}

	// Dynamically configure carousel banners and before/after images based on service title
	if (titleParam) {
		const cleanTitle = titleParam.trim();
		
		// 1. Carousel Banners
		let carouselImages = [];
		if (cleanTitle.includes("مكاتب") || cleanTitle.toLowerCase().includes("office")) {
			carouselImages = [
				"images/تنظيف مكاتب-1.jpg",
				"images/تنظيف مكاتب-2.jpg",
				"images/تنظيف مكاتب-3.jpg"
			];
		} else if (cleanTitle.includes("كنب") || cleanTitle.includes("مفروشات") || cleanTitle.toLowerCase().includes("sofa")) {
			carouselImages = [
				"images/تنظيف كنب و مفروشات-1.jpg",
				"images/تنظيف كنب و مفروشات-2.jpg",
				"images/تنظيف كنب و مفروشات-3.jpg"
			];
		} else if (cleanTitle.includes("منازل") || cleanTitle.toLowerCase().includes("home") || cleanTitle.toLowerCase().includes("house")) {
			carouselImages = [
				"images/تنظيف منازل-1.jpg",
				"images/تنظيف منازل-2.jpg",
				"images/تنظيف منازل-3.jpg"
			];
		} else if (cleanTitle.includes("شقق") || cleanTitle.toLowerCase().includes("apartment")) {
			carouselImages = [
				"images/تنظيف شقق.jpg",
				"images/تنظيف شقق (2).jpg",
				"images/تنظيف شقق (3).jpg"
			];
		} else if (cleanTitle.includes("عمارات") || cleanTitle.includes("عمارة") || cleanTitle.toLowerCase().includes("building")) {
			carouselImages = [
				"images/تنظيف عمارات (1).png",
				"images/تنظيف عمارات (2).png",
				"images/تنظيف عمارات (3).png"
			];
		} else if (cleanTitle.includes("مطبخ") || cleanTitle.includes("مطابخ") || cleanTitle.toLowerCase().includes("kitchen")) {
			carouselImages = [
				"images/تنظيف مطابخ.jpg",
				"images/تنظيف مطابخ (2).jpg",
				"images/تنظيف مطابخ.png"
			];
		} else if (cleanTitle.includes("حشرات") || cleanTitle.includes("مكافحة") || cleanTitle.includes("تطهير")) {
			carouselImages = [
				"images/تطهير من الحشرات (1).jpg",
				"images/تطهير من الحشرات (2).jpg",
				"images/تطهير من الحشرات (3).jpg"
			];
		} else if (cleanTitle.includes("سباحة") || cleanTitle.toLowerCase().includes("pool")) {
			carouselImages = [
				"images/pool cleaing.jpg",
				"images/pool-cleaning (1).jpg",
				"images/pool-cleaning (2).jpg"
			];
		}

		if (carouselImages.length === 0) {
			carouselImages = [
				"https://placehold.co/1200x500/eaeaea/888?text=Service+Image+1",
				"https://placehold.co/1200x500/eaeaea/888?text=Service+Image+2",
				"https://placehold.co/1200x500/eaeaea/888?text=Service+Image+3"
			];
		}

		const slides = document.querySelectorAll("#carousel-track .carousel-image");
		slides.forEach((img, idx) => {
			if (carouselImages[idx]) {
				img.src = carouselImages[idx];
				img.alt = cleanTitle;
			}
		});

		// 2. Before & After Images
		let beforeAfterData = null;
		if (cleanTitle.includes("مطبخ") || cleanTitle.includes("مطابخ") || cleanTitle.toLowerCase().includes("kitchen")) {
			beforeAfterData = {
				before: "images/مطبخ متسخ بعد.jpg",
				after: "images/مطبخ متسخ قبل.png"
			};
		}

		if (!beforeAfterData) {
			beforeAfterData = {
				before: "https://placehold.co/1000x400/3d3d3d/fff?text=Before+(bugs)",
				after: "https://placehold.co/1000x400/806450/fff?text=After+(clean)"
			};
		}

		if (beforeAfterData) {
			const comparisonSlider = document.querySelector("img-comparison-slider");
			if (comparisonSlider) {
				const firstImg = comparisonSlider.querySelector('img[slot="first"]');
				const secondImg = comparisonSlider.querySelector('img[slot="second"]');
				if (firstImg) firstImg.src = beforeAfterData.before;
				if (secondImg) secondImg.src = beforeAfterData.after;
			}
		}

		// Adjust the comparison slider width dynamically based on the loaded image dimensions
		const comparisonSlider = document.querySelector("img-comparison-slider");
		if (comparisonSlider) {
			const firstImg = comparisonSlider.querySelector('img[slot="first"]');
			if (firstImg) {
				const adjustDimensions = () => {
					const naturalWidth = firstImg.naturalWidth;
					const naturalHeight = firstImg.naturalHeight;
					if (naturalWidth && naturalHeight) {
						const aspectRatio = naturalWidth / naturalHeight;
						const sliderContainer = comparisonSlider.closest(".ba-slider-container");
						if (sliderContainer) {
							sliderContainer.style.aspectRatio = `${naturalWidth} / ${naturalHeight}`;
							const targetHeight = 450; // Match carousel/banner height
							const dynamicMaxWidth = targetHeight * aspectRatio;
							sliderContainer.style.maxWidth = `${dynamicMaxWidth}px`;
						}
					}
				};

				if (firstImg.complete) {
					adjustDimensions();
				} else {
					firstImg.addEventListener("load", adjustDimensions);
				}
			}
		}
	}

	// Update price note and features dynamically based on service
	if (titleParam) {
		const priceNoteEl = document.getElementById("price-note");
		const f1 = document.getElementById("feature-1");
		const f2 = document.getElementById("feature-2");
		const f3 = document.getElementById("feature-3");
		const f4 = document.getElementById("feature-4");

		const inc1 = document.getElementById("include-1");
		const inc2 = document.getElementById("include-2");
		const inc3 = document.getElementById("include-3");
		const inc4 = document.getElementById("include-4");
		const inc5 = document.getElementById("include-5");

		if (titleParam.includes("حشرات") || titleParam.includes("مكافحة")) {
			if (priceNoteEl) priceNoteEl.textContent = "يختلف السعر حسب حجم المكان ونوع الحشرات";
			if (f1) f1.textContent = "إبادة تامة وفورية";
			if (f2) f2.textContent = "ضمان رضا العميل 100%";
			if (f3) f3.textContent = "فنيون مكافحة معتمدون";
			if (f4) f4.textContent = "مبيدات آمنة ومرخصة";

			if (inc1) inc1.textContent = "فحص شامل للمكان لتحديد بؤر الإصابة وأنواع الحشرات";
			if (inc2) inc2.textContent = "استخدام مبيدات ألمانية آمنة ومرخصة من وزارة الصحة";
			if (inc3) inc3.textContent = "معالجة الشقوق والفتحات لمنع عودة الحشرات";
			if (inc4) inc4.textContent = "رش وقائي للمحيط الخارجي للمكان لضمان الحماية";
			if (inc5) inc5.textContent = "متابعة مجانية خلال فترة الضمان المحددة";
		} else if (titleParam.includes("نظافة") || titleParam.includes("تنظيف") || titleParam.includes("غسيل")) {
			if (priceNoteEl) priceNoteEl.textContent = "يختلف السعر حسب مساحة المكان ودرجة الاتساخ";
			if (f1) f1.textContent = "نظافة عميقة وشاملة";
			if (f2) f2.textContent = "ضمان رضا العميل 100%";
			if (f3) f3.textContent = "فريق عمل مدرب وموثوق";
			if (f4) f4.textContent = "استخدام أحدث المعدات";

			if (inc1) inc1.textContent = "تنظيف شامل للغرف والممرات باستخدام معدات متطورة";
			if (inc2) inc2.textContent = "غسيل وتلميع الأرضيات بمواد مخصصة تحافظ على جودتها";
			if (inc3) inc3.textContent = "تعقيم وتطهير الحمامات والمطابخ لضمان بيئة صحية";
			if (inc4) inc4.textContent = "إزالة البقع من الأثاث والمفروشات بعناية فائقة";
			if (inc5) inc5.textContent = "تعطير المكان بروائح منعشة ومريحة تدوم طويلاً";
		} else if (titleParam.includes("صيانة") || titleParam.includes("تصليح") || titleParam.includes("سباكة") || titleParam.includes("كهرباء")) {
			if (priceNoteEl) priceNoteEl.textContent = "يختلف السعر حسب نوع العطل وقطع الغيار المطلوبة";
			if (f1) f1.textContent = "إصلاح سريع وفعال";
			if (f2) f2.textContent = "ضمان على الصيانة";
			if (f3) f3.textContent = "فنيون ذوو خبرة وكفاءة";
			if (f4) f4.textContent = "توفير قطع غيار أصلية";

			if (inc1) inc1.textContent = "فحص مبدئي لتحديد المشكلة أو العطل بدقة عالية";
			if (inc2) inc2.textContent = "توفير الأدوات والمعدات اللازمة لإتمام الصيانة بكفاءة";
			if (inc3) inc3.textContent = "استبدال القطع التالفة بقطع غيار أصلية ومضمونة";
			if (inc4) inc4.textContent = "اختبار عمل الجهاز أو النظام بعد الانتهاء من الصيانة";
			if (inc5) inc5.textContent = "تقديم نصائح إرشادية للعميل لتجنب تكرار العطل";
		} else {
			if (priceNoteEl) priceNoteEl.textContent = "يختلف السعر حسب حجم ونطاق الخدمة المطلوبة";
			if (f1) f1.textContent = "خدمة احترافية ومضمونة";
			if (f2) f2.textContent = "التزام بالمواعيد";
			if (f3) f3.textContent = "طاقم عمل متخصص";
			if (f4) f4.textContent = "أسعار تنافسية";

			if (inc1) inc1.textContent = "خدمة احترافية ومضمونة تلبي احتياجاتك";
			if (inc2) inc2.textContent = "استخدام أفضل المواد والأدوات لضمان الجودة";
			if (inc3) inc3.textContent = "فريق عمل مدرب ومجهز للتعامل مع كافة الظروف";
			if (inc4) inc4.textContent = "إنجاز العمل في الوقت المحدد بكل دقة وكفاءة";
			if (inc5) inc5.textContent = "متابعة وضمان على العمل لضمان رضاك التام";
		}
	}

	// Hide 'Pest Types' section if the service is not related to insects
	if (titleParam && !titleParam.includes("حشرات") && !titleParam.includes("مكافحة")) {
		const pestSection = document.querySelector(".sp-pest-types");
		if (pestSection && pestSection.parentElement) {
			pestSection.parentElement.style.display = "none";
		}
	}

	// --- Sticky Bottom Bar CTA ---
	const bookNowBtn = document.getElementById("btn-book-now");
	if (bookNowBtn) {
		bookNowBtn.addEventListener("click", () => {
			// Forward the title to the booking wizard so it knows what service is booked
			const params = new URLSearchParams();
			if (titleParam) params.set("service", titleParam);
			if (descParam) params.set("desc", descParam);
			if (imgParam) params.set("img", imgParam);
			window.location.href = "booking.html?" + params.toString();
		});
	}

	// --- FAQ Accordion (Dynamic per service) ---
	const faqList = document.getElementById("faq-list");
	if (faqList) {
		// Category-specific FAQ data
		const faqData = {
			pest: [
				{ q: "هل يجب أن أغادر المنزل أثناء الرش؟", a: "نعم، ننصح بإخلاء المكان لمدة ساعتين على الأقل بعد انتهاء الرش، خاصةً إذا كان في المنزل أطفال أو حيوانات أليفة. سيُعلمك الفني بالوقت المناسب للعودة." },
				{ q: "هل المبيدات آمنة على أفراد الأسرة؟", a: "جميع المبيدات التي نستخدمها مرخصة من وزارة الصحة المصرية وذات تأثير ضئيل جداً على الإنسان بعد انتهاء فترة التهوية الموصى بها (ساعتان). تبخّر المادة الفعالة يتم بسرعة دون أثر ضار." },
				{ q: "كم مرة أحتاج الخدمة في السنة؟", a: "يُنصح بجلسة وقائية كل 3 إلى 6 أشهر للحفاظ على المنزل خالياً من الحشرات تماماً، خاصةً في فصل الصيف. بعض الأماكن تحتاج تكراراً أقل بحسب درجة الإصابة الأولية." },
				{ q: "هل الخدمة مضمونة في حالة عودة الحشرات؟", a: "نعم، نوفر ضمان 30 يوماً. إذا عادت الحشرات خلال هذه الفترة، نُعيد الخدمة مجاناً دون أي رسوم إضافية. فقط أخبرنا وسيصل الفني في أقرب وقت." },
				{ q: "هل أحتاج إلى تغطية الأطعمة والأواني قبل الرش؟", a: "نعم، ننصح بتغطية الأطعمة المكشوفة والأواني وإبعادها عن مناطق الرش. الفني سيوجهك بالإرشادات الكاملة قبل بدء العمل للحفاظ على سلامة كل شيء." },
			],
			cleaning: [
				{ q: "هل تحضرون معدات ومواد التنظيف أم أحتاج توفيرها؟", a: "نحضر معنا جميع المعدات والمواد اللازمة للتنظيف. لا تحتاج إلى توفير أي شيء، فريقنا مجهز بالكامل بأحدث الأدوات ومواد التنظيف المتخصصة." },
				{ q: "كم عدد أفراد الفريق الذي سيأتي للتنظيف؟", a: "يعتمد ذلك على مساحة المكان. للشقق العادية يأتي فريق من 2 إلى 3 أفراد، وللمساحات الكبيرة أو التنظيف العميق نرسل فريقاً أكبر لإنجاز العمل في وقت أقل." },
				{ q: "كم تستغرق عملية التنظيف لشقة متوسطة الحجم؟", a: "في المتوسط تستغرق شقة 100م² ما بين ساعتين إلى ثلاث ساعات للتنظيف العادي، وقد تصل إلى 5 ساعات للتنظيف العميق (Deep Cleaning). ستحصل على تقدير دقيق عند الحجز." },
				{ q: "هل يمكنني الحضور أثناء عملية التنظيف؟", a: "بالتأكيد، يمكنك التواجد في المنزل أثناء التنظيف إذا رغبت. فريقنا محترف ومُدرَّب على الخصوصية والتعامل الاحترافي الكامل مع العملاء." },
				{ q: "هل تنظفون المطابخ والحمامات بشكل عميق أيضاً؟", a: "نعم، التنظيف يشمل الحمامات والمطابخ بشكل كامل وعميق، بما في ذلك تعقيم وتطهير الأسطح، إزالة الترسبات والجير، وتلميع الأرضيات والسيراميك." },
			],
			maintenance: [
				{ q: "هل يمكنني معرفة تكلفة الإصلاح قبل البدء؟", a: "نعم، يقوم الفني بفحص العطل أولاً ثم يُقدّم لك تقديراً واضحاً للتكلفة قبل بدء العمل. لن يُنفَّذ أي شيء دون موافقتك المسبقة على السعر." },
				{ q: "هل قطع الغيار المستخدمة أصلية؟", a: "نستخدم دائماً قطع غيار أصلية من الموزعين المعتمدين. في حالات نادرة جداً قد نستخدم بدائل معتمدة وعالية الجودة مع إعلامك مسبقاً والحصول على موافقتك." },
				{ q: "ما هي مدة الضمان على أعمال الصيانة؟", a: "نوفر ضمان 30 يوماً على جميع أعمال الصيانة التي نُنفذها. إذا عاد نفس العطل خلال هذه الفترة، سنُصلحه مجاناً تاماً بدون أي رسوم إضافية." },
				{ q: "كم يستغرق الفني في الوصول بعد الحجز؟", a: "في حالات الأعطال العاجلة، يمكننا إرسال فني خلال ساعتين في نطاق القاهرة الكبرى. في الحالات العادية، يُحدَّد موعد في نفس اليوم أو اليوم التالي حسب التوافر." },
				{ q: "هل يمكن إجراء الصيانة الدورية الوقائية قبل حدوث الأعطال؟", a: "بالطبع! نوفر خدمة الصيانة الوقائية الدورية للأجهزة والأنظمة (تكييفات، سباكة، كهرباء). هذه الخدمة توفر عليك تكاليف أعطال كبيرة مستقبلاً." },
			],
			default: [
				{ q: "كيف يمكنني حجز الخدمة؟", a: 'يمكنك الحجز مباشرةً من الموقع بالضغط على "احجز الآن" أو عبر التواصل معنا على واتساب. ستختار الموعد المناسب لك وسيصل الفريق في الوقت المحدد.' },
				{ q: "هل هناك رسوم فحص أو زيارة قبل تنفيذ الخدمة؟", a: "لا، زيارة المعاينة مجانية تماماً. يزور الفني المكان، يُقيّم المتطلبات، ويُقدم لك تسعيراً واضحاً قبل أي التزام." },
				{ q: "ما طرق الدفع المتاحة؟", a: "نقبل الدفع نقداً عند الانتهاء من الخدمة، كما ندعم التحويل البنكي وبطاقات الدفع الإلكتروني. اختر الطريقة الأنسب لك." },
				{ q: "ما هو نطاق تغطية الخدمة؟", a: "نغطي حالياً القاهرة الكبرى والجيزة والإسكندرية. نعمل على التوسع المستمر لتغطية المزيد من المناطق قريباً." },
				{ q: "كيف أتأكد من مستوى الفنيين؟", a: "جميع فنيينا اجتازوا اختبارات كفاءة عملية وتم التحقق من هويتهم. يمكنك أيضاً الاطلاع على تقييمات العملاء السابقين لكل فني قبل الحجز." },
			],
		};

		// Determine which FAQ set to use
		let faqs = faqData.default;
		if (titleParam) {
			if (titleParam.includes("حشرات") || titleParam.includes("مكافحة") || titleParam.includes("رش")) {
				faqs = faqData.pest;
			} else if (titleParam.includes("نظافة") || titleParam.includes("تنظيف") || titleParam.includes("غسيل")) {
				faqs = faqData.cleaning;
			} else if (titleParam.includes("صيانة") || titleParam.includes("تصليح") || titleParam.includes("سباكة") || titleParam.includes("كهرباء")) {
				faqs = faqData.maintenance;
			}
		}

		// Render FAQ items
		faqList.innerHTML = faqs
			.map(
				(faq) => `
			<div class="faq-item">
				<button type="button" class="faq-question">
					<span>${faq.q}</span>
					<svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
				</button>
				<div class="faq-answer"><p>${faq.a}</p></div>
			</div>
		`,
			)
			.join("");

		// Accordion toggle (Direct Binding for maximum reliability)
		const questions = faqList.querySelectorAll(".faq-question");
		questions.forEach((btn) => {
			btn.onclick = function (e) {
				e.preventDefault();
				const item = this.closest(".faq-item");
				if (!item) return;

				const isOpen = item.classList.contains("open");

				// Close all others
				faqList.querySelectorAll(".faq-item").forEach((el) => {
					if (el !== item) el.classList.remove("open");
				});

				// Toggle current
				item.classList.toggle("open");
			};
		});
	}

	// --- Table of Contents (ScrollSpy) ---
	const toc = document.getElementById("sp-toc");
	if (toc) {
		if (titleParam && !titleParam.includes("حشرات") && !titleParam.includes("مكافحة")) {
			const tocTypes = document.querySelector(".toc-types");
			if (tocTypes) tocTypes.style.display = "none";
		}

		const sections = Array.from(document.querySelectorAll("section[id]"));
		const navItems = document.querySelectorAll(".sp-toc-item");

		const setActive = (id) => {
			navItems.forEach((item) => {
				item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
			});
		};

		// IntersectionObserver: fires when section crosses the 20% mark from the top
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setActive(entry.target.id);
					}
				});
			},
			{
				rootMargin: "-15% 0px -80% 0px", // triggers when section enters top 20% viewport band
				threshold: 0,
			},
		);

		sections.forEach((section) => observer.observe(section));

		// Set first section active on load
		if (sections.length > 0) {
			setActive(sections[0].id);
		}

		// Click: smooth scroll with 75px offset (navbar height 80px minus 5px breathing room)
		navItems.forEach((item) => {
			item.addEventListener("click", function (e) {
				e.preventDefault();
				const targetSection = document.querySelector(this.getAttribute("href"));
				if (targetSection) {
					window.scrollTo({
						top: targetSection.offsetTop - 100,
						behavior: "smooth",
					});
				}
			});
		});
	}
});
