import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { PET_CONFIG } from '../config/pet.config';

export type MochiZone = 'hero' | 'projects' | 'next' | 'contact' | 'default';

interface MochiPetProps {
  zone: MochiZone;
  isProjectHovered: boolean;
  isSleeping: boolean;
  isDancing: boolean;
  isJumping: boolean;
  speech: string | null;
  showExternalHearts: boolean;
  onPoke: () => void;
  onFeedTreat: () => void;
  size?: 'hero' | 'floating';
}

export function MochiPet({
  zone,
  isProjectHovered,
  isSleeping,
  isDancing,
  isJumping,
  speech,
  showExternalHearts,
  onPoke,
  onFeedTreat,
  size = 'floating',
}: MochiPetProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [localHearts, setLocalHearts] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { colors, species, name } = PET_CONFIG;

  // Cursor & touch eye tracking, throttled to one update per animation frame
  useEffect(() => {
    if (prefersReducedMotion || isSleeping) return;

    let frame = 0;
    let nextX = 0;
    let nextY = 0;

    const updateEyes = (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (clientX - cx) / 220));
      const dy = Math.max(-1, Math.min(1, (clientY - cy) / 220));
      const next = { x: dx * 2.6, y: dy * 2.0 };
      setEyeOffset((previous) =>
        Math.abs(previous.x - next.x) < 0.08 && Math.abs(previous.y - next.y) < 0.08
          ? previous
          : next
      );
    };

    const onPointerMove = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateEyes(nextX, nextY);
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReducedMotion, isSleeping]);

  // Natural blinking
  useEffect(() => {
    if (prefersReducedMotion || isSleeping) return;
    let blinkTimer = 0;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimer = window.setTimeout(() => setIsBlinking(false), 140);
    }, 3600);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(blinkTimer);
    };
  }, [prefersReducedMotion, isSleeping]);

  const handleClick = () => {
    setLocalHearts(true);
    setTimeout(() => setLocalHearts(false), 1200);
    onPoke();
  };

  const showHearts = showExternalHearts || localHearts;

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.getData('text/plain') === 'fish-cookie') {
      onFeedTreat();
    }
  };

  const isWaving = (zone === 'hero' || zone === 'contact') && !isSleeping;
  const wearHardHat = zone === 'next';
  const headTilt = isProjectHovered && !isSleeping ? -10 : 0;

  const sizeClass =
    size === 'hero' ? 'w-32 h-32 sm:w-40 sm:h-40' : 'w-20 h-20 sm:w-24 sm:h-24';

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className="relative inline-flex flex-col items-center select-none"
    >
      {/* Speech Bubble */}
      {speech && (
        <div
          aria-live="polite"
          className="mb-2 max-w-[190px] rounded-2xl border border-white/70 bg-paper-2/95 px-3 py-1.5 text-center font-sans text-xs font-medium text-ink shadow-[0_10px_30px_-16px_rgba(26,40,32,0.5)] backdrop-blur-md dark:border-white/10 dark:bg-night-2/95 dark:text-paper"
        >
          {speech}
        </div>
      )}

      {/* Floating Heart Particles */}
      {showHearts && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 flex gap-2 text-sm text-rose-400"
        >
          <span className="mochi-float-particle">♥</span>
          <span
            className="mochi-float-particle"
            style={{ animationDelay: '0.18s' }}
          >
            ♥
          </span>
          <span
            className="mochi-float-particle"
            style={{ animationDelay: '0.32s' }}
          >
            ♥
          </span>
        </div>
      )}

      {/* Sleep Zzz Bubbles */}
      {isSleeping && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 right-1 flex gap-1 font-mono text-xs font-bold text-accent dark:text-[#8FC3AE]"
        >
          <span className="mochi-float-particle">z</span>
          <span
            className="mochi-float-particle"
            style={{ animationDelay: '0.3s' }}
          >
            z
          </span>
          <span
            className="mochi-float-particle"
            style={{ animationDelay: '0.6s' }}
          >
            z
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={handleClick}
        aria-label={`Pet ${name} (${species})`}
        title={`Click to pet ${name} or drag a fish cookie here!`}
        className={`group relative cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet transition-transform ${
          isJumping && !prefersReducedMotion ? '-translate-y-3 scale-105' : ''
        } ${isDancing && !prefersReducedMotion ? 'mochi-dance' : ''} ${
          dragOver ? 'scale-110 ring-4 ring-blush' : ''
        }`}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 100 100"
          className={sizeClass}
          role="img"
          aria-label={`${name} the ${species}`}
        >
          {/* Soft Ground Shadow */}
          <ellipse
            cx="50"
            cy="90"
            rx="28"
            ry="5"
            fill="rgba(43,43,51,0.12)"
          />

          {/* Swishing Tail */}
          <path
            d="M72 74 Q88 72 86 58"
            fill="none"
            stroke={colors.outline}
            strokeWidth="4.5"
            strokeLinecap="round"
            className={!isSleeping ? 'mochi-tail' : ''}
          />
          <path
            d="M72 74 Q88 72 86 58"
            fill="none"
            stroke={colors.fur}
            strokeWidth="2.2"
            strokeLinecap="round"
            className={!isSleeping ? 'mochi-tail' : ''}
          />

          {/* Chubby Body */}
          <ellipse
            cx="50"
            cy="68"
            rx="24"
            ry="20"
            fill={colors.fur}
            stroke={colors.outline}
            strokeWidth="2.5"
          />

          {/* Collar & Little Violet Charm */}
          <path
            d="M33 56 Q50 61 67 56"
            fill="none"
            stroke={colors.collar}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="50" cy="61" r="2.6" fill="#C9A96E" stroke={colors.outline} strokeWidth="1.2" />

          {/* Left Resting Paw */}
          <ellipse
            cx="37"
            cy="83"
            rx="6"
            ry="4"
            fill={colors.fur}
            stroke={colors.outline}
            strokeWidth="2.2"
          />

          {/* Right Paw (Waves in Hero & Contact!) */}
          <g className={isWaving ? 'mochi-wave-paw' : ''}>
            <ellipse
              cx={isWaving ? '74' : '63'}
              cy={isWaving ? '58' : '83'}
              rx="6"
              ry="4.2"
              fill={colors.fur}
              stroke={colors.outline}
              strokeWidth="2.2"
            />
          </g>

          {/* Head Group (Tilts curiously when hovering a project) */}
          <g
            style={{
              transform: `rotate(${headTilt}deg)`,
              transformOrigin: '50px 44px',
              transition: prefersReducedMotion ? 'none' : 'transform 0.25s ease',
            }}
          >
            {/* Ears (Species-adaptive) */}
            {species === 'bunny' ? (
              <>
                <ellipse
                  cx="36"
                  cy="17"
                  rx="6"
                  ry="14"
                  fill={colors.fur}
                  stroke={colors.outline}
                  strokeWidth="2.5"
                />
                <ellipse cx="36" cy="18" rx="3" ry="9" fill={colors.earInner} />
                <g className={!isSleeping ? 'mochi-ear-r' : ''}>
                  <ellipse
                    cx="64"
                    cy="17"
                    rx="6"
                    ry="14"
                    fill={colors.fur}
                    stroke={colors.outline}
                    strokeWidth="2.5"
                  />
                  <ellipse cx="64" cy="18" rx="3" ry="9" fill={colors.earInner} />
                </g>
              </>
            ) : (
              <>
                <path
                  d="M27 32 L25 14 L42 25 Z"
                  fill={colors.fur}
                  stroke={colors.outline}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path d="M29 29 L28 19 L37 25 Z" fill={colors.earInner} />
                <g className={!isSleeping ? 'mochi-ear-r' : ''}>
                  <path
                    d="M73 32 L75 14 L58 25 Z"
                    fill={colors.fur}
                    stroke={colors.outline}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path d="M71 29 L72 19 L63 25 Z" fill={colors.earInner} />
                </g>
              </>
            )}

            {/* Round Head */}
            <ellipse
              cx="50"
              cy="40"
              rx="25"
              ry="20"
              fill={colors.fur}
              stroke={colors.outline}
              strokeWidth="2.5"
            />

            {/* Tiny Yellow Hard Hat when in "What I'm Building Next" */}
            {wearHardHat && (
              <g>
                <path
                  d="M32 25 Q50 10 68 25 Z"
                  fill={colors.hardHat}
                  stroke={colors.outline}
                  strokeWidth="2.2"
                />
                <rect
                  x="29"
                  y="23.5"
                  width="42"
                  height="4.5"
                  rx="2.2"
                  fill={colors.hardHat}
                  stroke={colors.outline}
                  strokeWidth="2"
                />
              </g>
            )}

            {/* Blush Cheeks */}
            <ellipse cx="33" cy="44" rx="4.5" ry="2.6" fill={colors.blush} />
            <ellipse cx="67" cy="44" rx="4.5" ry="2.6" fill={colors.blush} />

            {/* Eyes (Sleeping / Blinking / Cursor-Tracking) */}
            {isSleeping || isBlinking ? (
              <>
                <path
                  d="M36 39 Q40 42 44 39"
                  fill="none"
                  stroke={colors.outline}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M56 39 Q60 42 64 39"
                  fill="none"
                  stroke={colors.outline}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <circle
                  cx={40 + eyeOffset.x}
                  cy={38 + eyeOffset.y}
                  r="3.2"
                  fill={colors.outline}
                />
                <circle
                  cx={41 + eyeOffset.x}
                  cy={36.8 + eyeOffset.y}
                  r="1"
                  fill="#FFFFFF"
                />
                <circle
                  cx={60 + eyeOffset.x}
                  cy={38 + eyeOffset.y}
                  r="3.2"
                  fill={colors.outline}
                />
                <circle
                  cx={61 + eyeOffset.x}
                  cy={36.8 + eyeOffset.y}
                  r="1"
                  fill="#FFFFFF"
                />
              </>
            )}

            {/* Cute Little ":3" Mouth */}
            <circle cx="50" cy="43" r="1.5" fill={colors.blush} />
            <path
              d="M45 45 Q47.5 48 50 45.5 Q52.5 48 55 45"
              fill="none"
              stroke={colors.outline}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </button>
    </div>
  );
}
