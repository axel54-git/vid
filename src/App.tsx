import { useCallback, useEffect, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { HeaderBanner } from './components/HeaderBanner';
import { PlatformFanCarousel } from './components/PlatformFanCarousel';
import { PlatformGrid } from './components/PlatformGrid';
import { TopNavHeader, type PageKey } from './components/TopNavHeader';
import { AD_CONFIG } from './data/platforms';
import { InfoPage } from './pages/InfoPage';

const AD_SLOTS = Array.from({ length: AD_CONFIG.slotCount }, (_, i) => i + 1);

const HASH_TO_PAGE: Record<string, PageKey> = {
  '': 'home',
  '#home': 'home',
  '#how-to-use': 'guide',
  '#faq': 'faq',
  '#contact': 'contact',
  '#privacy': 'privacy',
  '#about': 'about',
};

const PAGE_TO_HASH: Record<PageKey, string> = {
  home: '',
  guide: '#how-to-use',
  faq: '#faq',
  contact: '#contact',
  privacy: '#privacy',
  about: '#about',
};

function readPageFromHash(): PageKey {
  if (typeof window === 'undefined') return 'home';
  return HASH_TO_PAGE[window.location.hash] ?? 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>(readPageFromHash);

  useEffect(() => {
    const syncFromUrl = () => {
      setActivePage(readPageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const navigate = useCallback((page: PageKey) => {
    setActivePage(page);
    const nextHash = PAGE_TO_HASH[page];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative isolate min-h-screen w-full text-slate-900 flex flex-col items-center pt-14 pb-10 overflow-x-clip">
      {/* Shared fixed background layer above body color, strictly behind page content */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <img
          src="/page-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center block"
        />
      </div>

      <TopNavHeader activePage={activePage} onNavigate={navigate} />

      {activePage === 'home' ? (
        <div className="relative z-10 w-full flex flex-col items-center">
          <div className="w-full max-w-[500px] lg:max-w-[960px] flex flex-col items-center px-4 pt-3 sm:pt-5">
            <HeaderBanner />
            <PlatformGrid />
          </div>

          {/* Full-width interactive fan carousel right below the 2x4 grid */}
          <PlatformFanCarousel />

          <main className="w-full max-w-[500px] lg:max-w-[960px] flex flex-col items-center px-4">
            <section
              aria-label="Sponsored banners"
              className="w-full flex flex-col items-center gap-[14px] mt-1 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-4"
            >
              {AD_SLOTS.map((slotNumber) => (
                <AdSlot key={slotNumber} slotNumber={slotNumber} />
              ))}
            </section>
          </main>
        </div>
      ) : (
        <div className="relative z-10 w-full">
          <InfoPage page={activePage} onBack={() => navigate('home')} />
        </div>
      )}
    </div>
  );
}
