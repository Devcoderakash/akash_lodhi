import { useId } from 'react';
import { PET_CONFIG } from '../config/pet.config';

interface MochiAvatarProps {
  className?: string;
  animated?: boolean;
}

/**
 * Compact cream-white kitten face matching MochiCat's natural proportions
 * down to 18px in the panel header and message bubbles.
 */
export function MochiAvatar({ className = 'h-10 w-10', animated = false }: MochiAvatarProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const { colors } = PET_CONFIG;

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-fur`} cx="38%" cy="28%" r="76%">
          <stop offset="0" stopColor="#FFFDF9" />
          <stop offset="0.48" stopColor={colors.furLight} />
          <stop offset="0.78" stopColor={colors.fur} />
          <stop offset="1" stopColor="#CFC1AC" />
        </radialGradient>
        <radialGradient id={`${uid}-ear`} cx="45%" cy="34%" r="74%">
          <stop offset="0" stopColor="#E6C6BF" />
          <stop offset="1" stopColor="#B0867F" />
        </radialGradient>
        <radialGradient id={`${uid}-iris`} cx="42%" cy="38%" r="74%">
          <stop offset="0" stopColor="#D6C4A5" />
          <stop offset="0.5" stopColor="#9A8263" />
          <stop offset="1" stopColor="#4A3B2E" />
        </radialGradient>
        <radialGradient id={`${uid}-nose`} cx="40%" cy="32%" r="72%">
          <stop offset="0" stopColor="#E8B3AD" />
          <stop offset="1" stopColor="#A26862" />
        </radialGradient>
      </defs>

      <ellipse cx="32" cy="57" rx="14" ry="2" fill="#0A0A0A" opacity="0.1" />

      <g className={animated ? 'mochi-cat-ear-left' : undefined}>
        <path d="M16 25c-2.8-7.5-3.2-15-.4-17.5 2.8-1.2 8.2 4 12 11.5Z" fill={`url(#${uid}-fur)`} />
        <path d="M18 22.5c-1.8-4.5-1.8-8.5-.2-10.2 2 .5 4.8 3 6.8 6.2Z" fill={`url(#${uid}-ear)`} />
      </g>
      <g className={animated ? 'mochi-cat-ear-right' : undefined}>
        <path d="M48 25c2.8-7.5 3.2-15 .4-17.5-2.8-1.2-8.2 4-12 11.5Z" fill={`url(#${uid}-fur)`} />
        <path d="M46 22.5c1.8-4.5 1.8-8.5.2-10.2-2 .5-4.8 3-6.8 6.2Z" fill={`url(#${uid}-ear)`} />
      </g>

      <path
        d="M32 16c11 0 18.2 7.2 18.8 17.2.3 6.2-3 13-9 16.5-3.6 2.1-6.5 2.9-9.8 2.9s-6.2-.8-9.8-2.9c-6-3.5-9.3-10.3-9-16.5C13.8 23.2 21 16 32 16Z"
        fill={`url(#${uid}-fur)`}
      />

      <g className={animated ? 'mochi-cat-blink' : undefined}>
        <path d="M19.5 32.8c1.5-3 7.1-3 8.8 0-1.6 3-7.2 3-8.8 0Z" fill="#1C1714" />
        <path d="M35.7 32.8c1.7-3 7.3-3 8.8 0-1.6 3-7.2 3-8.8 0Z" fill="#1C1714" />
        <ellipse cx="23.9" cy="32.8" rx="3.1" ry="2.8" fill={`url(#${uid}-iris)`} />
        <ellipse cx="40.1" cy="32.8" rx="3.1" ry="2.8" fill={`url(#${uid}-iris)`} />
        <ellipse cx="23.9" cy="32.9" rx="1.3" ry="2.1" fill="#120F0D" />
        <ellipse cx="40.1" cy="32.9" rx="1.3" ry="2.1" fill="#120F0D" />
        <circle cx="22.7" cy="31.7" r="0.85" fill="#FFFFFF" />
        <circle cx="38.9" cy="31.7" r="0.85" fill="#FFFFFF" />
      </g>

      <ellipse cx="29.6" cy="41.4" rx="3.2" ry="2.2" fill="#FFFDF9" opacity="0.75" />
      <ellipse cx="34.4" cy="41.4" rx="3.2" ry="2.2" fill="#FFFDF9" opacity="0.75" />

      <path
        d="M30.2 39.2c1.1-.7 2.5-.7 3.6 0-.5 1.3-1.2 1.8-1.8 1.8s-1.3-.5-1.8-1.8Z"
        fill={`url(#${uid}-nose)`}
      />
      <path
        d="M32 41v1M32 42c0 1.2-1.8 1.6-2.8.5M32 42c0 1.2 1.8 1.6 2.8.5"
        fill="none"
        stroke="#7A6C5E"
        strokeWidth="0.75"
        strokeLinecap="round"
      />

      <path d="M21 48c5.5 2.4 16.5 2.4 22 0" fill="none" stroke="#262626" strokeWidth="2" strokeLinecap="round" />
      <rect x="27.5" y="49.5" width="9" height="4" rx="2" fill="#E6E1D6" stroke="#9C9488" strokeWidth="0.45" />
    </svg>
  );
}
