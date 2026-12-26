import { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Copy,
  ExternalLink,
  Check,
} from 'lucide-react';
import { SHARE_APP_URL } from '../data/platforms';

export type InfoPageKey = 'guide' | 'faq' | 'contact' | 'privacy' | 'about';

interface InfoPageProps {
  page: InfoPageKey;
  onBack: () => void;
}

const FAQ_SECTIONS: Array<{ q: string; a: string }> = [
  {
    q: 'Is Video Download free to use?',
    a: 'Yes. Video Download is completely free for everyone. You do not need to create an account, register an email address, or pay any subscription fee to access the downloader links for any supported social media platform.',
  },
  {
    q: 'Which social media platforms are supported?',
    a: 'Right now, Video Download supports eight popular platforms: YouTube, Facebook, Instagram, TikTok, X (Twitter), Threads, Pinterest, and LinkedIn. Each platform opens its dedicated downloader page so you can save public videos quickly from any phone or computer.',
  },
  {
    q: 'Why can I not download a private or restricted video?',
    a: 'Our linked tools can only process publicly accessible posts, reels, shorts, and video pins. If a video belongs to a private account, requires a group login, or has been removed by the creator, it cannot be fetched or downloaded.',
  },
  {
    q: 'What are the rules for using downloaded videos?',
    a: 'Always respect the original creator and copyright laws. Downloaded videos should only be used for personal offline viewing or with direct permission from the content owner. Never repost, sell, or claim someone else’s video as your own without proper consent.',
  },
  {
    q: 'How can I get the best video quality when saving?',
    a: 'Copy the original link directly from the app or browser share menu instead of a shortened link. When the downloader page loads, select the highest available resolution (such as HD or Full HD) supported by the source video.',
  },
  {
    q: 'How do I install Video Download on my phone?',
    a: 'Tap the download arrow icon in the top header or choose Install App inside the menu. On Android Chrome or Edge, confirm the install prompt to place Video Download on your home screen. On iPhone or iPad Safari, tap Share and select Add to Home Screen.',
  },
  {
    q: 'Does this app store my videos or personal history?',
    a: 'No. We do not upload, keep, or track any videos you open or download. All downloads are handled directly through the external downloader pages linked from each platform button.',
  },
  {
    q: 'What should I do if a link fails to load?',
    a: 'First check your internet connection and verify that the original video link still opens in your browser. If the page is temporarily slow, wait a few seconds and retry with a freshly copied URL.',
  },
];

const PAGE_META: Record<InfoPageKey, { title: string; subtitle: string }> = {
  guide: {
    title: 'How to Use',
    subtitle: 'Simple steps to save videos from supported social platforms.',
  },
  faq: {
    title: 'FAQ & Rules',
    subtitle: 'Common questions, troubleshooting tips, and fair-use guidelines.',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Get help, report a broken link, or share feedback.',
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Video Download handles your privacy and external links.',
  },
  about: {
    title: 'About',
    subtitle: 'Fast, clean access to social media video downloaders.',
  },
};

export function InfoPage({ page, onBack }: InfoPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const meta = PAGE_META[page];

  const handleCopyUrl = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SHARE_APP_URL);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const input = document.createElement('textarea');
        input.value = SHARE_APP_URL;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        input.style.pointerEvents = 'none';
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand('copy');
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }

    setCopied(ok);
    if (ok) {
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main className="w-full max-w-[680px] mx-auto px-4 sm:px-5 pt-5 pb-16 min-h-[calc(100vh-56px)]">
      {/* Back navigation */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 mb-4 px-3 py-1.5 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white shadow-sm active:scale-95 transition-all cursor-pointer"
      >
        <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
        Back to Home
      </button>

      {/* Frosted content panel over the shared background image */}
      <div className="rounded-2xl bg-white/88 backdrop-blur-md border border-amber-200/70 shadow-sm px-5 py-6 sm:px-7 sm:py-7">
        {/* Page heading */}
        <header className="pb-5 border-b border-slate-200/70">
          <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-slate-900 leading-tight">
            {meta.title}
          </h1>
          <p className="mt-1.5 text-[15px] text-slate-600 leading-relaxed">
            {meta.subtitle}
          </p>
        </header>

        {/* Page content */}
        <div className="mt-6 text-[15px] leading-[1.7] text-slate-700">
        {page === 'guide' && (
          <div className="space-y-6">
            <div className="space-y-5">
              <section className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  1
                </span>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Copy the video link
                  </h2>
                  <p className="mt-1 text-slate-600">
                    Open YouTube, Facebook, Instagram, TikTok, X, Threads,
                    Pinterest, or LinkedIn. Find any public video, tap Share,
                    and copy the link to your clipboard.
                  </p>
                </div>
              </section>

              <section className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  2
                </span>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Pick the matching platform
                  </h2>
                  <p className="mt-1 text-slate-600">
                    Return to Video Download and tap the platform icon from the
                    top grid, or swipe the card fan below and tap the centered
                    card to open its downloader page.
                  </p>
                </div>
              </section>

              <section className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  3
                </span>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Paste and save the video
                  </h2>
                  <p className="mt-1 text-slate-600">
                    Paste your copied link into the input box on the downloader
                    page, select the resolution you prefer, and start your
                    download.
                  </p>
                </div>
              </section>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <h2 className="text-base font-semibold text-slate-900">
                Helpful tips
              </h2>
              <ul className="mt-2 space-y-2 text-slate-600 list-disc list-inside">
                <li>Make sure the video is public and not restricted.</li>
                <li>Always use the direct link copied from the share menu.</li>
                <li>
                  Add Video Download to your home screen for one-tap access.
                </li>
              </ul>
            </div>
          </div>
        )}

        {page === 'faq' && (
          <div className="divide-y divide-slate-100">
            {FAQ_SECTIONS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <section key={item.q} className="py-4 first:pt-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                  >
                    <h2 className="text-[16px] font-semibold text-slate-900 group-hover:text-slate-700 leading-snug">
                      {item.q}
                    </h2>
                    <ChevronDown
                      size={19}
                      className={`mt-0.5 shrink-0 text-slate-400 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-slate-900' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-[15px] leading-[1.7] text-slate-600 pr-6">
                      {item.a}
                    </p>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {page === 'contact' && (
          <div className="space-y-6">
            <p className="text-slate-600">
              Need help with a video link, want to suggest a new platform, or
              noticed something that isn’t working properly? You can reach our
              support team through our official website.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://grabvex.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold no-underline hover:bg-slate-800 active:scale-[0.98] transition-all"
              >
                Visit Official Website
                <ExternalLink size={16} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm font-semibold hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-emerald-600" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    Copy App Link
                  </>
                )}
              </button>
            </div>

            <div className="pt-5 border-t border-slate-100 text-sm text-slate-500">
              When reporting an issue, include the platform name (for example
              YouTube or Instagram) and confirm whether the video is publicly
              accessible.
            </div>
          </div>
        )}

        {page === 'privacy' && (
          <div className="space-y-6">
            <section>
              <h2 className="text-base font-semibold text-slate-900">
                1. No Account or Personal Data Required
              </h2>
              <p className="mt-1.5 text-slate-600">
                Video Download does not ask you to create an account, sign in,
                or submit personal details such as your name, phone number, or
                email address.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-slate-900">
                2. No Video Storage
              </h2>
              <p className="mt-1.5 text-slate-600">
                This app acts as a clean launcher to the supported video
                downloader pages. We do not host, upload, or permanently store
                any media files or download histories.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-slate-900">
                3. External Links &amp; Advertisements
              </h2>
              <p className="mt-1.5 text-slate-600">
                Clicking a platform button takes you to an external downloader
                page. Third-party advertisements displayed on this page and
                external websites operate under their own respective privacy
                policies and terms of use.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-slate-900">
                4. Local Browser Caching
              </h2>
              <p className="mt-1.5 text-slate-600">
                When installed as a web app, basic app files (icons, styles, and
                layout assets) may be cached locally in your browser to load
                faster and improve reliability.
              </p>
            </section>
          </div>
        )}

        {page === 'about' && (
          <div className="space-y-6">
            <p className="text-slate-600">
              <strong className="text-slate-900">Video Download</strong> is a
              lightweight, mobile-first launcher designed to put your favorite
              social media video downloaders in one clean place. No clutter, no
              sign-up, and instant access from both the icon grid and the
              interactive card wheel.
            </p>

            <section className="pt-5 border-t border-slate-100">
              <h2 className="text-base font-semibold text-slate-900">
                Supported Platforms
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                YouTube · Facebook · Instagram · TikTok · X · Threads ·
                Pinterest · LinkedIn
              </p>
            </section>

            <section className="pt-5 border-t border-slate-100">
              <h2 className="text-base font-semibold text-slate-900">
                Key Features
              </h2>
              <ul className="mt-2 space-y-2 text-slate-600 list-disc list-inside">
                <li>Clean, fast interface built for phones and desktops</li>
                <li>Swipeable fan card deck for quick platform switching</li>
                <li>One-tap sharing and home-screen web app installation</li>
              </ul>
            </section>
          </div>
        )}
        </div>
      </div>
    </main>
  );
}
