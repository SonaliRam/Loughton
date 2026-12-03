import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "../../lib/gsap";

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(null);

  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (changedPage || !hash) window.scrollTo({ top: 0, behavior: "instant" });
    if (!hash) return undefined;

    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return undefined;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const position = { top: 0 };
    let attempts = 0;
    let timer;
    let tween;
    const stopScrolling = () => tween?.kill();

    const scrollToSection = () => {
      const section = document.getElementById(id);
      if (!section) {
        attempts += 1;
        if (attempts < 20) timer = setTimeout(scrollToSection, 50);
        return;
      }

      position.top = window.scrollY;
      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      const max = document.scrollingElement.scrollHeight - window.innerHeight;
      const top = gsap.utils.clamp(0, max, position.top + section.getBoundingClientRect().top - margin);

      if (reduceMotion) {
        window.scrollTo({ top, behavior: "instant" });
        return;
      }

      // Animate the window directly so targets inside tables and clipped sections align consistently.
      tween = gsap.to(position, {
        top,
        duration: 0.65,
        ease: "power2.inOut",
        onUpdate: () => window.scrollTo({ top: position.top, behavior: "instant" }),
      });
    };

    timer = setTimeout(scrollToSection, changedPage ? 150 : 0);
    window.addEventListener("wheel", stopScrolling, { passive: true });
    window.addEventListener("touchstart", stopScrolling, { passive: true });

    return () => {
      clearTimeout(timer);
      stopScrolling();
      window.removeEventListener("wheel", stopScrolling);
      window.removeEventListener("touchstart", stopScrolling);
    };
  }, [pathname, hash, key]);

  return null;
}

export default ScrollManager;
