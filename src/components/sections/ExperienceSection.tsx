import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { experiences } from "../../data/experiences";
import type { ExperienceImage } from "../../data/experiences";
import { GlassPanel } from "../ui/GlassPanel";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../ui/ScrollReveal";

function TimelineEntry({ children, index, isLast }: { children: ReactNode; index: number; isLast: boolean }) {
  const trackRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const [reached, setReached] = useState(false);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 70%", "end 70%"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => setReached(progress > 0));

  return (
    <li className="relative pb-10 pl-7 last:pb-0 md:grid md:grid-cols-2 md:gap-x-16 md:pb-12 md:pl-0">
      <span
        ref={trackRef}
        className={`pointer-events-none absolute left-[5px] top-[34px] h-full w-0.5 md:left-1/2 md:-translate-x-1/2 ${isLast ? "invisible" : "bg-white/40"}`}
        aria-hidden="true"
      >
        {!reduceMotion && (
          <motion.span
            className="absolute inset-0 origin-top bg-white shadow-[0_0_12px_rgba(255,255,255,0.55)]"
            style={{ scaleY: scrollYProgress }}
            data-timeline-fill
          />
        )}
      </span>
      <span className="absolute left-0 top-7 z-10 h-3 w-3 rounded-full bg-[#d4d4d4] md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
        {!reduceMotion && (
          <motion.span
            className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: reached ? [0, 1, 0] : 0, scale: reached ? [1, 1.5, 1] : 1 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          />
        )}
      </span>
      <span
        className={`absolute left-3 top-[33px] h-0.5 w-4 bg-white/40 md:w-8 ${index % 2 === 0 ? "md:left-auto md:right-1/2" : "md:left-1/2"}`}
        aria-hidden="true"
      />
      <ScrollReveal className={index % 2 === 0 ? "relative min-w-0 md:col-start-1" : "relative min-w-0 md:col-start-2"}>
        {children}
        {!reduceMotion && (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-2xl border border-white/65 shadow-[0_0_24px_rgba(255,255,255,0.12)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: reached ? [0, 1, 0] : 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            aria-hidden="true"
          />
        )}
      </ScrollReveal>
    </li>
  );
}

export function ExperienceSection() {
  const [previewImage, setPreviewImage] = useState<ExperienceImage | null>(null);

  useEffect(() => {
    if (!previewImage) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewImage]);

  const previewModal = previewImage?.src
    ? createPortal(
        <div
          className="fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-black/92 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewImage.label}`}
          onClick={() => setPreviewImage(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-black/70 text-text-primary shadow-[0_16px_36px_rgba(0,0,0,0.54),inset_0_1px_0_rgba(255,255,255,0.10)] transition hover:bg-white/[0.06] sm:right-6 sm:top-6"
            aria-label="Close image preview"
            onClick={() => setPreviewImage(null)}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <img
            src={previewImage.src}
            alt={previewImage.alt}
            className="max-h-[calc(100vh-2rem)] max-w-[calc(100vw-2rem)] object-contain shadow-[0_30px_90px_rgba(0,0,0,0.72)] sm:max-h-[calc(100vh-3rem)] sm:max-w-[calc(100vw-3rem)]"
            onClick={(event) => event.stopPropagation()}
          />
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <section id="experience" className="relative z-10 py-20 sm:py-28">
      <SectionHeader
        eyebrow="Experience"
        title="Recent work, teams, and moments that shaped my craft."
         description="Technical ownership, event operations, and early professional experience."
        align="center"
      />
        <ol className="mx-auto mt-12 max-w-5xl">
         {experiences.map((experience, index) => (
          <TimelineEntry
            key={`${experience.role}-${experience.period}`}
            index={index}
            isLast={index === experiences.length - 1}
          >
            <GlassPanel className="h-full overflow-hidden rounded-2xl p-3">
              <div className="relative overflow-hidden rounded-xl">
                {experience.images[0]?.src ? (
                  <button
                    type="button"
                    className="block h-44 w-full cursor-zoom-in overflow-hidden bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 md:h-52"
                    aria-label={`Preview ${experience.images[0].label}`}
                    aria-haspopup="dialog"
                    onClick={() => setPreviewImage(experience.images[0])}
                  >
                    <img
                      src={experience.images[0].thumbnailSrc ?? experience.images[0].src}
                      alt={experience.images[0].alt}
                      className={experience.images[0].fit === "contain"
                        ? "h-full w-full object-contain px-4 pb-3 pt-10"
                        : "h-full w-full object-cover"}
                      loading="lazy"
                    />
                  </button>
                ) : (
                  <div
                    className="flex h-44 items-end bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.09),transparent_65%)] p-6 md:h-52"
                    role="img"
                    aria-label={experience.images[0]?.alt ?? `Placeholder for ${experience.organization}`}
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                      {experience.images[0]?.label ?? experience.organization}
                    </span>
                  </div>
                )}
                <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-black/80 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-text-secondary backdrop-blur-sm">
                  {experience.category}
                </span>
              </div>
                <div className="min-w-0 px-2 pb-3 pt-5 sm:px-3">
                    <p className="text-xs leading-6 text-text-muted">
                      {experience.period}
                    </p>
                    <h3 className="mt-2 text-xl font-normal leading-tight text-text-primary sm:text-2xl">
                      {experience.role}
                    </h3>
                    <p className="mt-3 text-sm text-text-secondary">{experience.organization}</p>
                    <p className="mt-1 text-xs leading-5 text-text-muted">{experience.location}</p>
                </div>
            </GlassPanel>
          </TimelineEntry>
         ))}
       </ol>
      </section>
      {previewModal}
    </>
  );
}
