import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Project, ProjectImage } from "../../data/projects";
import { cn } from "../../lib/utils";
import { useModal } from "../ui/useModal";

type ProjectDetailModalProps = {
  project: Project;
  onClose: () => void;
};

const control = "grid size-11 shrink-0 place-items-center rounded-lg text-text-secondary transition hover:bg-white/10 hover:text-white";

function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [index, setIndex] = useState(0);
  const image = images[index];
  const step = (amount: number) => setIndex((current) => (current + amount + images.length) % images.length);

  return (
    <div
      role="group"
      aria-label="Project screens"
      className="min-w-0 self-start"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        tabIndex={0}
        role="region"
        aria-label={`${image.label} screenshot`}
        className="aspect-[1880/968] max-h-[54dvh] overflow-y-auto rounded-lg bg-black [scrollbar-width:thin]"
      >
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className="w-full"
          onLoad={(event) => event.currentTarget.parentElement?.scrollTo(0, 0)}
        />
      </div>
      <div className="my-2 flex items-center">
        <p className="mr-auto flex min-w-0 flex-wrap items-center gap-x-3 text-sm" aria-live="polite" aria-atomic="true">
          <span className="font-mono text-xs text-text-muted">{index + 1} / {images.length}</span>
          {image.label}
        </p>
        <a href={image.src} target="_blank" rel="noreferrer" className={control} aria-label={`Open full-size ${image.label} in a new tab`}>
          <Expand size={16} aria-hidden="true" />
        </a>
        {images.length > 1 && (
          <>
            <button type="button" className={control} aria-label="Previous screen" onClick={() => step(-1)}>
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button type="button" className={control} aria-label="Next screen" onClick={() => step(1)}>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 sm:gap-3">
          {images.map((item, position) => (
            <button
              key={item.src}
              type="button"
              aria-label={item.label}
              aria-pressed={position === index}
              className={cn(
                "relative aspect-[1.7] min-h-11 min-w-0 flex-1 overflow-hidden rounded-md transition",
                position === index ? "ring-2 ring-white ring-offset-2 ring-offset-black" : "opacity-45 hover:opacity-90",
              )}
              onClick={() => setIndex(position)}
            >
              <img src={item.src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useModal();
  const reduced = useReducedMotion();

  return createPortal(
    <motion.dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-center justify-center overflow-hidden border-0 bg-black/80 p-0 text-text-primary backdrop-blur-sm backdrop:bg-transparent open:flex"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      aria-labelledby="project-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.div
        className="max-h-dvh w-full max-w-6xl overflow-y-auto overscroll-contain scroll-pt-24 bg-[#0c0c0c] sm:mx-6 sm:max-h-[calc(100dvh-3rem)] sm:rounded-2xl sm:border sm:border-white/15"
        initial={reduced ? false : { y: 14 }}
        animate={{ y: 0 }}
        exit={{ y: reduced ? 0 : 6 }}
        transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/10 bg-[#0c0c0c]/95 px-5 py-3 backdrop-blur-md sm:px-8 sm:py-5">
          <h2 id="project-title" className="font-heading text-2xl leading-tight tracking-[-.045em] sm:text-4xl">{project.title}</h2>
          <button type="button" autoFocus className={control} aria-label="Close project details" onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <ProjectGallery images={project.images} />
          <div className="min-w-0">
            <h3 className="text-lg font-medium tracking-tight">{project.status}</h3>
            <p className="mt-3 text-pretty leading-7 text-text-secondary">{project.description}</p>
            <p className="mt-4 font-mono text-xs leading-6 text-text-muted">{project.tags.join(" / ")}</p>
            <ul className="mt-6 list-disc space-y-3 border-t border-white/10 pl-4 pt-6 text-sm leading-6 text-text-secondary">
              {project.impact.map((item) => <li key={item} className="pl-1">{item}</li>)}
            </ul>
            {project.links?.map((link) => (
              <a key={link.href} className="text-link mt-5 text-white" href={link.href} target="_blank" rel="noreferrer">
                {link.label} <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.dialog>,
    document.body,
  );
}
