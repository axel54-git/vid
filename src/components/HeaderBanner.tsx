import { useState } from 'react';
import { BANNER_IMAGE_URL } from '../data/platforms';

export function HeaderBanner() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <header className="w-full mb-5 flex justify-center">
      {!imageFailed ? (
        <img
          src={BANNER_IMAGE_URL}
          alt="Video Download Banner"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[640px] h-auto rounded-lg block object-cover"
        />
      ) : (
        <div
          role="banner"
          className="w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[640px] rounded-xl bg-slate-900 text-white px-6 py-7 flex items-center justify-between gap-4 shadow-sm"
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
    </header>
  );
}
