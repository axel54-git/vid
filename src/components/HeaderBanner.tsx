import { useState } from 'react';
import { BANNER_IMAGE_URL } from '../data/platforms';

export function HeaderBanner() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <header className="w-full mb-5 flex justify-center">
      <div className="relative w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[640px]">
        {/* Soft blurred outer halo that melts into the golden background */}
        <div
          aria-hidden="true"
          className="absolute -inset-[2px] rounded-[13px] overflow-hidden opacity-85 pointer-events-none"
        >
          <div className="banner-red-halo" />
        </div>

        {/* Inner feathered rotating light frame */}
        <div className="relative w-full rounded-[11px] p-[2px] overflow-hidden bg-transparent">
          <div aria-hidden="true" className="banner-red-beam" />

          {!imageFailed ? (
            <img
              src={BANNER_IMAGE_URL}
              alt="Video Download Banner"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="relative z-10 w-full h-auto rounded-[9px] block object-cover"
            />
          ) : (
            <div
              role="banner"
              className="relative z-10 w-full rounded-[9px] bg-slate-900 text-white px-6 py-7 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Video Download
                </h1>
                <p className="mt-1 text-sm text-slate-300">
                  Social media video downloader
                </p>
              </div>
              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
