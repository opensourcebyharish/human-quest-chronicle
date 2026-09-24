import { useEffect } from "react";

export function useCinematicMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reducedMotion.matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );

    revealElements.forEach((element) => observer.observe(element));

    const hero = document.querySelector<HTMLElement>("[data-parallax='hero']");
    const closing = document.querySelector<HTMLElement>("[data-parallax='closing']");
    let frame: number | undefined;

    const updateDepth = () => {
      frame = undefined;
      if (window.innerWidth < 768) return;

      if (hero) {
        const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
        hero.style.setProperty("--parallax-y", `${progress * 34}px`);
        hero.style.setProperty("--parallax-scale", `${1.04 + progress * 0.025}`);
      }

      if (closing) {
        const rect = closing.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        closing.style.setProperty("--parallax-y", `${(progress - 0.5) * 28}px`);
      }
    };

    const onScroll = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(updateDepth);
    };

    updateDepth();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);
}