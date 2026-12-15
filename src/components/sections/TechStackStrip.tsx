import { motion } from "framer-motion";
import { techGroups } from "../../data/techStack";
import { useReveal } from "../ui/ScrollReveal";

export function TechStackStrip() {
  const reveal = useReveal();
  return (
    <section aria-labelledby="tools-title" className="mt-16 grid items-start gap-6 border-y border-white/15 py-8 sm:mt-24 sm:py-12 lg:grid-cols-[27%_1fr] lg:gap-8">
      <motion.h2 {...reveal()} id="tools-title" className="font-heading text-3xl tracking-[-.045em] sm:text-4xl">Tech stack</motion.h2>
      <dl className="grid min-w-0 gap-y-5 sm:gap-y-4">
        {techGroups.map(({ label, tools }, index) => (
          <motion.div {...reveal(Math.min(index, 4) * 0.06)} key={label} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
            <dt className="font-mono text-xs leading-7 text-text-muted">{label}</dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1 leading-7 sm:gap-x-5 xl:gap-x-6 xl:text-lg">
              {tools.map((tool) => <span key={tool}>{tool}</span>)}
            </dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
