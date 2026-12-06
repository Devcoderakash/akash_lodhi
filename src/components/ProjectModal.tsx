import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { GitHubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [failedPreviewUrl, setFailedPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const root = dialogRef.current;
      if (!root) return;

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [project, onClose]);

  const showPreview =
    Boolean(project?.previewImageUrl) && project?.previewImageUrl !== failedPreviewUrl;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/40 p-3 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-overview"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90dvh] w-full max-w-[720px] overflow-y-auto overscroll-contain rounded-t-[24px] border border-border bg-background shadow-[0_32px_80px_-32px_rgba(0,0,0,0.4)] sm:rounded-[24px]"
          >
            <div className="p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        project.status === 'Active Build'
                          ? 'bg-accent'
                          : 'border border-muted'
                      }`}
                    />
                    {project.status}
                  </span>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <h2
                id="project-modal-title"
                className="mt-7 text-balance text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-[1.02] tracking-[-0.04em]"
              >
                {project.title}
              </h2>

              <p
                id="project-modal-overview"
                className="mt-3 max-w-[44rem] text-[15px] leading-relaxed text-muted"
              >
                {project.overview}
              </p>

              {showPreview && project.previewImageUrl ? (
                <div className="mt-7 overflow-hidden rounded-[14px] border border-border bg-muted-surface">
                  <img
                    src={project.previewImageUrl}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailedPreviewUrl(project.previewImageUrl ?? null)}
                    className="max-h-[360px] w-full object-contain"
                  />
                </div>
              ) : null}

              {project.screenshots.length > 0 ? (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {project.screenshots.map((src, index) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${project.title} screenshot ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-[14px] border border-border object-cover"
                    />
                  ))}
                </div>
              ) : null}

              <div className="mt-7 grid gap-px overflow-hidden rounded-[14px] border border-border bg-border sm:grid-cols-2">
                <div className="bg-background p-5">
                  <p className="label">The problem</p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                    {project.problemSolved}
                  </p>
                </div>
                <div className="bg-background p-5">
                  <p className="label">Solution &amp; contribution</p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                    {project.myContribution}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <p className="label">Technologies used</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-muted-surface px-3 py-1.5 text-[11px] font-medium leading-none text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveDemoUrl || project.githubUrl ? (
                <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                      >
                        Live demo
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline min-h-11"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        GitHub repository
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                  <p className="font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted">
                    Links open in a new tab.
                  </p>
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
