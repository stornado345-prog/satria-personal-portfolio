import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Box, Download, ExternalLink, Globe, Layers, Smartphone } from 'lucide-react';
import { PROFILE_META, ProjectMeta, PROJECTS_META } from '../data/portfolioData';
import { ProjectCategoryId } from '../i18n/translations/en';
import { useLanguage } from '../i18n/useLanguage';
import { GitHubIcon, YouTubeIcon } from '../components/BrandIcons';

interface ProjectsSectionProps {
  onSelectProject: (projectId: string) => void;
}

const CategoryVisualHeader: React.FC<{ project: ProjectMeta }> = ({ project }) => {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const copy = t.projects.items[project.id];
  const isAndroid = project.categoryId === 'android';
  const isAR = project.categoryId === 'unity-ar-vr';

  const Icon = isAndroid ? Smartphone : isAR ? Box : Globe;
  const accentColor = isAndroid
    ? 'text-[#00F5D4]'
    : isAR
      ? 'text-[#8B5CF6]'
      : 'text-[#287BFF]';

  if (project.coverImage && !imgError) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0A101B]">
        <img
          src={project.coverImage}
          alt={`${project.title} — ${copy.categoryLabel}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#05070D]/80 via-[#05070D]/30 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono">
          <span className="text-[#F5F7FA] drop-shadow">{copy.categoryLabel}</span>
          <span className="text-[#00F5D4] drop-shadow">
            {project.releaseTag
              ? `${t.projects.releaseLabel} ${project.releaseTag}`
              : project.liveDemoUrl
                ? t.projects.liveDemoButton
                : 'GitHub'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#0A101B] via-[#0D1522] to-[#070B14] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#05070D]">
            <Icon className={`h-4 w-4 ${accentColor}`} aria-hidden="true" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-[#9AA8B8]">{copy.categoryLabel}</div>
            <div className="text-xs font-medium text-[#F5F7FA]">
              {project.releaseTag
                ? `${t.projects.releaseLabel} ${project.releaseTag}`
                : project.liveDemoUrl
                  ? t.projects.liveDemoBadge
                  : t.projects.repoBadge}
            </div>
          </div>
        </div>

        <Layers className="h-4 w-4 text-white/20" aria-hidden="true" />
      </div>

      {/* Architectural Metadata Grid */}
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3">
        {copy.highlights.map((h) => (
          <div key={h.label}>
            <div className="text-[10px] uppercase tracking-wider text-[#9AA8B8]">{h.label}</div>
            <div className="mt-0.5 truncate text-xs font-semibold text-[#F5F7FA] tabular-nums">
              {h.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS_META;
    return PROJECTS_META.filter((p) => p.categoryId === activeCategory);
  }, [activeCategory]);

  const missingNotice =
    activeCategory === '3d-art' ||
    activeCategory === 'unity-ar-vr' ||
    activeCategory === 'web-3d'
      ? t.projects.missingNotices[activeCategory]
      : null;

  return (
    <section id="projects" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            key={`proj-head-${language}`}
            initial={shouldReduceMotion ? false : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-[#00F5D4]">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
              {t.projects.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
              {t.projects.subheading}
            </p>
          </motion.div>

          <a
            href={PROFILE_META.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-white/12 bg-[#0D1522] px-4 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4] whitespace-nowrap shrink-0 lg:self-auto"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>{t.projects.githubAllCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.projects.filterAriaLabel}
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4"
        >
          {t.projects.categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] ${
                  isActive
                    ? 'bg-[#00F5D4] text-[#05070D] font-semibold'
                    : 'border border-white/[0.08] bg-[#0D1522] text-[#9AA8B8] hover:border-white/20 hover:text-[#F5F7FA]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Placeholder Notice for 3D Art & Web 3D */}
        {missingNotice ? (
          <motion.div
            key={`${activeCategory}-${language}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-10 rounded-2xl border border-dashed border-white/15 bg-[#0D1522]/75 p-8 sm:p-10"
          >
            <p className="text-xs font-mono text-[#8B5CF6]">{missingNotice.context}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F7FA]">
              {missingNotice.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
              {missingNotice.message}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE_META.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00F5D4] px-4 py-2 text-sm font-semibold text-[#05070D] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              >
                <YouTubeIcon className="h-4 w-4" />
                <span>{t.projects.youtubeChannelCta}</span>
              </a>
              <a
                href={PROFILE_META.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0A101B] px-4 py-2 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#287BFF]/50 hover:text-[#287BFF] whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t.projects.behanceCta}</span>
              </a>
              <a
                href="#experience"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-[#9AA8B8] transition-colors hover:text-[#F5F7FA] whitespace-nowrap shrink-0"
              >
                <span>{t.projects.studioExperienceCta}</span>
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.div
            layout={!shouldReduceMotion}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const copy = t.projects.items[project.id];
                return (
                  <motion.article
                    key={project.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -5, rotateX: 1, rotateY: -1, transition: { duration: 0.18 } }
                    }
                    className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1522] p-5 transition-colors duration-200 hover:border-[#00F5D4]/40"
                  >
                    <div>
                      <CategoryVisualHeader project={project} />

                      <h3 className="mt-5 font-display text-xl font-semibold text-[#F5F7FA] transition-colors group-hover:text-[#00F5D4]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#9AA8B8]">{copy.summary}</p>

                      <p className="mt-4 text-xs leading-relaxed text-[#9AA8B8]/90">
                        <span className="font-semibold text-[#F5F7FA]">
                          {t.projects.stackPrefix}
                        </span>{' '}
                        {project.techStack.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:bg-[#00F5D4] hover:text-[#05070D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
                      >
                        <span>{t.projects.detailsButton}</span>
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.projects.modal.repoButton} — ${project.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A101B] px-3 py-2 text-xs font-medium text-[#9AA8B8] transition-colors hover:border-white/25 hover:text-[#F5F7FA] whitespace-nowrap shrink-0"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{t.projects.repoButton}</span>
                      </a>

                      {project.releaseUrl && (
                        <a
                          href={project.releaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#00F5D4]/35 bg-[#00F5D4]/10 px-3 py-2 text-xs font-semibold text-[#00F5D4] transition-colors hover:bg-[#00F5D4] hover:text-[#05070D] whitespace-nowrap shrink-0"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>
                            {t.projects.releaseButtonPrefix} {project.releaseTag}
                          </span>
                        </a>
                      )}

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#287BFF]/40 bg-[#287BFF]/12 px-3 py-2 text-xs font-semibold text-[#287BFF] transition-colors hover:bg-[#287BFF] hover:text-white whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{t.projects.liveDemoButton}</span>
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
