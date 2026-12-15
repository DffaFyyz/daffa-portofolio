import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personal } from "../../data/personal";
import { projects, type Project } from "../../data/projects";
import { trackReflection } from "../../lib/utils";
import { ProjectCard, ProjectPreview } from "../projects/ProjectCard";
import { ProjectDetailModal } from "../projects/ProjectDetailModal";
import { ScrollReveal, useReveal } from "../ui/ScrollReveal";

export function SelectedProjects() {
  const reveal = useReveal();
  const [preview, setPreview] = useState(projects[0]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="chapter">
      <motion.div {...reveal()} className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 sm:mb-12">
        <h2 id="projects-title" className="section-title">Selected projects</h2>
        <a className="text-link" href={personal.github} target="_blank" rel="noreferrer">
          More on GitHub <ArrowUpRight aria-hidden="true" />
        </a>
      </motion.div>
      <div className="project-browser">
        <div className="project-index">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={Math.min(index, 3) * 0.07}>
              <ProjectCard
                project={project}
                active={project === preview}
                onPreview={setPreview}
                onSelect={setSelectedProject}
              />
            </ScrollReveal>
          ))}
        </div>
        <motion.button
          {...reveal(0.08)}
          type="button"
          className="project-stage"
          onPointerMove={trackReflection}
          aria-label={`Open details for ${preview.title}`}
          aria-haspopup="dialog"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setSelectedProject(preview);
          }}
        >
          {projects.map((project) => (
            <span key={project.slug} className="project-slide" aria-hidden={project !== preview}>
              <ProjectPreview project={project} />
              <span className="mt-6 block max-w-[55ch] text-pretty leading-7 text-text-secondary">{project.summary}</span>
              <span className="mt-3 block font-mono text-xs leading-6 text-text-muted">{project.tags.join(" / ")}</span>
            </span>
          ))}
        </motion.button>
      </div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal key={selectedProject.slug} project={selectedProject} onClose={closeProject} />
        )}
      </AnimatePresence>
    </section>
  );
}
