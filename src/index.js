function SimplerAnim() {
	if (typeof document === 'undefined') return;

	const run = () => {
		const elements = document.querySelectorAll("[class]");

		elements.forEach((el, i) => {
			const classes = Array.from(el.classList);

			let name = "";
			let duration = "1s";
			let timing = "ease";
			let delay = "0s";
			let iterations = "1";
			let direction = "normal";
			let fill = "forwards";
			let playState = "running";

			classes.forEach((c, ind) => {
				if (c.startsWith("animation-[") && c.endsWith("]")) {
					const css = c.replace("animation-[", "").slice(0, -1);
					const style = document.createElement("style");
					style.textContent = `@keyframes animation${i}${ind}{${css}}`;
					document.head.appendChild(style);
					name = `animation${i}${ind}`;
				} else if (c.startsWith("animation-duration-")) {
					duration = c.replace("animation-duration-", "");
				} else if (c.startsWith("animation-timing-")) {
					timing = c.replace("animation-timing-", "");
				} else if (c.startsWith("animation-delay-")) {
					delay = c.replace("animation-delay-", "");
				} else if (c.startsWith("animation-iterations-")) {
					iterations = c.replace("animation-iterations-", "");
				} else if (c.startsWith("animation-direction-")) {
					direction = c.replace("animation-direction-", "");
				} else if (c.startsWith("animation-fill-")) {
					fill = c.replace("animation-fill-", "");
				} else if (c.startsWith("animation-state-")) {
					playState = c.replace("animation-state-", "");
				}
			});

			if (name) {
				el.style.animation = `${name} ${duration} ${timing} ${delay} ${iterations} ${direction} ${fill}`;
				el.style.animationPlayState = playState;
			}
		});
	};

	if (document.readyState === 'loading') {
		document.addEventListener("DOMContentLoaded", run);
	} else {
		run();
	}
}

if (typeof window !== 'undefined') {
	window.addEventListener('load', SimplerAnim);
}

export default SimplerAnim;