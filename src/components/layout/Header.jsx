import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { navLinks } from "@data/navigation";
import { useAuth } from "@app/providers/AuthProvider";

export default function Header() {
	const location = useLocation();
	const { isLoggedIn, logout } = useAuth();
	const [mobileOpen, setMobileOpen] = useState(false);
	const [profileOpen, setProfileOpen] = useState(false);
	const [darkMode, setDarkMode] = useState(false);
	const [isFloating, setIsFloating] = useState(false);
	const profileRef = useRef(null);
	const mobileMenuRef = useRef(null);
	const mobileBtnRef = useRef(null);

	// Close mobile menu on outside click
	useEffect(() => {
		function handleMobileClickOutside(e) {
			if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target) && mobileBtnRef.current && !mobileBtnRef.current.contains(e.target)) {
				setMobileOpen(false);
			}
		}
		document.addEventListener("mousedown", handleMobileClickOutside);
		return () => document.removeEventListener("mousedown", handleMobileClickOutside);
	}, []);

	// Floating nav on scroll
	useEffect(() => {
		const handleScroll = () => {
			setIsFloating(window.scrollY > 150);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// Keyboard: close dropdowns on Escape
	useEffect(() => {
		function handleKey(e) {
			if (e.key === "Escape") {
				setMobileOpen(false);
				setProfileOpen(false);
			}
		}
		document.addEventListener("keydown", handleKey);
		return () => document.removeEventListener("keydown", handleKey);
	}, []);

	// Close profile dropdown on outside click
	useEffect(() => {
		function handleClickOutside(e) {
			if (profileRef.current && !profileRef.current.contains(e.target)) {
				setProfileOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const isHome = location.pathname === "/" || location.pathname === "/index.html";

	const headerContent = (
		<header className="min-h-[8.4rem] relative z-[99]">
			<nav
				className={`
          flex items-center justify-between 
          px-[1.6rem] md:px-[2.4rem] lg:px-[4.8rem]
          py-[1.2rem] md:py-[1.6rem]
          h-auto md:h-[6.4rem] w-[calc(100%-3.2rem)] lg:w-[calc(100%-4.8rem)]
          max-w-[2000px] mx-auto rounded-[2rem] mt-0 md:mt-[2rem]
          ${isFloating ? "floating fixed top-[2rem] inset-x-0 bg-[#e0e0e0] shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-[#eef0f2] z-[9999] !mt-0 animate-[floatDown_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]" : "bg-transparent"}
        `}
			>
				<div className="nav-wrapper flex items-center justify-start gap-[1.6rem]  w-auto">
					<Link to="/">
						<img src="/images/logo.png" alt="أي خدمة" className={`transition-all duration-300 ${isFloating ? "w-[100px] md:w-[120px]" : "w-[120px] md:w-[150px]"}`} />
					</Link>

					{/* Desktop Nav Links */}
					<ul className={`hidden md:flex list-none m-0 p-0 ${isFloating ? "gap-[1.5rem]" : "gap-[30px]"}`}>
						{navLinks.map((link) => (
							<li key={link.href + link.label}>
								<Link
									to={link.href}
									className={`
                    no-underline font-medium transition-colors duration-300
                    text-[1.6rem] whitespace-nowrap
                    ${location.pathname === link.href ? "text-brand pb-[6px] border-b-2 border-brand font-semibold" : "text-[rgb(66,66,66)] hover:text-brand hover:underline"}
                  `}
								>
									{link.label}
								</Link>
							</li>
						))}
					</ul>
				</div>

				<div className="flex items-center gap-[1.2rem]">
					{/* Mobile Menu Button */}
					<button
						id="mobile-menu-btn"
						ref={mobileBtnRef}
						className="flex cursor-pointer items-center justify-center border-none bg-transparent p-[0.8rem] text-[#1e293b] md:hidden"
						onClick={() => setMobileOpen(!mobileOpen)}
						aria-label="القائمة"
						aria-expanded={mobileOpen}
						aria-controls="mobile-menu"
					>
						<svg className="h-[2.8rem] w-[2.8rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<line x1="3" y1="12" x2="21" y2="12" />
							<line x1="3" y1="6" x2="21" y2="6" />
							<line x1="3" y1="18" x2="21" y2="18" />
						</svg>
					</button>

					{/* Auth Controls */}
					<div className="relative hidden items-center md:flex" ref={profileRef}>
						{!isLoggedIn ? (
							<Link
								to="/login"
								className="inline-flex items-center justify-center bg-brand text-white no-underline font-semibold text-[1.4rem] px-[2rem] py-[0.8rem] rounded-[2rem] border-none cursor-pointer whitespace-nowrap transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
							>
								تسجيل الدخول
							</Link>
						) : (
							<div className="relative flex items-center gap-[1.2rem]">
								<button type="button" className="notification-btn" aria-label="الإشعارات">
									<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
										<path d="M13.73 21a2 2 0 0 1-3.46 0" />
									</svg>
									<span className="notification-badge" />
								</button>
								<button className="profile-btn" onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen} aria-haspopup="true" aria-controls="profile-menu">
									<svg className="profile-user-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
										<circle cx="12" cy="7" r="4" />
									</svg>
									<span className="truncate max-w-[120px]">محمد حسني</span>
									<svg className={`dropdown-arrow ${profileOpen ? "open" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
										<path d="M6 9l6 6 6-6" />
									</svg>
								</button>

								{/* Profile Dropdown */}
								<div id="profile-menu" className={`profile-dropdown-menu ${profileOpen ? "show" : ""}`}>
									<div className="mt-[0.5rem] px-[2rem] py-[0.8rem] text-[1.5rem] font-bold text-[#1a1a1a]">إعدادات الحساب</div>
									{[
										{ label: "البيانات الشخصية", icon: "fa-regular fa-user" },
										{ label: "عناويني", icon: "fa-solid fa-location-dot" },
										{ label: "حجوزاتي", icon: "fa-regular fa-calendar-check", href: "/booking" },
										{ label: "الأمان والخصوصية", icon: "fa-solid fa-lock" },
									].map((item) => (
										<Link key={item.label} to={item.href || "#"} className="dropdown-item" onClick={() => setProfileOpen(false)}>
											<span className="item-content">
												<i className={`dropdown-symbol ${item.icon}`} />
												{item.label}
											</span>
										</Link>
									))}
									<Link to="#" className="dropdown-item" onClick={() => setProfileOpen(false)}>
										<span className="item-content">
											<i className="dropdown-symbol fa-solid fa-globe" />
											<span className="text-group">
												<span>اللغة</span>
												<span className="sub-text">العربية</span>
											</span>
										</span>
									</Link>
									<div className="dropdown-item no-hover">
										<span className="item-content">
											<i className="dropdown-symbol fa-regular fa-moon" />
											الوضع الليلي
										</span>
										<label className="theme-switch">
											<input type="checkbox" checked={darkMode} onChange={(event) => setDarkMode(event.target.checked)} />
											<span className="slider round" />
										</label>
									</div>
									<div className="mx-[2rem] my-[0.8rem] h-[1px] bg-[#f1f3f5]" />
									<button
										type="button"
										className="dropdown-item text-danger dropdown-logout"
										onClick={() => {
											logout();
											setProfileOpen(false);
										}}
									>
										<span className="item-content">
											<i className="dropdown-symbol fa-solid fa-arrow-right-from-bracket fa-flip-horizontal" />
											تسجيل خروج
										</span>
									</button>
								</div>
							</div>
						)}
					</div>
				</div>
			</nav>

			{/* Mobile Nav Menu */}
			<div
				id="mobile-menu"
				ref={mobileMenuRef}
				className={`hidden max-[1024px]:fixed max-[1024px]:left-[1rem] max-[1024px]:right-[1rem] max-[1024px]:top-[5rem] max-[1024px]:z-[99999] max-[1024px]:overflow-hidden max-[1024px]:rounded-[1.6rem] max-[1024px]:border max-[1024px]:border-[#eef0f2] max-[1024px]:bg-white max-[1024px]:shadow-[0_12px_40px_rgba(0,0,0,0.15)] ${mobileOpen ? "max-[1024px]:block max-[1024px]:animate-[slideDown_0.25s_ease-out_forwards]" : ""}`}
			>
				<ul className="m-0 list-none py-[0.8rem]">
					{navLinks.map((link) => (
						<li key={link.href + link.label}>
							<Link
								to={link.href}
								onClick={() => setMobileOpen(false)}
								className="block border-b border-[#f1f5f9] px-[2.4rem] py-[1.4rem] text-center text-[1.6rem] font-medium text-[#1e293b] no-underline transition-colors duration-200 last:border-b-0 hover:bg-[#f0fdf4] hover:text-[#156e57]"
							>
								{link.label}
							</Link>
						</li>
					))}
					{!isLoggedIn ? (
						<li>
							<Link
								to="/login"
								onClick={() => setMobileOpen(false)}
								className="block border-b border-[#f1f5f9] px-[2.4rem] py-[1.4rem] text-center text-[1.6rem] font-medium text-[#1e293b] no-underline transition-colors duration-200 last:border-b-0 hover:bg-[#f0fdf4] hover:text-[#156e57]"
							>
								تسجيل الدخول
							</Link>
						</li>
					) : (
						<>
							<li>
								<Link
									to="#"
									onClick={() => setMobileOpen(false)}
									className="block border-b border-[#f1f5f9] px-[2.4rem] py-[1.4rem] text-center text-[1.6rem] font-medium text-[#1e293b] no-underline transition-colors duration-200 last:border-b-0 hover:bg-[#f0fdf4] hover:text-[#156e57]"
								>
									حسابي
								</Link>
							</li>
							<li>
								<Link
									to="#"
									onClick={() => setMobileOpen(false)}
									className="block border-b border-[#f1f5f9] px-[2.4rem] py-[1.4rem] text-center text-[1.6rem] font-medium text-[#1e293b] no-underline transition-colors duration-200 last:border-b-0 hover:bg-[#f0fdf4] hover:text-[#156e57]"
								>
									الإشعارات
								</Link>
							</li>
							<li>
								<Link
									to="#"
									style={{ color: "#e5646e" }}
									onClick={(e) => {
										e.preventDefault();
										logout();
										setMobileOpen(false);
									}}
									className="block border-b border-[#f1f5f9] px-[2.4rem] py-[1.4rem] text-center text-[1.6rem] font-medium text-[#1e293b] no-underline transition-colors duration-200 last:border-b-0 hover:bg-[#f0fdf4] hover:text-[#156e57]"
								>
									تسجيل خروج
								</Link>
							</li>
						</>
					)}
				</ul>
			</div>
		</header>
	);

	if (isHome) return headerContent;

	return <div className="bg-[#f5f6f6] rounded-[2.4rem] m-[1.2rem] min-[480px]:m-[2.4rem] mb-0 min-[480px]:mb-0 pb-0 border border-[#eef0f2] shadow-[0_10px_40px_rgba(0,0,0,0.02)] overflow-visible relative z-[999]">{headerContent}</div>;
}
