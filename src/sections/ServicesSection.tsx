import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';

export const ServicesSection: React.FC = () => {
  const { language, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative z-10 border-t border-white/[0.06] bg-[#0A101B]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          key={`serv-head-${language}`}
          initial={shouldReduceMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#287BFF]">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
              {t.services.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
              {t.services.subheading}
            </p>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, idx) => (
            <motion.div
              key={service.index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1522] p-6 transition-colors duration-200 hover:border-[#287BFF]/45"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#00F5D4] tabular-nums">
                  {service.index}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F5F7FA]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA8B8]">
                  {service.description}
                </p>
              </div>

              <p className="mt-5 border-t border-white/[0.07] pt-3.5 text-xs text-[#9AA8B8]">
                {service.deliverables.join(' · ')}
              </p>
            </motion.div>
          ))}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="flex flex-col justify-between rounded-2xl border border-[#00F5D4]/30 bg-gradient-to-br from-[#0D1522] via-[#0A1424] to-[#0D1522] p-6 sm:col-span-2 lg:col-span-2"
          >
            <div>
              <p className="text-xs font-mono text-[#00F5D4]">{t.services.ctaKicker}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">
                {t.services.ctaHeading}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9AA8B8]">
                {t.services.ctaDescription}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE_META.email}?subject=${encodeURIComponent(
                  t.services.emailSubject
                )}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#00F5D4] px-5 py-3 text-sm font-semibold text-[#05070D] transition-all hover:bg-[#33fae0] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" />
                <span>
                  {t.services.emailButtonPrefix} {PROFILE_META.email}
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-[#0A101B] px-5 py-3 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#287BFF]/50 whitespace-nowrap shrink-0"
              >
                <span>{t.services.formButton}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
