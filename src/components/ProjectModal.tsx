import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Download, ExternalLink, Layers, X } from 'lucide-react';
import { PROJECTS_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';
import { GitHubIcon } from './BrandIcons';

interface ProjectModalProps {
  projectId: string | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ projectId, onClose }) => {
  const { t } = useLanguage();
  const projectMeta = projectId ? PROJECTS_META.find((p) => p.id === projectId) ?? null : null;
  const projectCopy = projectMeta ? t.projects.items[projectMeta.id] : null;

  useEffect(() => {
    if (!projectMeta) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [projectMeta, onClose]);

  return (
    <AnimatePresence>
      {projectMeta && projectCopy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070D]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0D1522] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="text-xs font-mono text-[#00F5D4]">
                  {projectCopy.categoryLabel}
                  {projectMeta.releaseTag
                    ? ` · ${t.projects.modal.releaseLabel} ${projectMeta.releaseTag}`
                    : ` · ${t.projects.modal.sourceRepositoryLabel}`}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA]"
                >
                  {projectMeta.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.closeAriaLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0A101B] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/40 hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {projectMeta.coverImage && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A101B]">
                  <img
                    src={projectMeta.coverImage}
                    alt={`${projectMeta.title} — ${projectCopy.categoryLabel}`}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9AA8B8]">
                  {t.projects.modal.overviewHeading}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]/90 sm:text-base">
                  {projectCopy.description}
                </p>
              </div>

              {/* Verified Highlights */}
              <div className="grid grid-cols-3 gap-3 border-y border-white/[0.08] py-4">
                {projectCopy.highlights.map((item) => (
                  <div key={item.label}>
                    <div className="text-xs text-[#9AA8B8]">{item.label}</div>
                    <div className="mt-0.5 text-sm font-semibold text-[#F5F7FA] tabular-nums">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9AA8B8]">
                  {t.projects.modal.featuresHeading}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {projectCopy.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-[#F5F7FA]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00F5D4]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9AA8B8]">
                  {t.projects.modal.architectureHeading}
                </h4>
                <div className="mt-2 flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#0A101B] p-3.5 text-sm text-[#9AA8B8]">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#287BFF]" />
                  <span>{projectCopy.architectureNote}</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#9AA8B8]">
                  <span className="font-semibold text-[#F5F7FA]">
                    {t.projects.modal.technologiesPrefix}
                  </span>{' '}
                  {projectMeta.techStack.join(' · ')}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#05070D]/70 p-3.5 text-xs text-[#9AA8B8]">
                {projectCopy.screenshotNote}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={projectMeta.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0A101B] px-4 py-2 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4] whitespace-nowrap shrink-0"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{t.projects.modal.repoButton}</span>
                </a>

                {projectMeta.releaseUrl && (
                  <a
                    href={projectMeta.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00F5D4] px-4 py-2 text-sm font-semibold text-[#05070D] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {t.projects.modal.releasePrefix} {projectMeta.releaseTag}
                      {projectMeta.releaseArtifact ? ` (${projectMeta.releaseArtifact})` : ''}
                    </span>
                  </a>
                )}

                {projectMeta.liveDemoUrl && (
                  <a
                    href={projectMeta.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#287BFF] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{t.projects.modal.liveDemoButton}</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
