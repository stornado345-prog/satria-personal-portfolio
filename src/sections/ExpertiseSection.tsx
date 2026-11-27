import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Box, Globe, Smartphone } from 'lucide-react';
import { EXPERTISE_COVER_IMAGES } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';

const ACCENT_MAP = {
  cyan: {
    text: 'text-[#00F5D4]',
    borderHover: 'hover:border-[#00F5D4]/45',
    iconBg: 'bg-[#00F5D4]/10 text-[#00F5D4]',
    Icon: Smartphone,
  },
  blue: {
    text: 'text-[#287BFF]',
    borderHover: 'hover:border-[#287BFF]/45',
    iconBg: 'bg-[#287BFF]/10 text-[#287BFF]',
    Icon: Globe,
  },
  purple: {
    text: 'text-[#8B5CF6]',
    borderHover: 'hover:border-[#8B5CF6]/45',
    iconBg: 'bg-[#8B5CF6]/10 text-[#8B5CF6]',
    Icon: Box,
  },
};

export const ExpertiseSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="expertise" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          key={`exp-head-${language}`}
          initial={shouldReduceMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-[#00F5D4]">
            {t.expertise.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
            {t.expertise.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
            {t.expertise.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {t.expertise.categories.map((cat, idx) => {
            const style = ACCENT_MAP[cat.accent];
            const IconComponent = style.Icon;
            const coverSrc = EXPERTISE_COVER_IMAGES[cat.index];
            const showCover = Boolean(coverSrc && !failedCovers[cat.index]);

            return (
              <motion.article
                key={cat.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className={`group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1522] p-6 transition-colors duration-200 ${style.borderHover}`}
              >
                <div>
                  {showCover && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-white">
                      <img
                        src={coverSrc}
                        alt={cat.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCovers((prev) => ({ ...prev, [cat.index]: true }))
                        }
                        className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <span className={`font-mono text-xs font-semibold tabular-nums ${style.text}`}>
                      {cat.index}. {t.expertise.specializationTag}
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg}`}
                    >
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F5F7FA]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA8B8]">{cat.subtitle}</p>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <ul className="grid grid-cols-1 gap-y-2.5 gap-x-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-sm text-[#F5F7FA]/85"
                      >
                        <span className={`text-xs font-mono ${style.text}`} aria-hidden="true">
                          /
                        </span>
                        <span>{skill}</span>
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
