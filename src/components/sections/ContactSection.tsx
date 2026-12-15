import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personal } from "../../data/personal";
import { useReveal } from "../ui/ScrollReveal";

export function ContactSection() {
  const reveal = useReveal();
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative isolate flex min-h-[max(26rem,calc(100lvh-22rem))] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center"
    >
      <div aria-hidden="true" className="silk -z-10 rotate-180 opacity-50 [mask-image:linear-gradient(transparent,black_32%,black_65%,transparent)]" />
      <motion.p {...reveal()} className="flex items-center gap-3 text-sm text-text-secondary sm:text-base">
        <span className="size-1.5 rounded-full bg-white ring-4 ring-white/10" aria-hidden="true" />
        {personal.availability}
      </motion.p>
      <motion.h2 {...reveal(0.08)} className="mt-6 max-w-full font-heading text-[clamp(1.5rem,8vw,6.75rem)] leading-tight tracking-[-.05em] [overflow-wrap:anywhere]">
        <a
          className="relative inline-block after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100"
          href={`mailto:${personal.email}`}
        >
          {personal.email}
        </a>
      </motion.h2>
      <motion.div {...reveal(0.16)} className="mt-6 flex gap-8">
        <a className="text-link" href={personal.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="text-link" href={personal.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
