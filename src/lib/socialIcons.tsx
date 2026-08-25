// Lightweight inline SVG brand icons.
// (lucide-react removed all brand/social icons in recent versions, so we
// keep small dependency-free SVGs here instead of pulling in another package.)

type IconProps = { className?: string };

export const FacebookIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
  </svg>
);

export const InstagramIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const TwitterIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.9 2H22l-7.6 8.7L23 22h-6.9l-5.4-6.7L4.5 22H1.3l8.1-9.3L1 2h7l4.9 6.1L18.9 2Zm-1.2 18h1.9L7.4 4h-2l12.3 16Z" />
  </svg>
);

export const SnapchatIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2c3 0 4.9 2.2 5 5.1 0 1 0 1.9-.1 2.6.4.2.9.3 1.4.3.5 0 .9.4.9.9 0 .4-.2.7-.6.9-.1.1-1.1.6-1.6.8.1.6.5 1.1 1.4 1.5.3.1.5.4.5.7 0 .1 0 .2-.1.3-.3.7-1.6 1.1-2.7 1.3-.1.3-.2.6-.3.9-.1.4-.5.6-1 .5-.3-.1-.7-.1-1.2-.1-.7 0-1.2.2-1.7.5-.6.4-1.2.7-1.9.7s-1.3-.3-1.9-.7c-.5-.3-1-.5-1.7-.5-.5 0-.9.1-1.2.1-.5.1-.9-.1-1-.5-.1-.3-.2-.6-.3-.9-1.1-.2-2.4-.6-2.7-1.3 0-.1-.1-.2-.1-.3 0-.3.2-.6.5-.7.9-.4 1.3-.9 1.4-1.5-.5-.2-1.5-.7-1.6-.8-.4-.2-.6-.5-.6-.9 0-.5.4-.9.9-.9.5 0 1-.1 1.4-.3-.1-.7-.1-1.6-.1-2.6C7.1 4.2 9 2 12 2Z" />
  </svg>
);

export const TikTokIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16.6 2h-3.2v13.4a2.6 2.6 0 1 1-2.6-2.6c.2 0 .5 0 .7.1V9.6a5.9 5.9 0 1 0 5.1 5.8V8.3c1.2.9 2.7 1.4 4.3 1.4V6.5c-2.4 0-4.3-2-4.3-4.5Z" />
  </svg>
);

export const YoutubeIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23 12s0-3.2-.4-4.7a3 3 0 0 0-2.1-2.1C18.9 4.8 12 4.8 12 4.8s-6.9 0-8.5.4a3 3 0 0 0-2.1 2.1C1 8.8 1 12 1 12s0 3.2.4 4.7a3 3 0 0 0 2.1 2.1c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a3 3 0 0 0 2.1-2.1C23 15.2 23 12 23 12ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z" />
  </svg>
);
