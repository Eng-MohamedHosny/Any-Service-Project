import { useEffect, useState } from "react";

const MINIMUM_DISPLAY_TIME = 500;
const SHOW_DELAY = 120;

export default function BrandLoader() {
	const [isVisible, setIsVisible] = useState(false);
	const [isExiting, setIsExiting] = useState(false);

	useEffect(() => {
		let hideTimer;
		let removeTimer;
		let showTimer;
		let showStartedAt = performance.now();
		const initialLoader = document.getElementById("initial-loader");

		const hide = () => {
			window.clearTimeout(showTimer);
			window.clearTimeout(hideTimer);
			const wait = Math.max(0, MINIMUM_DISPLAY_TIME - (performance.now() - showStartedAt));
			hideTimer = window.setTimeout(() => {
				setIsExiting(true);
				initialLoader?.classList.add("initial-loader--exiting");
				removeTimer = window.setTimeout(() => {
					setIsVisible(false);
					initialLoader?.remove();
				}, 320);
			}, wait);
		};

		const show = () => {
			window.clearTimeout(showTimer);
			window.clearTimeout(hideTimer);
			window.clearTimeout(removeTimer);

			// Give instant route transitions time to finish before covering the page.
		showTimer = window.setTimeout(() => {
				showStartedAt = performance.now();
				setIsExiting(false);
				setIsVisible(true);
			}, SHOW_DELAY);
		};

		window.addEventListener("brand-loader:show", show);
		window.addEventListener("brand-loader:hide", hide);

		if (initialLoader) {
			if (document.readyState === "complete") {
				hide();
			} else {
				window.addEventListener("load", hide, { once: true });
			}
			window.setTimeout(hide, 6000);
		} else if (document.readyState === "complete") {
			setIsVisible(false);
		}

		return () => {
			window.removeEventListener("brand-loader:show", show);
			window.removeEventListener("brand-loader:hide", hide);
			window.clearTimeout(hideTimer);
			window.clearTimeout(removeTimer);
			window.clearTimeout(showTimer);
		};
	}, []);

	if (!isVisible) return null;

	return (
		<div className={`brand-loader${isExiting ? " brand-loader--exiting" : ""}`} role="status" aria-label="جاري تحميل أي خدمة">
			<div className="brand-loader__stage" aria-hidden="true">
				<span className="brand-loader__ring" />
				<span className="brand-loader__ring brand-loader__ring--delay" />
				<img src="/images/loader-logo.png" alt="أي خدمة" className="brand-loader__logo" width="360" height="196" decoding="async" />
			</div>
		</div>
	);
}
