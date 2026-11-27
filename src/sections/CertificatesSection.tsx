import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Eye, FileText, GraduationCap } from 'lucide-react';
import { CERTIFICATES_META, PROFILE_META } from '../data/portfolioData';
import { CertificateCategoryId } from '../i18n/translations/en';
import { useLanguage } from '../i18n/useLanguage';

interface CertificatesSectionProps {
  onSelectCertificate: (certificateId: string) => void;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  onSelectCertificate,
}) => {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CertificateCategoryId>('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredCertificates = useMemo(() => {
    if (activeFilter === 'all') return CERTIFICATES_META;
    return CERTIFICATES_META.filter((c) => c.categoryId === activeFilter);
  }, [activeFilter]);

  return (
    <section id="certificates" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            key={`cert-head-${language}`}
            initial={shouldReduceMotion ? false : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-[#00F5D4]">
              {t.certificates.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
              {t.certificates.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
              {t.certificates.subheading}
            </p>
          </motion.div>

          <a
            href={PROFILE_META.certificatesPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-white/12 bg-[#0D1522] px-4 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4] whitespace-nowrap shrink-0 lg:self-auto"
          >
            <FileText className="h-4 w-4 text-[#00F5D4]" />
            <span>{t.certificates.openBundleCta}</span>
          </a>
        </div>

        {/* Education Highlight */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1522] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#287BFF]/15 text-[#287BFF]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#287BFF]">
                {t.certificates.formalEducationLabel}
              </div>
              <h3 className="mt-0.5 font-display text-lg font-semibold text-[#F5F7FA]">
                {PROFILE_META.educationSchool}
              </h3>
              <p className="mt-1 text-sm text-[#9AA8B8]">{t.about.educationLocation}</p>
            </div>
          </div>

          <div className="text-xs font-mono text-[#9AA8B8] tabular-nums">
            {CERTIFICATES_META.length} {t.certificates.credentialsIndexedSuffix}
          </div>
        </div>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label={t.certificates.filterAriaLabel}
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4"
        >
          {t.certificates.categories.map((category) => {
            const isActive = activeFilter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] ${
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

        {/* Certificate Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCertificates.map((cert, idx) => {
            const copy = t.certificates.items[cert.id];
            return (
              <motion.article
                key={cert.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1522] transition-colors duration-200 hover:border-[#00F5D4]/40"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert.id)}
                    aria-label={`${t.certificates.previewAriaPrefix} ${copy.title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00F5D4]"
                  >
                    <img
                      src={cert.imagePath}
                      alt={`${copy.title} — ${copy.provider}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  </button>

                  <div className="p-5">
                    <div className="text-xs font-mono text-[#00F5D4]">
                      {copy.provider} · {copy.completionDate}
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#F5F7FA]">
                      {copy.title}
                    </h3>
                    {(copy.instructor || copy.duration) && (
                      <p className="mt-2 text-xs text-[#9AA8B8]">
                        {[copy.instructor, copy.duration].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t border-white/[0.08] px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert.id)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-white/12 bg-[#0A101B] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/50 hover:text-[#00F5D4] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{t.certificates.viewButton}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
