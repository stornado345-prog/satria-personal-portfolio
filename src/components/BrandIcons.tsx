import React from 'react';

interface IconProps {
  className?: string;
}

export const ToolBrandIcon: React.FC<{ iconKey: string; className?: string }> = ({
  iconKey,
  className = 'w-6 h-6',
}) => {
  switch (iconKey) {
    case 'kotlin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="kotlin-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0095D5" />
              <stop offset="50%" stopColor="#7F52FF" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <path fill="url(#kotlin-grad)" d="M2 2h20L12 12l10 10H2V2z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#0A101B"
            d="M10.7 17.6c0 1.4-.8 2.1-2.1 2.1-.9 0-1.5-.4-1.9-1l1.1-.7c.2.4.5.6.9.6.5 0 .8-.2.8-.9v-4.6h1.2v4.5zm2.4.7c.4.6.9 1 1.7 1 .7 0 1.2-.4 1.2-.9 0-.6-.4-.8-1.3-1.2l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.2 2.5-2.2 1.1 0 1.8.4 2.4 1.3l-1.1.7c-.3-.5-.7-.7-1.3-.7-.6 0-1 .3-1 .8 0 .5.4.8 1.2 1.1l.5.2c1.5.6 2.3 1.3 2.3 2.7 0 1.5-1.2 2.4-2.8 2.4-1.5 0-2.5-.7-3-1.7l1.3-.7z"
          />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`${className} text-[#00F5D4]`} aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M12 2L3.3 7v10L12 22l8.7-5V7L12 2zm0 2.3l6.7 3.8v7.8L12 19.7l-6.7-3.8V8.1L12 4.3z"
          />
          <path
            fill="#5FA04E"
            d="M10.4 15.2c0 .6-.4 1-1 1s-1-.4-1-1v-4.4c0-.6.4-1 1-1s1 .4 1 1v4.4zm4.8-1.4c0 1.4-1.1 2.4-2.6 2.4s-2.5-.9-2.5-2.3h1.7c0 .6.4 1 .9 1 .6 0 .9-.4.9-1.1v-3.5h1.6v3.5z"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#FFFFFF" d="M12 17.9l4-1.1.4-4.5H9.6l-.2-2.2h7.2l.2-2.1H7.1l.6 6.4h6.5l-.2 2.4-2 .6-2-.6-.1-1.3H7.8l.3 2.9 3.9 1.1z" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#FFFFFF" d="M7.3 8h9.4l-.2 2.1H9.7l.2 2.1h6.4l-.4 4.6-3.9 1.1-3.9-1.1-.3-2.9h2.1l.1 1.4 2 .5 2-.5.2-2.3H7.9L7.3 8z" />
        </svg>
      );
    case 'androidstudio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#3DDC84" strokeWidth="1.8" />
          <path d="M12 5.5v4.5m0 0l-4.5 8m4.5-8l4.5 8" stroke="#3DDC84" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="10" r="1.6" fill="#287BFF" />
        </svg>
      );
    case 'compose':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" stroke="#4285F4" strokeWidth="1.8" />
          <path d="M12 7l4.3 2.5v5L12 17l-4.3-2.5v-5L12 7z" fill="#3DDC84" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#007ACC"
            d="M17.6 2.3L9.3 10 4.6 6.4 2.7 7.4v9.2l1.9 1 4.7-3.6 8.3 7.7 3.7-1.7V4l-3.7-1.7zm0 4.6v10.2L12.1 12l5.5-5.1z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.84 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.16 14.46 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.84 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.16 9.46 12 7 12z"
          />
        </svg>
      );
    case 'framer':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#00F5D4" d="M5 3h14v6H12L5 3z" />
          <path fill="#287BFF" d="M5 9h7l7 6H5V9z" />
          <path fill="#8B5CF6" d="M5 15h7v6l-7-6z" />
        </svg>
      );
    case 'aistudio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"
            stroke="#287BFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill="#00F5D4" />
        </svg>
      );
    case 'hermes':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 13c4-5 10-7 16-7-2 4-5 7-10 8l6 4H7l-3-5z" stroke="#00F5D4" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 3A2.5 2.5 0 006 5.5 2.5 2.5 0 008.5 8H11V3H8.5z" />
          <path fill="#FF7262" d="M11 3v5h2.5a2.5 2.5 0 000-5H11z" />
          <path fill="#A259FF" d="M8.5 8A2.5 2.5 0 006 10.5 2.5 2.5 0 008.5 13H11V8H8.5z" />
          <path fill="#1ABCFE" d="M13.5 8a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
          <path fill="#0ACF83" d="M8.5 13A2.5 2.5 0 006 15.5 2.5 2.5 0 008.5 18a2.5 2.5 0 002.5-2.5V13H8.5z" />
        </svg>
      );
    case 'blender':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="13.5" cy="14" r="6" stroke="#EA7600" strokeWidth="2" />
          <circle cx="13.5" cy="14" r="2.2" fill="#265787" />
          <path d="M5 10l6-5m-7 9h4m0-4l5.5-4.5" stroke="#EA7600" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'unity':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={`${className} text-[#F5F7FA]`} aria-hidden="true">
          <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" />
          <path d="M12 12l8-4.9M12 12v9.5M12 12L4 7.1" />
        </svg>
      );
    case 'premiere':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#1F003D" stroke="#9999FF" strokeWidth="1.6" />
          <text x="12" y="15.5" textAnchor="middle" fill="#9999FF" fontSize="10" fontWeight="700" fontFamily="sans-serif">
            Pr
          </text>
        </svg>
      );
    case 'capcut':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#F5F7FA" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M4 7l16 10M4 17L20 7" strokeLinecap="round" />
          <rect x="3" y="4" width="18" height="16" rx="3" strokeOpacity="0.45" />
        </svg>
      );
    case 'photoshop':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#001E36" stroke="#31A8FF" strokeWidth="1.6" />
          <text x="12" y="15.5" textAnchor="middle" fill="#31A8FF" fontSize="10" fontWeight="700" fontFamily="sans-serif">
            Ps
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`${className} text-[#00F5D4]`} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 12h6M12 9v6" />
        </svg>
      );
  }
};

export const GitHubIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M21.582 7.186a2.506 2.506 0 00-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418c-.86.23-1.538.908-1.768 1.768C2 8.746 2 12 2 12s0 3.254.418 4.814c.23.86.908 1.538 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.506 2.506 0 001.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814zM10 15.464V8.536L16 12l-6 3.464z" />
  </svg>
);
