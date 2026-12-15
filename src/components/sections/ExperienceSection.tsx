import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { Expand, X } from "lucide-react";
import { experiences, type Experience, type ExperienceImage } from "../../data/experiences";
import { cn } from "../../lib/utils";
import { useModal } from "../ui/useModal";
import { useReveal } from "../ui/ScrollReveal";

function ImagePreview({ image, close }: { image: ExperienceImage; close: () => void }) {
  const dialog = useModal();
  return createPortal(
    <dialog
      ref={dialog}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none place-items-center bg-black/90 p-4 backdrop-blur-sm backdrop:bg-transparent open:grid"
      aria-label={`Preview ${image.label}`}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
    >
      <button
        type="button"
        className="absolute right-4 top-4 grid size-11 place-items-center rounded-xl border border-white/20 bg-black/80 text-white hover:bg-black"
        aria-label="Close image preview"
        onClick={close}
      >
        <X size={20} aria-hidden="true" />
      </button>
      <img src={image.src} alt={image.alt} className="max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] object-contain" />
    </dialog>,
    document.body,
  );
}

function TimelineTrack() {
  const track = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 70%", "end 70%"] });
  const reduced = useReducedMotion();
  return (
    <span ref={track} className="absolute left-1 top-3 h-full w-px bg-white/20" aria-hidden="true">
      {!reduced && <motion.span className="absolute inset-0 origin-top bg-white/80" style={{ scaleY: scrollYProgress }} data-timeline-fill />}
    </span>
  );
}

function ExperienceMedia({ experience }: { experience: Experience }) {
  const [preview, setPreview] = useState<ExperienceImage | null>(null);
  const images = experience.images.filter((image) => image.src);

  if (!images.length) {
    return <p className="font-mono text-xs leading-6 text-text-muted md:col-start-2 lg:col-start-3 lg:text-right">{experience.tags.join(" / ")}</p>;
  }

  return (
    <div className="flex items-start gap-3 md:col-start-2 lg:col-start-3 lg:justify-end">
      {images.map((image, index) => (
        <button
          key={image.src}
          type="button"
          className={cn(
            "group relative aspect-[1.42] cursor-zoom-in overflow-hidden rounded-lg bg-white/5",
            index === 0 ? "w-full max-w-[13rem]" : "hidden w-16 md:block",
          )}
          aria-label={`Preview ${image.label}`}
          aria-haspopup="dialog"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setPreview(image);
          }}
        >
          <img
            src={image.thumbnailSrc ?? image.src}
            alt={image.alt}
            className={cn(
              "size-full transition duration-500 group-hover:brightness-100 group-focus-visible:brightness-100",
              image.fit === "contain" ? "object-contain brightness-90" : "object-cover motion-safe:group-hover:scale-[1.03]",
            )}
            loading="lazy"
          />
          <span className="absolute bottom-2 right-2 rounded-md bg-black/75 p-2">
            <Expand size={14} aria-hidden="true" />
          </span>
        </button>
      ))}
      {preview && <ImagePreview image={preview} close={() => setPreview(null)} />}
    </div>
  );
}

export function ExperienceSection() {
  const reveal = useReveal();
  return (
    <section id="experience" aria-labelledby="experience-title" className="chapter">
      <motion.h2 {...reveal()} id="experience-title" className="section-title">Experience</motion.h2>
      <ol className="mt-10 sm:mt-16">
        {experiences.map((experience, index) => (
          <motion.li
            {...reveal(0.08)}
            key={`${experience.organization}-${experience.period}`}
            className="relative grid grid-cols-1 items-start gap-4 pb-14 pl-7 last:pb-0 sm:pl-10 md:grid-cols-[11rem_1fr] md:gap-x-8 md:pb-16 lg:grid-cols-[20%_1fr_21%] lg:gap-x-[4%]"
          >
            {index < experiences.length - 1 && <TimelineTrack />}
            <span className="absolute left-0 top-2 size-[9px] rounded-full bg-text-primary ring-4 ring-black" aria-hidden="true" />
            <div className="flex flex-wrap items-baseline gap-x-3 font-mono text-xs leading-6 text-text-muted md:block">
              <p className="text-text-secondary">{experience.period}</p>
              {experience.category !== experience.role && <p>{experience.category}</p>}
            </div>
            <div>
              <h3 className="text-balance font-heading text-[clamp(1.5rem,2.45vw,2rem)] leading-[1.15] tracking-[-.045em]">
                {experience.role}
              </h3>
              <p className="mt-2 text-base">{experience.organization}</p>
              <p className="mt-1 text-sm text-text-muted">{experience.location}</p>
              <p className="mt-4 max-w-[60ch] text-pretty leading-7 text-text-secondary">{experience.description}</p>
            </div>
            <ExperienceMedia experience={experience} />
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
