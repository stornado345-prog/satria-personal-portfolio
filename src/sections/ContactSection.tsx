import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { TranslationSchema } from '../i18n/translations/en';
import { useLanguage } from '../i18n/useLanguage';
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from '../components/BrandIcons';

type ValidationKey = keyof TranslationSchema['contact']['validation'];

interface FormErrorKeys {
  name?: ValidationKey;
  email?: ValidationKey;
  subject?: ValidationKey;
  message?: ValidationKey;
}

export const ContactSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errorKeys, setErrorKeys] = useState<FormErrorKeys>({});
  const [draftOpened, setDraftOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const selectedTopic = t.contact.topics[topicIndex] ?? t.contact.topics[0];

  const validate = (): FormErrorKeys => {
    const nextErrors: FormErrorKeys = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'nameRequired';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'emailInvalid';
    }
    if (!selectedTopic.trim()) {
      nextErrors.subject = 'topicRequired';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'messageTooShort';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrorKeys(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const mailSubject = `[Portfolio Inquiry] ${selectedTopic} — ${name.trim()}`;
    const mailBody = `${t.contact.mailtoGreeting}\n\n${t.contact.mailtoFields.name}: ${name.trim()}\n${t.contact.mailtoFields.replyEmail}: ${email.trim()}\n${t.contact.mailtoFields.topic}: ${selectedTopic}\n\n${t.contact.mailtoFields.message}:\n${message.trim()}`;
    const mailtoHref = `mailto:${PROFILE_META.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoHref;
    setDraftOpened(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <motion.div
            key={`contact-left-${language}`}
            initial={shouldReduceMotion ? false : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#00F5D4]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9AA8B8] sm:text-base">
                {t.contact.subheading}
              </p>

              {/* Email Card */}
              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0D1522] p-5">
                <div className="text-xs font-mono text-[#9AA8B8]">{t.contact.directEmailLabel}</div>
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="mt-1.5 block break-all font-display text-lg font-semibold text-[#F5F7FA] transition-colors hover:text-[#00F5D4]"
                >
                  {PROFILE_META.email}
                </a>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PROFILE_META.email}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#00F5D4] px-4 py-2 text-xs font-semibold text-[#05070D] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{t.contact.sendEmailCta}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/12 bg-[#0A101B] px-3.5 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/40 whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#00F5D4]" />
                        <span>{t.contact.copiedCta}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.contact.copyAddressCta}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Verified Social Profiles */}
              <div className="mt-6 space-y-3">
                <a
                  href={PROFILE_META.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0D1522] px-4 py-3.5 text-sm text-[#F5F7FA] transition-colors hover:border-[#00F5D4]/40"
                >
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4 text-[#00F5D4]" />
                    <span className="font-medium">GitHub</span>
                  </span>
                  <span className="text-xs font-mono text-[#9AA8B8]">stornado345-prog</span>
                </a>

                <a
                  href={PROFILE_META.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0D1522] px-4 py-3.5 text-sm text-[#F5F7FA] transition-colors hover:border-[#287BFF]/40"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-[#287BFF]" />
                    <span className="font-medium">LinkedIn</span>
                  </span>
                  <span className="text-xs font-mono text-[#9AA8B8]">satria-tornado</span>
                </a>

                <a
                  href={PROFILE_META.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0D1522] px-4 py-3.5 text-sm text-[#F5F7FA] transition-colors hover:border-[#8B5CF6]/40"
                >
                  <span className="flex items-center gap-3">
                    <YouTubeIcon className="h-4 w-4 text-[#8B5CF6]" />
                    <span className="font-medium">YouTube</span>
                  </span>
                  <span className="text-xs font-mono text-[#9AA8B8]">@st.portofolio</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-[#9AA8B8]">
              <MapPin className="h-4 w-4 text-[#00F5D4]" aria-hidden="true" />
              <span>{t.contact.locationNote}</span>
            </div>
          </motion.div>

          {/* Right Validated Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-white/[0.08] bg-[#0D1522] p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
              {t.contact.formHeading}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9AA8B8]">
              {t.contact.formSubheadingPrefix}{' '}
              <span className="text-[#F5F7FA]">{PROFILE_META.email}</span>{' '}
              {t.contact.formSubheadingSuffix}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#F5F7FA]">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorKeys.name) setErrorKeys((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.contact.namePlaceholder}
                    className="mt-2 block w-full rounded-xl border border-white/12 bg-[#0A101B] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9AA8B8]/50 focus:border-[#00F5D4] focus:outline-none"
                  />
                  {errorKeys.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {t.contact.validation[errorKeys.name]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F5F7FA]"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorKeys.email) setErrorKeys((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={t.contact.emailPlaceholder}
                    className="mt-2 block w-full rounded-xl border border-white/12 bg-[#0A101B] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9AA8B8]/50 focus:border-[#00F5D4] focus:outline-none"
                  />
                  {errorKeys.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {t.contact.validation[errorKeys.email]}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#F5F7FA]"
                >
                  {t.contact.topicLabel}
                </label>
                <select
                  id="contact-subject"
                  value={topicIndex}
                  onChange={(e) => setTopicIndex(Number(e.target.value))}
                  className="mt-2 block w-full rounded-xl border border-white/12 bg-[#0A101B] px-4 py-3 text-sm text-[#F5F7FA] focus:border-[#00F5D4] focus:outline-none"
                >
                  {t.contact.topics.map((topicLabel, idx) => (
                    <option key={idx} value={idx}>
                      {topicLabel}
                    </option>
                  ))}
                </select>
                {errorKeys.subject && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {t.contact.validation[errorKeys.subject]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F5F7FA]"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errorKeys.message) {
                      setErrorKeys((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder={t.contact.messagePlaceholder}
                  className="mt-2 block w-full resize-y rounded-xl border border-white/12 bg-[#0A101B] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#9AA8B8]/50 focus:border-[#00F5D4] focus:outline-none"
                />
                {errorKeys.message && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {t.contact.validation[errorKeys.message]}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#00F5D4] px-6 py-3 text-sm font-semibold text-[#05070D] transition-all hover:bg-[#33fae0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.contact.submitButton}</span>
                </button>

                <span className="text-xs text-[#9AA8B8]">{t.contact.noServerNote}</span>
              </div>

              {draftOpened && (
                <div
                  role="status"
                  className="rounded-xl border border-[#00F5D4]/30 bg-[#00F5D4]/10 p-4 text-xs leading-relaxed text-[#F5F7FA]"
                >
                  {t.contact.draftNoticePrefix}{' '}
                  <span className="font-semibold text-[#00F5D4]">{PROFILE_META.email}</span>.{' '}
                  {t.contact.draftNoticeSuffix}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
