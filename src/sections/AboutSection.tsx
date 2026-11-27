import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FileText, GraduationCap, Languages } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';

export const AboutSection: React.FC = () => {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative z-10 border-t border-white/[0.06] bg-[#0A101B]/65 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          key={`about-${language}`}
          initial={shouldReduceMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Heading Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#00F5D4]">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
              {t.about.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9AA8B8]">{t.about.subheading}</p>

            <div className="mt-6">
              <a
                href={PROFILE_META.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/12 bg-[#0D1522] px-4 py-2.5 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4] whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4 text-[#00F5D4]" />
                <span>{t.about.cvCta}</span>
              </a>
            </div>
          </div>

          {/* Right Narrative & Background Column */}
          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-[#F5F7FA]/88">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#0D1522]/85 p-5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00F5D4]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>{t.about.educationLabel}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-[#F5F7FA]">
                  {PROFILE_META.educationSchool}
                </h3>
                <p className="mt-1 text-xs text-[#9AA8B8]">{t.about.educationLocation}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA8B8]">
                  {t.about.continuingEducation}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#0D1522]/85 p-5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#287BFF]">
                  <Languages className="h-4 w-4" aria-hidden="true" />
                  <span>{t.about.languagesLabel}</span>
                </div>
                <div className="mt-3 space-y-3">
                  {t.about.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <div className="text-sm font-semibold text-[#F5F7FA]">{lang.name}</div>
                      <div className="mt-0.5 text-xs text-[#9AA8B8]">{lang.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
