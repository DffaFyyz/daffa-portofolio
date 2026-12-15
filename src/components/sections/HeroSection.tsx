import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Globe2, Linkedin, Mail } from "lucide-react";
import { personal } from "../../data/personal";
import { AnimatedBackground } from "../ui/AnimatedBackground";
import { Button } from "../ui/Button";

export function HeroSection() {
  const hero = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.05, 0.48], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -24]);

  return (
    <section ref={hero} id="top" className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pb-20 pt-28 text-center sm:pb-28 sm:pt-32">
      <AnimatedBackground />
      <motion.h1 className="masthead font-heading font-normal" aria-label={personal.name} style={reduced ? undefined : { opacity, y }}>
        <span className="name-line">
          {personal.firstName} <br className="sm:hidden" />
          <span className="tracking-[-.03em]">{personal.middleName}</span>
        </span>
        <span className="relative inline-block">
          <span className="name-line">{personal.lastName}</span>
          <span aria-hidden="true" className="signature-cursor" />
        </span>
      </motion.h1>
      <motion.div className="hero-actions relative px-4" style={reduced ? undefined : { y }}>
        <p className="mt-6 text-balance text-[clamp(1rem,1.55vw,1.375rem)] tracking-[-.025em] text-[#cecece]">
          {personal.role}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9">
          <Button href="#projects" variant="primary" icon={<ArrowDown size={16} aria-hidden="true" />}>
            View projects
          </Button>
          <Button href={personal.resumeUrl} icon={<ArrowUpRight size={16} aria-hidden="true" />} target="_blank" rel="noreferrer">
            Resume
          </Button>
        </div>
      </motion.div>
      <div className="hero-meta absolute inset-x-4 bottom-4 flex items-center justify-between text-text-secondary sm:inset-x-10 sm:bottom-7 lg:inset-x-[4%]">
        <p className="flex items-center gap-2 font-mono text-[11px] sm:text-xs">
          <Globe2 size={16} strokeWidth={1.5} aria-hidden="true" className="hidden min-[380px]:block" />
          {personal.location}
        </p>
        <a href="#about" aria-label="Scroll to about section" className="group absolute left-1/2 grid size-11 -translate-x-1/2 place-items-center">
          <ArrowDown className="size-5 transition duration-300 group-hover:text-white motion-safe:group-hover:translate-y-1" aria-hidden="true" />
        </a>
        <div className="-mr-3 flex [&_a]:grid [&_a]:size-11 [&_a]:place-items-center [&_a]:transition-colors [&_a:hover]:text-white [&_svg]:size-[18px] [&_svg]:stroke-[1.6]">
          <a href={personal.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github aria-hidden="true" /></a>
          <a href={personal.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /></a>
          <a href={`mailto:${personal.email}`} aria-label="Email"><Mail aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
