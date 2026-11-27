import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { useLanguage } from '../i18n/useLanguage';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'expertise', label: t.nav.expertise },
    { id: 'projects', label: t.nav.projects },
    { id: 'experience', label: t.nav.experience },
    { id: 'certificates', label: t.nav.certificates },
  ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'expertise',
      'projects',
      'experience',
      'certificates',
      'services',
      'contact',
    ];

    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollMarker = window.scrollY + 140;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      if (current === 'services') current = 'certificates';
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#05070D]/88 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#05070D]/55 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#00F5D4] via-[#287BFF] to-[#8B5CF6]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-semibold tracking-tight text-[#F5F7FA] transition-colors hover:text-[#00F5D4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] rounded-md px-1 py-1"
        >
          {PROFILE_META.name}
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label={t.nav.ariaPrimary} className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] rounded-md px-1 ${
                  isActive ? 'text-[#F5F7FA]' : 'text-[#9AA8B8] hover:text-[#F5F7FA]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute bottom-0.5 left-1 right-1 h-[2px] rounded-full bg-[#00F5D4]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Contact Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <LanguageSwitcher variant="desktop" layoutIdPrefix="desktop-lang" />
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] ${
              activeSection === 'contact'
                ? 'bg-[#00F5D4] text-[#05070D]'
                : 'bg-[#00F5D4]/12 text-[#00F5D4] border border-[#00F5D4]/35 hover:bg-[#00F5D4] hover:text-[#05070D]'
            }`}
          >
            {t.nav.contact}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#0D1522] text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/40 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t.nav.ariaMobile}
            className="border-t border-white/[0.08] bg-[#0A101B]/96 backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {[...navLinks, { id: 'contact', label: t.nav.contact }].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#00F5D4]/12 text-[#00F5D4]'
                        : 'text-[#9AA8B8] hover:bg-white/[0.04] hover:text-[#F5F7FA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-mono text-[#00F5D4]">{t.nav.activeBadge}</span>
                    )}
                  </a>
                );
              })}

              <div className="mt-2 flex items-center justify-between border-t border-white/[0.08] pt-3 px-1">
                <span className="text-xs font-medium text-[#9AA8B8]">
                  {t.languageSwitcher.mobileLabel}
                </span>
                <LanguageSwitcher variant="mobile" layoutIdPrefix="mobile-lang" />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
