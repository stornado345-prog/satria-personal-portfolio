import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from '../components/BrandIcons';

export const HeroSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitError, setPortraitError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % t.hero.animatedRoles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, t.hero.animatedRoles.length]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Hierarchy */}
        <motion.div
          key={`hero-copy-${language}`}
          initial={shouldReduceMotion ? false : { opacity: 0.35, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#9AA8B8]">
            <span className="inline-flex items-center gap-1.5 text-[#00F5D4]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.hero.location}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.hero.availability}</span>
          </div>

          <p className="mt-4 font-display text-base font-medium tracking-wide text-[#9AA8B8] sm:text-lg">
            {PROFILE_META.name} — {t.hero.roleSummary}
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {t.hero.headline}
          </h1>

          <p className="mt-3 font-display text-xl font-medium tracking-tight text-[#00F5D4] sm:text-2xl">
            {t.hero.secondaryHeadline}
          </p>

          {/* Animated Role Line */}
          <div className="mt-4 flex min-h-[28px] items-center gap-2.5 text-sm font-mono text-[#287BFF]">
            <span className="text-[#9AA8B8]">{t.hero.focusLabel}</span>
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${language}-${t.hero.animatedRoles[roleIndex % t.hero.animatedRoles.length]}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block text-[#F5F7FA]"
                >
                  {t.hero.animatedRoles[roleIndex % t.hero.animatedRoles.length]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9AA8B8]">
            {t.hero.shortIntro}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#00F5D4] px-6 py-3 text-sm font-semibold text-[#05070D] transition-all duration-200 hover:bg-[#33fae0] hover:shadow-[0_0_24px_rgba(0,245,212,0.28)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070D]"
            >
              <span>{t.hero.exploreCta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D1522] px-6 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors duration-200 hover:border-[#287BFF]/70 hover:bg-[#0D1522]/80 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287BFF]"
            >
              <span>{t.hero.contactCta}</span>
            </button>

            <a
              href={PROFILE_META.cvPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/[0.08] px-4 py-3 text-sm font-medium text-[#9AA8B8] transition-colors hover:border-white/20 hover:text-[#F5F7FA] whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4 text-[#00F5D4]" />
              <span>{t.hero.viewCvCta}</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3 border-t border-white/[0.08] pt-6">
            <span className="text-xs font-medium text-[#9AA8B8]">{t.hero.connectLabel}</span>
            <a
              href={PROFILE_META.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub — stornado345-prog"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1522] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_META.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn — Satria Tornado"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1522] text-[#9AA8B8] transition-colors hover:border-[#287BFF]/50 hover:text-[#287BFF]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_META.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube — @st.portofolio"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1522] text-[#9AA8B8] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#8B5CF6]"
            >
              <YouTubeIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE_META.email}`}
              aria-label={`Email — ${PROFILE_META.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1522] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Satria Tornado Actual Portrait */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-stretch lg:col-span-5"
        >
          {!shouldReduceMotion && (
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 rounded-2xl border border-[#00F5D4]/25"
              aria-hidden="true"
            />
          )}

          <div className="relative flex w-full flex-col justify-between rounded-2xl border border-white/12 bg-[#0D1522] p-3 shadow-2xl">
            <div className="relative flex-1 overflow-hidden rounded-xl bg-gradient-to-b from-[#F4F6F9] to-[#DCE3EC]">
              {!portraitError ? (
                <img
                  src={PROFILE_META.portraitPath}
                  alt={t.hero.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="h-full min-h-[360px] w-full object-cover object-top lg:min-h-[440px]"
                />
              ) : (
                <div className="flex min-h-[360px] w-full flex-col items-center justify-center bg-[#0A101B] p-6 text-center lg:min-h-[440px]">
                  <span className="font-display text-3xl font-bold text-[#00F5D4]">ST</span>
                  <span className="mt-2 text-sm text-[#9AA8B8]">{PROFILE_META.name}</span>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between px-1.5 py-1 text-xs">
              <div>
                <div className="font-display font-semibold text-[#F5F7FA]">{PROFILE_META.name}</div>
                <div className="text-[#9AA8B8]">{t.hero.portraitCaptionSub}</div>
              </div>
              <span className="font-mono text-[11px] text-[#00F5D4]">ID / MY</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-width Specialization Summary Strip */}
      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
        {t.hero.summaryStrip.map((item) => (
          <div key={item.kicker} className="bg-[#0A101B] px-5 py-4">
            <div className="text-xs font-mono text-[#00F5D4]">{item.kicker}</div>
            <div className="mt-1 font-display text-sm font-semibold text-[#F5F7FA]">{item.title}</div>
            <div className="mt-0.5 text-xs text-[#9AA8B8]">{item.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
