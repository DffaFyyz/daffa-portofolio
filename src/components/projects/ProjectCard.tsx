import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";
import { trackReflection } from "../../lib/utils";

type ProjectCardProps = {
  project: Project;
  active: boolean;
  onPreview: (project: Project) => void;
  onSelect: (project: Project) => void;
};

export function ProjectPreview({ project }: { project: Project }) {
  const [cover] = project.images;
  return (
    <span className="project-print">
      <img
        src={cover.src}
        alt={cover.alt}
        width={1880}
        height={968}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

export function ProjectCard({ project, active, onPreview, onSelect }: ProjectCardProps) {
  return (
    <article
      className="project-card"
      data-active={active}
      onPointerMove={trackReflection}
      onMouseEnter={() => onPreview(project)}
      onFocus={() => onPreview(project)}
    >
      <ProjectPreview project={project} />
      <div className="min-w-0">
        <p className="mb-1 text-sm text-text-muted">{project.status}</p>
        <h3>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 text-left font-heading text-[clamp(1.45rem,2.4vw,2rem)] leading-tight tracking-[-.045em] before:absolute before:inset-0 before:z-10"
            aria-label={`Open details for ${project.title}`}
            aria-describedby={`${project.slug}-summary`}
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              onSelect(project);
            }}
          >
            {project.title}
            <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
          </button>
        </h3>
        <p id={`${project.slug}-summary`} className="project-summary mt-3 text-pretty text-sm leading-6 text-text-secondary sm:text-base">{project.summary}</p>
      </div>
    </article>
  );
}
