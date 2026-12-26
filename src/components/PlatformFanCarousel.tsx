import { useCallback, useEffect, useRef } from 'react';
import { PLATFORMS, type PlatformItem } from '../data/platforms';

interface FanCardSpec extends PlatformItem {
  displayLabel: string;
  cardBackground: string;
}

// Ordered so Instagram sits dead-center on initial load, with TikTok/YouTube/X
// fanning left and Pinterest/Threads/LinkedIn fanning right.
const FAN_CARD_ORDER: string[] = [
  'instagram',
  'pinterest',
  'threads',
  'linkedin',
  'facebook',
  'x',
  'youtube',
  'tiktok',
];

const FAN_STYLE_MAP: Record<
  string,
  Pick<FanCardSpec, 'displayLabel' | 'cardBackground'>
> = {
  instagram: {
    displayLabel: 'Instagram',
    cardBackground: 'linear-gradient(180deg, #ff9922 0%, #f45e53 56%, #d62976 100%)',
  },
  tiktok: {
    displayLabel: 'TikTok',
    cardBackground: '#111216',
  },
  youtube: {
    displayLabel: 'YouTube',
    cardBackground: '#ff0000',
  },
  pinterest: {
    displayLabel: 'Pinterest',
    cardBackground: '#e60023',
  },
  threads: {
    displayLabel: 'Threads',
    cardBackground: '#111216',
  },
  x: {
    displayLabel: 'X',
    cardBackground: '#0d0e12',
  },
  facebook: {
    displayLabel: 'Facebook',
    cardBackground: '#1877f2',
  },
  linkedin: {
    displayLabel: 'LinkedIn',
    cardBackground: '#0a66c2',
  },
};

const FAN_CARDS: FanCardSpec[] = FAN_CARD_ORDER.map((id) => {
  const base = PLATFORMS.find((p) => p.id === id)!;
  return { ...base, ...FAN_STYLE_MAP[id] };
});

const N = FAN_CARDS.length;

function normalizeOffset(raw: number): number {
  let offset = raw % N;
  if (offset > N / 2) offset -= N;
  if (offset <= -N / 2) offset += N;
  return offset;
}

function FanIcon({ id }: { id: string }) {
  switch (id) {
    case 'instagram':
      return (
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'youtube':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.6V8.4l6.25 3.6-6.25 3.6Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12.004-5.367 12.004-11.988C24.015 5.367 18.644 0 12.017 0z" />
        </svg>
      );
    case 'threads':
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
        </svg>
      );
    case 'x':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.361H7.332v3.209h2.753v8.196h3.312z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    default:
      return null;
  }
}

export function PlatformFanCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hintRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Physics state stored in refs for zero-overhead 60fps+ transforms
  const posRef = useRef(0);
  const velRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);

  // Pointer drag state
  const draggingRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const movedDistRef = useRef(0);
  const suppressClickRef = useRef(false);
  const dragStepPxRef = useRef(62);

  const applyCardTransforms = useCallback((pos: number) => {
    const stageWidth = stageRef.current?.clientWidth ?? 420;
    const isDesktop = stageWidth >= 600;
    // Card heights match Tailwind classes (h-[225px] mobile / h-[270px] desktop)
    const cardH = isDesktop ? 270 : 225;
    const angleStep = isDesktop ? 9.5 : 10;
    const baseTxStep = isDesktop ? 32 : 21;
    const extraDropPerCard = isDesktop ? 11 : 10;
    // Visual horizontal distance between adjacent card tops for 1:1 finger drag feel
    dragStepPxRef.current =
      baseTxStep + cardH * Math.sin((angleStep * Math.PI) / 180);

    for (let i = 0; i < N; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;

      const offset = normalizeOffset(i - pos);
      const abs = Math.abs(offset);

      if (abs > 3.7) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        continue;
      }

      const tx = offset * baseTxStep;
      const ty = 6 + abs * extraDropPerCard;
      const rot = offset * angleStep;
      const z = Math.round(100 - abs * 12);
      const fade = abs > 3.25 ? Math.max(0, (3.7 - abs) / 0.45) : 1;

      el.style.transform = `translate(-50%, 0) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      el.style.zIndex = String(z);
      el.style.opacity = fade.toFixed(3);
      el.style.pointerEvents = 'auto';

      const hintEl = hintRefs.current[i];
      if (hintEl) {
        const hintOpacity = Math.max(0, 1 - abs * 2.5);
        hintEl.style.opacity = hintOpacity.toFixed(2);
      }
    }
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const tick = useCallback(
    (now: number) => {
      if (!lastFrameRef.current) lastFrameRef.current = now;
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      let keepRunning = false;

      if (draggingRef.current) {
        keepRunning = true;
      } else if (targetRef.current !== null) {
        const diff = targetRef.current - posRef.current;
        if (Math.abs(diff) < 0.002) {
          posRef.current = targetRef.current;
          targetRef.current = null;
          velRef.current = 0;
        } else {
          const factor = 1 - Math.exp(-12 * dt);
          posRef.current += diff * factor;
          velRef.current = 0;
          keepRunning = true;
        }
      } else if (Math.abs(velRef.current) > 0.04) {
        posRef.current += velRef.current * dt;
        const friction = Math.pow(0.925, dt * 60);
        velRef.current *= friction;
        keepRunning = true;

        if (Math.abs(velRef.current) <= 0.35) {
          targetRef.current = Math.round(posRef.current);
          velRef.current = 0;
        }
      } else {
        const nearest = Math.round(posRef.current);
        if (Math.abs(nearest - posRef.current) > 0.002) {
          targetRef.current = nearest;
          keepRunning = true;
        }
      }

      applyCardTransforms(posRef.current);

      if (keepRunning) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        lastFrameRef.current = 0;
      }
    },
    [applyCardTransforms]
  );

  const ensureLoop = useCallback(() => {
    if (rafRef.current === null) {
      lastFrameRef.current = 0;
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [tick]);

  const spinToOffset = useCallback(
    (cardIndex: number) => {
      const offset = normalizeOffset(cardIndex - posRef.current);
      targetRef.current = posRef.current + offset;
      velRef.current = 0;
      ensureLoop();
    },
    [ensureLoop]
  );

  const stepBy = useCallback(
    (delta: number) => {
      const base = targetRef.current !== null ? targetRef.current : Math.round(posRef.current);
      targetRef.current = base + delta;
      velRef.current = 0;
      ensureLoop();
    },
    [ensureLoop]
  );

  useEffect(() => {
    applyCardTransforms(posRef.current);
    const stage = stageRef.current;
    if (!stage) return;

    const ro = new ResizeObserver(() => {
      applyCardTransforms(posRef.current);
    });
    ro.observe(stage);

    return () => {
      ro.disconnect();
      stopLoop();
    };
  }, [applyCardTransforms, stopLoop]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    draggingRef.current = true;
    pointerIdRef.current = e.pointerId;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    movedDistRef.current = 0;
    suppressClickRef.current = false;
    targetRef.current = null;
    velRef.current = 0;
    ensureLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || e.pointerId !== pointerIdRef.current) return;

    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dt = Math.max(8, now - lastTimeRef.current) / 1000;

    movedDistRef.current += Math.abs(dx);
    if (movedDistRef.current > 8 && !suppressClickRef.current) {
      suppressClickRef.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    const deltaCards = -dx / dragStepPxRef.current;
    posRef.current += deltaCards;

    const instantVel = deltaCards / dt;
    velRef.current = velRef.current * 0.35 + instantVel * 0.65;

    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || e.pointerId !== pointerIdRef.current) return;
    draggingRef.current = false;
    pointerIdRef.current = null;

    if (movedDistRef.current <= 8) {
      suppressClickRef.current = false;
      velRef.current = 0;
    } else {
      velRef.current = Math.max(-18, Math.min(18, velRef.current * 1.15));
      if (Math.abs(velRef.current) < 0.45) {
        targetRef.current = Math.round(posRef.current);
        velRef.current = 0;
      }
    }
    ensureLoop();
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    if (absX > absY && absX > 2) {
      e.preventDefault();
      targetRef.current = null;
      posRef.current += e.deltaX / (dragStepPxRef.current * 1.4);
      velRef.current = (e.deltaX / (dragStepPxRef.current * 0.14)) * 0.5;
      ensureLoop();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    }
  };

  const handleCardClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    cardIndex: number
  ) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      suppressClickRef.current = false;
      return;
    }

    const offset = normalizeOffset(cardIndex - posRef.current);
    if (Math.abs(offset) > 0.35) {
      e.preventDefault();
      spinToOffset(cardIndex);
    }
  };

  return (
    <section
      aria-label="Interactive platform wheel"
      className="relative z-0 isolate w-full max-w-[100vw] flex flex-col items-center mt-1 mb-4 select-none"
    >
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Swipe or click cards to choose a video platform"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.45) 86%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.45) 86%, transparent 100%)',
        }}
        className="relative z-0 isolate w-full max-w-[700px] h-[192px] sm:h-[234px] overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
      >
        {FAN_CARDS.map((card, index) => (
          <a
            key={card.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            aria-label={card.ariaLabel}
            onClick={(e) => handleCardClick(e, index)}
            style={{
              background: card.cardBackground,
              transformOrigin: '50% 100%',
              willChange: 'transform, opacity',
            }}
            className="absolute left-1/2 top-0 w-[92px] sm:w-[122px] h-[225px] sm:h-[270px] rounded-t-[20px] sm:rounded-t-[24px] pt-3.5 sm:pt-5 px-1.5 flex flex-col items-center justify-start text-white no-underline shadow-[0_-2px_14px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <div className="shrink-0 sm:scale-110 transition-transform">
              <FanIcon id={card.id} />
            </div>
            <span className="mt-1.5 text-[12.5px] sm:text-[15px] font-bold tracking-tight text-white leading-none whitespace-nowrap">
              {card.displayLabel}
            </span>
            <span
              ref={(el) => {
                hintRefs.current[index] = el;
              }}
              className="mt-2 text-[10px] font-medium text-white/85 whitespace-nowrap transition-opacity duration-150"
            >
              Tap to open
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
