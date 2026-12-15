import { motion } from "framer-motion";
import profileImage from "../../assets/profile.webp";
import { personal } from "../../data/personal";
import { useReveal } from "../ui/ScrollReveal";
import { ProfileSummaryBar } from "./ProfileSummaryBar";

export function AboutSection() {
  const reveal = useReveal();
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mt-14 grid grid-cols-[30%_1fr] items-center gap-x-6 gap-y-6 sm:gap-x-10 md:grid-cols-[37%_1fr] md:gap-y-7 lg:mt-20 lg:gap-x-[9%]"
    >
      <motion.div {...reveal()} className="md:row-span-2 lg:row-span-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-900 md:aspect-[.72] md:rounded-2xl">
          <img
            src={profileImage}
            alt={`Portrait of ${personal.name}`}
            width={675}
            height={1200}
            className="size-full object-cover object-[50%_32%]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-t from-black/40 to-transparent to-40% ring-1 ring-inset ring-white/10" />
        </div>
      </motion.div>
      <motion.h2 {...reveal(0.07)} id="about-title" className="section-title md:self-end">About me</motion.h2>
      <motion.div {...reveal(0.14)} className="col-span-2 space-y-4 text-pretty leading-7 text-text-secondary md:col-span-1 lg:text-lg lg:leading-[1.7]">
        {personal.about.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </motion.div>
      <motion.div {...reveal()} className="col-span-2 min-w-0 self-start lg:col-span-1">
        <ProfileSummaryBar />
      </motion.div>
    </section>
  );
}
