import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCE_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';

interface ExperienceSectionProps {
  onSelectCertificate: (certificateId: string) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onSelectCertificate }) => {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-white/[0.06] bg-[#0A101B]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          key={`exp-title-${language}`}
          initial={shouldReduceMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-[#00F5D4]">
            {t.experience.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
            {t.experience.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
            {t.experience.subheading}
          </p>
        </motion.div>

        <div className="relative mt-12 space-y-8">
          <div
            className="absolute top-6 bottom-6 left-4 hidden w-px bg-gradient-to-b from-[#00F5D4]/60 via-[#287BFF]/40 to-transparent md:block"
            aria-hidden="true"
          />

          {EXPERIENCE_META.map((exp, idx) => {
            const copy = t.experience.items[exp.id];
            return (
              <motion.article
                key={exp.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative md:pl-12"
              >
                <div
                  className="absolute top-7 left-[9px] hidden h-3.5 w-3.5 items-center justify-center rounded-full border border-[#00F5D4] bg-[#05070D] md:flex"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00F5D4]" />
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0D1522] p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#00F5D4]">
                        <span>{copy.period}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#9AA8B8]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.location}</span>
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F7FA]">
                        {exp.company}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#287BFF]">
                        <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{copy.role}</span>
                      </p>
                    </div>

                    {exp.certificateId && (
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(exp.certificateId!)}
                        className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-white/12 bg-[#0A101B] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
                      >
                        <Award className="h-4 w-4 text-[#00F5D4]" />
                        <span>{t.experience.viewCertificateButton}</span>
                      </button>
                    )}
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {copy.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F7FA]/85"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F5D4]/75"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
