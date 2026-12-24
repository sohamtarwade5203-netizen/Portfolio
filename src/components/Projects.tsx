import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ExternalLink, X } from 'lucide-react';
import { type ProjectEntry, projects } from '../data/projects';
import { GithubIcon } from './SocialIcons';
import { SectionShell } from './SectionShell';

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectEntry;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[22px] p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-badge)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
          {project.role} • {project.year}
        </p>

        <h3
          id="project-modal-title"
          className="mt-2 pr-10 font-serif text-2xl font-normal leading-snug text-[var(--text-primary)] sm:text-3xl"
        >
          {project.title}
        </h3>

        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <ul className="mt-6 space-y-3">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="badge-pill rounded-full px-3.5 py-1 font-mono text-[11px] text-[var(--text-primary)]/90"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Preview Image */}
        <div className="mt-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            PROJECT PREVIEW
          </p>
          <div className="mt-3 overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-input)]">
            <img
              src={project.coverImage}
              alt={`${project.title} preview`}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          </div>
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ boxShadow: 'var(--btn-primary-shadow)' }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-strong)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

  return (
    <SectionShell
      id="projects"
      sectionNumber="05"
      label="PROJECTS"
      heading={
        <>
          Selected work shipped to{' '}
          <em className="italic text-[var(--accent)]">real users.</em>
        </>
      }
    >
      <div className="space-y-8">
        {projects.map((project, index) => {
          const isReversed = index % 2 === 1;
          const visibleStack = project.stack.slice(0, 4);
          const extraCount = project.stack.length - visibleStack.length;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="surface-card group overflow-hidden rounded-[22px] p-5 sm:p-7"
            >
              <div
                className={`flex flex-col gap-7 lg:items-center ${
                  isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}
              >
                {/* Cover Image Side */}
                <div
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`View case study for ${project.title}`}
                  className="relative aspect-video w-full shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-input)] lg:w-[46%]"
                >
                  <img
                    src={project.coverImage}
                    alt={`${project.title} cover preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {project.year}
                  </span>
                </div>

                {/* Details Side */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-4xl font-normal leading-none text-[var(--accent)] sm:text-[2.75rem]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        • {project.role}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-normal leading-snug tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-[1.85rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="badge-pill rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-primary)]/90"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraCount > 0 && (
                        <span className="font-mono text-[11px] text-[var(--accent)]">
                          +{extraCount}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      style={{ boxShadow: 'var(--btn-primary-shadow)' }}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent-contrast)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] underline decoration-[var(--border-card)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                    >
                      DETAILS
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
