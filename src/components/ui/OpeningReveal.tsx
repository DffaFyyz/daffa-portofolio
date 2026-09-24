import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personal } from "../../data/personal";

const sessionKey = "portfolio-opening-seen";
export const openingHoldSeconds = 0.8;

export function shouldShowOpening() {
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    sessionStorage.getItem(sessionKey) !== "true"
  );
}

export function OpeningReveal() {
  const [isVisible, setIsVisible] = useState(shouldShowOpening);

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timeout = window.setTimeout(() => {
      sessionStorage.setItem(sessionKey, "true");
      setIsVisible(false);
    }, openingHoldSeconds * 1000);

    return () => {
      window.clearTimeout(timeout);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="fixed inset-0 z-[10000] grid place-items-center overflow-hidden bg-black will-change-transform"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="px-6 text-center"
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <div className="overflow-hidden pb-2">
              <motion.p
                className="mx-auto max-w-[12ch] font-heading text-[clamp(2.5rem,7vw,7rem)] font-light uppercase leading-[1.05] tracking-[-0.04em] text-text-primary sm:max-w-none"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {personal.name}
              </motion.p>
            </div>
            <motion.p
              className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45 sm:text-xs"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2, ease: "easeOut" }}
            >
              Developer / Portfolio
            </motion.p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
