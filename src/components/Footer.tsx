import React from 'react';
import { Mail } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from './BrandIcons';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#05070D]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="font-display text-base font-semibold text-[#F5F7FA]">
            {PROFILE_META.name}
          </div>
          <p className="mt-1 text-xs text-[#9AA8B8]">
            {t.hero.roleSummary} · {t.hero.location}
          </p>
        </div>

        <nav
          aria-label={t.footer.ariaNav}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9AA8B8]"
        >
          <a href="#about" className="hover:text-[#F5F7FA] transition-colors">
            {t.nav.about}
          </a>
          <a href="#expertise" className="hover:text-[#F5F7FA] transition-colors">
            {t.nav.expertise}
          </a>
          <a href="#projects" className="hover:text-[#F5F7FA] transition-colors">
            {t.nav.projects}
          </a>
          <a href="#experience" className="hover:text-[#F5F7FA] transition-colors">
            {t.nav.experience}
          </a>
          <a href="#certificates" className="hover:text-[#F5F7FA] transition-colors">
            {t.nav.certificates}
          </a>
          <a href="#contact" className="hover:text-[#F5F7FA] transition-colors">
            {t.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE_META.email}`}
            aria-label={`Email ${PROFILE_META.email}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A101B] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/40 hover:text-[#00F5D4]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_META.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A101B] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/40 hover:text-[#00F5D4]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_META.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A101B] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/40 hover:text-[#00F5D4]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_META.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A101B] text-[#9AA8B8] transition-colors hover:border-[#00F5D4]/40 hover:text-[#00F5D4]"
          >
            <YouTubeIcon className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/[0.05] py-4 text-center text-xs text-[#9AA8B8]/80">
        © {currentYear} {PROFILE_META.name}. {t.footer.rightsReserved}
      </div>
    </footer>
  );
};
