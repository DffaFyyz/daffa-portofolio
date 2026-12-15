import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personal } from "../../data/personal";
import { trackReflection } from "../../lib/utils";
import { Monogram } from "../ui/Monogram";
import { useReveal } from "../ui/ScrollReveal";

export function ResumeSection() {
  const reveal = useReveal();
  return (
    <section id="resume" aria-labelledby="resume-title" className="mt-16 sm:mt-24">
      <motion.div
        {...reveal()}
        className="glass group relative flex min-h-52 flex-col items-start justify-center gap-6 overflow-hidden rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:pl-64"
        onPointerMove={trackReflection}
      >
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-14 left-12 hidden h-56 w-40 -rotate-[11deg] rounded-md border border-white/20 bg-[#323232] lg:block">
          <div className="absolute inset-0 origin-bottom rotate-[8deg] rounded-md bg-gradient-to-br from-white to-[#aaa] p-5 text-black shadow-2xl transition-transform duration-500 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:rotate-[14deg]">
            <Monogram />
            <div className="mb-5 mt-7 h-1 w-16 bg-black/70" />
            <div className="h-16 bg-[repeating-linear-gradient(to_bottom,#0004_0_2px,transparent_2px_8px)]" />
          </div>
        </div>
        <div>
          <h2 id="resume-title" className="font-heading text-4xl tracking-[-.05em] sm:text-5xl">Resume</h2>
          <p className="mt-3 text-text-secondary">{personal.name}</p>
        </div>
        <a
          href={personal.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-xl bg-text-primary px-5 text-sm font-medium text-black transition before:absolute before:inset-0 hover:bg-white"
        >
          View on Google Drive <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
