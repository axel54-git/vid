import { useState } from 'react';
import { PLATFORMS, type PlatformItem } from '../data/platforms';

function PlatformIcon({ id }: { id: string }) {
  switch (id) {
    case 'youtube':
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M10 15l5.19-3L10 9v6z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.361H7.332v3.209h2.753v8.196h3.312z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#25F4EE" d="M16.6 5.82s.51.5 1.4 0v-.02c-.9.5-1.4 0-1.4 0z" />
          <path
            fill="#25F4EE"
            d="M19.5 8.2c-1.3-.1-2.4-.7-3.2-1.6v6.4c0 3-2.4 5.4-5.4 5.4-1.2 0-2.3-.4-3.2-1.1.7.5 1.6.8 2.6.8 2.8 0 5-2.2 5-5V3.8h2.3c.5 1.8 1.9 3.2 3.7 3.6l-.3.8h-1.5v0z"
          />
          <path
            fill="#FE2C55"
            d="M10.9 18.4c-2.8 0-5-2.2-5-5 0-2.3 1.5-4.2 3.6-4.8v-2.4C5.6 6.8 3 10.1 3 14c0 3.9 3.1 7 7 7 2.4 0 4.6-1.2 5.9-3.1-.7.4-1.5.5-2.4.5h-2.6z"
          />
          <path
            fill="#FFFFFF"
            d="M16.3 6.6c.8.9 1.9 1.5 3.2 1.6v2.4c-1.8-.1-3.4-.9-4.5-2.1v6.5c0 2.8-2.2 5-5 5-1 0-1.9-.3-2.6-.8 1.1 1.2 2.7 2 4.5 2 3.3 0 6-2.7 6-6V3.8h-2.2c.4 1 1 1.9 1.6 2.8h-1z"
          />
        </svg>
      );
    case 'x':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'threads':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c3.085 0 5.85-1.397 7.7-3.597l-2.023-1.428A7.483 7.483 0 0 1 12 19.5c-4.142 0-7.5-3.358-7.5-7.5S7.858 4.5 12 4.5c3.818 0 6.953 2.846 7.433 6.545H12v2.5h9.945C21.464 7.214 17.203 2 12 2zm.052 8.324c-.93 0-1.685.754-1.685 1.685s.755 1.685 1.685 1.685 1.685-.754 1.685-1.685-.755-1.685-1.685-1.685z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12.004-5.367 12.004-11.988C24.015 5.367 18.644 0 12.017 0z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    default:
      return null;
  }
}

export function PlatformBadge({
  platform,
  size = 'md',
}: {
  platform: PlatformItem;
  size?: 'sm' | 'md';
}) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(platform.imageUrl) && !imgError;
  const sizeClass =
    size === 'sm'
      ? 'w-9 h-9 rounded-[10px] shrink-0'
      : 'w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[12px] transition-transform duration-150 ease-out group-hover:-translate-y-0.5';

  return (
    <div
      className={`overflow-hidden flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.12)] ${sizeClass} ${platform.bgClass}`}
    >
      {showImage ? (
        <img
          src={platform.imageUrl}
          alt={`${platform.label} logo`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover block"
        />
      ) : (
        <div className={size === 'sm' ? 'scale-[0.72] flex items-center justify-center' : 'flex items-center justify-center'}>
          <PlatformIcon id={platform.id} />
        </div>
      )}
    </div>
  );
}

function PlatformButton({ platform }: { platform: PlatformItem }) {
  return (
    <a
      href={platform.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={platform.ariaLabel}
      className="group flex flex-col items-center justify-start no-underline text-inherit select-none rounded-xl p-1 min-w-[52px] min-h-[52px] transition-transform duration-150 ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      <PlatformBadge platform={platform} size="md" />
      <span className="mt-1.5 text-[13px] leading-tight font-semibold text-slate-950 text-center whitespace-nowrap drop-shadow-[0_1px_1px_rgba(255,255,255,0.55)]">
        {platform.label}
      </span>
    </a>
  );
}

export function PlatformGrid() {
  return (
    <nav
      aria-label="Supported video platforms"
      className="w-full max-w-[500px] lg:max-w-[780px] grid grid-cols-4 lg:grid-cols-8 gap-x-3 gap-y-4 lg:gap-x-4 justify-items-center mb-4"
    >
      {PLATFORMS.map((platform) => (
        <PlatformButton key={platform.id} platform={platform} />
      ))}
    </nav>
  );
}
