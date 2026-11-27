import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/useLanguage';
import { ToolBrandIcon } from '../components/BrandIcons';

export const TechStackSection: React.FC = () => {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="tech-stack"
      className="relative z-10 border-t border-white/[0.06] bg-[#0A101B]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          key={`stack-head-${language}`}
          initial={shouldReduceMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-[#287BFF]">
            {t.techStack.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
            {t.techStack.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
            {t.techStack.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.techStack.categories.map((group, groupIdx) => (
            <motion.div
              key={`${groupIdx}-${group.category}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: (groupIdx % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-white/[0.08] bg-[#0D1522] p-6"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00F5D4]">
                {group.category}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {group.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-[#0A101B] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00F5D4]/35"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#05070D]">
                      <ToolBrandIcon iconKey={tool.iconKey} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#F5F7FA] transition-colors group-hover:text-[#00F5D4]">
                        {tool.name}
                      </div>
                      <div className="truncate text-xs text-[#9AA8B8]">{tool.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
