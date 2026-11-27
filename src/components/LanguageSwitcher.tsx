import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/useLanguage';
import { Language } from '../i18n/translations/en';

interface LanguageSwitcherProps {
  variant?: 'desktop' | 'mobile';
  layoutIdPrefix?: string;
}

const OPTIONS: { code: Language; label: string }[] = [
  { code: 'id', label: 'ID' },
  { code: 'en', label: 'EN' },
];

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'desktop',
  layoutIdPrefix = 'lang-pill',
}) => {
  const { language, setLanguage, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher.groupLabel}
      className={`inline-flex items-center rounded-lg border border-white/12 bg-[#0D1522] p-0.5 ${
        variant === 'mobile' ? 'h-10' : 'h-9'
      }`}
    >
      {OPTIONS.map((opt) => {
        const isActive = language === opt.code;
        const ariaLabel =
          opt.code === 'en' ? t.languageSwitcher.enLabel : t.languageSwitcher.idLabel;

        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            aria-pressed={isActive}
            aria-label={ariaLabel}
            className={`relative inline-flex items-center justify-center rounded-md font-mono text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] ${
              variant === 'mobile' ? 'min-h-[34px] px-3.5' : 'min-h-[30px] px-2.5'
            } ${isActive ? 'text-[#05070D]' : 'text-[#9AA8B8] hover:text-[#F5F7FA]'}`}
          >
            {isActive && (
              <motion.span
                layoutId={`${layoutIdPrefix}-active`}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-md bg-[#00F5D4] shadow-[0_0_12px_rgba(0,245,212,0.3)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
