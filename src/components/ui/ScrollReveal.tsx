import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();
  const [hasFocus, setHasFocus] = useState(false);
  const immediate = reduceMotion || hasFocus;

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: "some", margin: "0px 0px -32px 0px" }}
      transition={{ duration: immediate ? 0 : 0.45, delay: immediate ? 0 : delay / 2, ease: [0.22, 1, 0.36, 1] }}
      onFocusCapture={() => setHasFocus(true)}
    >
      {children}
    </motion.div>
  );
}
