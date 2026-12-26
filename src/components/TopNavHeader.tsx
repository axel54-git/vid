import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
  Download,
  HelpCircle,
  Home,
  Info,
  Mail,
  Menu,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SHARE_APP_URL } from '../data/platforms';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { InfoPageKey } from '../pages/InfoPage';

export type PageKey = 'home' | InfoPageKey;

interface TopNavHeaderProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
}

interface MenuItemSpec {
  key: PageKey;
  label: string;
  icon: typeof Home;
}

const MENU_ITEMS: MenuItemSpec[] = [
  { key: 'home', label: 'Home', icon: Home },
  { key: 'guide', label: 'How to Use', icon: BookOpen },
  { key: 'faq', label: 'FAQ & Rules', icon: HelpCircle },
  { key: 'contact', label: 'Contact', icon: Mail },
  { key: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
  { key: 'about', label: 'About', icon: Info },
];

export function TopNavHeader({ activePage, onNavigate }: TopNavHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { isInstallable, isIOS, install } = usePWAInstall();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setShowInstallGuide(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleShare = async () => {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SHARE_APP_URL);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const input = document.createElement('textarea');
        input.value = SHARE_APP_URL;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        input.style.pointerEvents = 'none';
        document.body.appendChild(input);
        input.select();
        copied = document.execCommand('copy');
        document.body.removeChild(input);
      } catch {
        copied = false;
      }
    }

    setToast(copied ? 'Link copied!' : SHARE_APP_URL);
  };

  const handleInstallClick = async () => {
    if (isInstallable) {
      const result = await install();
      if (result === 'accepted') {
        setToast('Installing Video Download...');
      }
      return;
    }

    setShowInstallGuide(true);
  };

  const navigateTo = (page: PageKey) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[#edd28d]/40 backdrop-blur-[3px] border-amber-900/15 shadow-[0_4px_14px_rgba(120,78,10,0.08)]'
            : 'bg-transparent border-amber-900/10 shadow-[0_1px_8px_rgba(120,78,10,0.06)]'
        }`}
      >
        <div className="w-full max-w-[960px] mx-auto h-14 px-3 sm:px-5 flex items-center justify-between gap-3">
          {/* Left: Three-line menu + Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="w-10 h-10 -ml-1 rounded-xl flex items-center justify-center text-slate-900 hover:bg-black/10 active:scale-95 transition-all cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              {menuOpen ? (
                <X size={22} strokeWidth={2.2} />
              ) : (
                <Menu size={22} strokeWidth={2.2} />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigateTo('home')}
              aria-label="Video Download Home"
              className="flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded-md"
            >
              {!logoFailed ? (
                <img
                  src="/header-logo.png"
                  alt="Video Download"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-9 sm:h-10 w-auto max-w-[168px] sm:max-w-[196px] object-contain block"
                />
              ) : (
                <span className="text-[20px] font-bold tracking-tight text-slate-900 whitespace-nowrap leading-none">
                  Video Download
                </span>
              )}
            </button>
          </div>

          {/* Right: Share & Download icons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share this app"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-900 hover:bg-black/10 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <Share2 size={20} strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={handleInstallClick}
              aria-label="Download and install web app"
              className="w-10 h-10 -mr-1 rounded-xl flex items-center justify-center text-slate-900 hover:bg-black/10 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <Download size={20} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Thin glowing green light sweeping left to right along the header bottom line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] overflow-x-clip overflow-y-visible"
        >
          <div className="header-green-sweep" />
        </div>
      </header>

      {/* Brief toast feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-full shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* Install Web App guide modal */}
      {showInstallGuide && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Install Video Download App"
          onClick={() => setShowInstallGuide(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl text-slate-800"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-900">
                Install Video Download
              </h2>
              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                aria-label="Close install guide"
                className="w-8 h-8 -mt-1 -mr-1 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-3 space-y-2 text-sm text-slate-600 list-decimal list-inside">
                <li>
                  Tap the <strong className="text-slate-900">Share</strong>{' '}
                  button in Safari.
                </li>
                <li>
                  Scroll down and tap{' '}
                  <strong className="text-slate-900">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-slate-900">Add</strong> to finish
                  installing.
                </li>
              </ol>
            ) : (
              <ol className="mt-3 space-y-2 text-sm text-slate-600 list-decimal list-inside">
                <li>
                  Open this site in Chrome, Edge, or Samsung Internet (not inside
                  an embedded preview).
                </li>
                <li>
                  Tap your browser menu (
                  <strong className="text-slate-900">⋮</strong>).
                </li>
                <li>
                  Select{' '}
                  <strong className="text-slate-900">Install app</strong> or{' '}
                  <strong className="text-slate-900">Add to Home screen</strong>.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowInstallGuide(false)}
              className="mt-5 w-full h-10 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 active:scale-[0.98] transition-all cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Clean, minimal slide-out navigation drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[100] flex"
          role="dialog"
          aria-modal="true"
          aria-label="Video Download menu"
        >
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-[1px]"
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[290px] max-w-[82vw] h-full bg-white shadow-2xl flex flex-col">
            {/* Drawer Header */}
            <div className="h-16 px-4 border-b border-slate-100 flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="flex items-center cursor-pointer"
              >
                {!logoFailed ? (
                  <img
                    src="/header-logo.png"
                    alt="Video Download"
                    referrerPolicy="no-referrer"
                    className="h-8 w-auto object-contain block"
                  />
                ) : (
                  <span className="text-lg font-bold tracking-tight text-slate-900">
                    Video Download
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 -mr-1 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 active:scale-95 transition-all cursor-pointer"
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>

            {/* Clean Monochrome Navigation List */}
            <nav
              className="flex-1 overflow-y-auto px-3 py-4"
              aria-label="App navigation"
            >
              <ul className="space-y-1">
                {MENU_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.key;
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        onClick={() => navigateTo(item.key)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-left text-[15px] transition-colors cursor-pointer hover:bg-slate-100 active:bg-slate-200/70 ${
                          isActive
                            ? 'font-semibold text-slate-900'
                            : 'font-medium text-slate-700'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            size={19}
                            strokeWidth={isActive ? 2.3 : 2}
                            className={isActive ? 'text-slate-900' : 'text-slate-500'}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ChevronRight
                          size={16}
                          className={isActive ? 'text-slate-600' : 'text-slate-300'}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Subtle Utility Actions */}
              <div className="mt-5 pt-4 border-t border-slate-100 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    handleInstallClick();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-[15px] font-medium text-slate-800 hover:bg-slate-100 active:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  <Download size={19} strokeWidth={2} className="text-slate-500" aria-hidden="true" />
                  <span>Install App</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    handleShare();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-[15px] font-medium text-slate-800 hover:bg-slate-100 active:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  <Share2 size={18} strokeWidth={2} className="text-slate-500" aria-hidden="true" />
                  <span>Share App</span>
                </button>
              </div>
            </nav>

            {/* Drawer Footer */}
            <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-center text-xs text-slate-400 shrink-0 tabular-nums">
              <span>Version 1.0.0</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
