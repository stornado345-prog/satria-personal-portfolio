import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, X } from 'lucide-react';
import { CERTIFICATES_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';

interface CertificateModalProps {
  certificateId: string | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificateId, onClose }) => {
  const { t } = useLanguage();
  const certMeta = certificateId
    ? CERTIFICATES_META.find((c) => c.id === certificateId) ?? null
    : null;
  const certCopy = certMeta ? t.certificates.items[certMeta.id] : null;

  useEffect(() => {
    if (!certMeta) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certMeta, onClose]);

  return (
    <AnimatePresence>
      {certMeta && certCopy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070D]/90 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0D1522] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs font-mono text-[#00F5D4]">
                  {certCopy.provider} · {certCopy.completionDate}
                  {certCopy.duration ? ` · ${certCopy.duration}` : ''}
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-1 font-display text-lg font-semibold text-[#F5F7FA] sm:text-xl"
                >
                  {certCopy.title}
                </h3>
                {certCopy.instructor && (
                  <p className="mt-0.5 text-xs text-[#9AA8B8]">
                    {t.certificates.modal.instructorPrefix} {certCopy.instructor}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.certificates.modal.closeAriaLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0A101B] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/40 hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-white">
              <img
                src={certMeta.imagePath}
                alt={`${certCopy.title} — ${certCopy.provider}`}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#9AA8B8]">{t.certificates.modal.verifiedNote}</span>
              <a
                href={certMeta.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/12 bg-[#0A101B] px-4 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/40 hover:text-[#00F5D4] whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" />
                <span>{t.certificates.modal.openBundleCta}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
