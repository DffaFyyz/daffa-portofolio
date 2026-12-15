import { useLayoutEffect, useRef, useState } from "react";
import { Monogram } from "./Monogram";
import { OrbitDots } from "./OrbitDots";
import "./OpeningReveal.css";

const sessionKey = "portfolio-opening-seen";
const reducedMotion = "(prefers-reduced-motion: reduce)";

function shouldShowOpening() {
  if (window.location.hash || window.scrollY || window.matchMedia(reducedMotion).matches) {
    return false;
  }
  try {
    return sessionStorage.getItem(sessionKey) !== "true";
  } catch {
    return false;
  }
}

export function OpeningReveal() {
  const [visible, setVisible] = useState(shouldShowOpening);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!visible) return;
    const stage = stageRef.current!;
    const brand = document.querySelector<HTMLElement>("nav [data-brand]");
    if (!brand) {
      setVisible(false);
      return;
    }

    // Both marks have the same intrinsic size. Only their center points differ.
    const measure = () => {
      const from = stage.getBoundingClientRect();
      const to = brand.getBoundingClientRect();
      stage.style.setProperty("--dock-x", `${to.left + to.width / 2 - from.left - from.width / 2}px`);
      stage.style.setProperty("--dock-y", `${to.top + to.height / 2 - from.top - from.height / 2}px`);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    resize.observe(brand);

    try {
      sessionStorage.setItem(sessionKey, "true");
    } catch {
      // Storage may be read-only in a private session.
    }
    const dismiss = () => setVisible(false);
    const motion = window.matchMedia(reducedMotion);
    motion.addEventListener("change", dismiss);
    window.addEventListener("keydown", dismiss);
    window.addEventListener("scroll", dismiss, { passive: true });
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("hashchange", dismiss);
    return () => {
      resize.disconnect();
      motion.removeEventListener("change", dismiss);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("hashchange", dismiss);
    };
  }, [visible]);

  return visible ? (
    <div ref={stageRef} aria-hidden="true" className="opening fixed inset-0 z-[90] grid place-items-center">
      <span className="opening-seed size-2 rounded-full bg-white" />
      <svg className="opening-orbit" viewBox="-80 -80 160 160" fill="currentColor">
        <OrbitDots radius={0} size={1.8} />
      </svg>
      <div className="opening-mark" onAnimationEnd={() => setVisible(false)}>
        <Monogram />
      </div>
    </div>
  ) : null;
}
