import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Monogram } from "./Monogram";

const sessionKey = "portfolio-opening-seen";

export function shouldShowOpening() {
  if (window.location.hash || window.scrollY || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(sessionKey, "true");
    } catch {
      // Storage may be read-only in a private session.
    }
    const dismiss = () => setVisible(false);
    window.addEventListener("keydown", dismiss);
    window.addEventListener("scroll", dismiss, { passive: true });
    window.addEventListener("pointerdown", dismiss);
    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("pointerdown", dismiss);
    };
  }, [visible]);

  return visible ? (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-black"
      animate={{ opacity: 0 }}
      transition={{ delay: 0.38, duration: 0.46, ease: "easeOut" }}
      onAnimationComplete={() => setVisible(false)}
    >
      <motion.div
        className="scale-150"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.36, ease: "easeOut" }}
      >
        <Monogram />
      </motion.div>
    </motion.div>
  ) : null;
}
