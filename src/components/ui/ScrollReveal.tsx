import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function useReveal() {
  const reduceMotion = useReducedMotion();
  return (delay = 0) => reduceMotion ? {} : {
    "data-reveal": "",
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px 32px 0px" as const },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
}

export function ScrollReveal({ children, className, delay }: ScrollRevealProps) {
  const reveal = useReveal();
  return (
    <motion.div className={className} {...reveal(delay)}>
      {children}
    </motion.div>
  );
}
