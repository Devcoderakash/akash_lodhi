import { useId } from 'react';
import { PET_CONFIG } from '../config/pet.config';

interface MochiAvatarProps {
  className?: string;
  animated?: boolean;
}

/**
 * Compact Mochi face for the navbar and message bubbles. The full-body cat
 * lives in MochiCat; this version keeps the same character readable at 18px.
 */
export function MochiAvatar({ className = 'h-10 w-10', animated = false }: MochiAvatarProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const { colors } = PET_CONFIG;

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-fur`} cx="35%" cy="24%" r="80%">
          <stop offset="0" stopColor={colors.furLight} />
          <stop offset="0.55" stopColor={colors.fur} />
          <stop offset="1" stopColor={colors.furShade} />
        </radialGradient>
        <radialGradient id={`${uid}-ear`} cx="42%" cy="28%" r="78%">
          <stop offset="0" stopColor="#E8CDC6" />
          <stop offset="1" stopColor={colors.earInner} />
        </radialGradient>
        <radialGradient id={`${uid}-iris`} cx="38%" cy="30%" r="78%">
          <stop offset="0" stopColor={colors.eyeLight} />
          <stop offset="0.58" stopColor={colors.eye} />
          <stop offset="1" stopColor="#5E4E3E" />
        </radialGradient>
        <linearGradient id={`${uid}-tag`} x1="28" y1="47" x2="37" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F7F4ED" />
          <stop offset="0.56" stopColor={colors.tag} />
          <stop offset="1" stopColor="#B8B0A3" />
        </linearGradient>
      </defs>

      <ellipse cx="32" cy="59" rx="16" ry="2.3" fill={colors.outline} opacity="0.1" />

      <g className={animated ? 'mochi-cat-ear-left' : undefined}>
        <path
          d="M15 26C10 17 11 8 14 7c5 0 11 6 17 15Z"
          fill={`url(#${uid}-fur)`}
          stroke={colors.outline}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M17 23c-2-4-2-8 0-10 2 1 5 3 8 6Z" fill={`url(#${uid}-ear)`} />
        <path
          d="M18 16c1-1 2-1 3 0"
          fill="none"
          stroke={colors.furHighlight}
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>
      <g className={animated ? 'mochi-cat-ear-right' : undefined}>
        <path
          d="M49 26c5-9 4-18 1-19-5 0-11 6-17 15Z"
          fill={`url(#${uid}-fur)`}
          stroke={colors.outline}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M47 23c2-4 2-8 0-10-2 1-5 3-8 6Z" fill={`url(#${uid}-ear)`} />
        <path
          d="M46 16c-1-1-2-1-3 0"
          fill="none"
          stroke={colors.furHighlight}
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      <ellipse
        cx="32"
        cy="31"
        rx="19.5"
        ry="18"
        fill={`url(#${uid}-fur)`}
        stroke={colors.outline}
        strokeWidth="2.1"
      />
      <path
        d="M17.5 23c-4.5 5-4.5 15-1 21"
        fill="none"
        stroke={colors.furHighlight}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.38"
      />
      <path
        d="M29 17l-1 4M32 16v5M35 17l1 4"
        fill="none"
        stroke={colors.furShade}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.32"
      />

      <g className={animated ? 'mochi-cat-blink' : undefined}>
        <ellipse cx="24" cy="31" rx="4.8" ry="5.4" fill={colors.pupil} />
        <ellipse cx="40" cy="31" rx="4.8" ry="5.4" fill={colors.pupil} />
        <ellipse cx="24" cy="31.5" rx="3.7" ry="4.2" fill={`url(#${uid}-iris)`} />
        <ellipse cx="40" cy="31.5" rx="3.7" ry="4.2" fill={`url(#${uid}-iris)`} />
        <ellipse cx="24" cy="31.9" rx="1.8" ry="3" fill={colors.pupil} />
        <ellipse cx="40" cy="31.9" rx="1.8" ry="3" fill={colors.pupil} />
        <circle cx="22.4" cy="28.2" r="1.15" fill="#FFFFFF" />
        <circle cx="38.4" cy="28.2" r="1.15" fill="#FFFFFF" />
        <path
          d="M19.5 28.2c2.7-1.4 6.2-1.4 9 0M35.5 28.2c2.8-1.4 6.3-1.4 9 0"
          fill="none"
          stroke={colors.outline}
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.25"
        />
      </g>

      <ellipse cx="17.8" cy="37.5" rx="3.6" ry="1.8" fill={colors.furShade} opacity="0.14" />
      <ellipse cx="46.2" cy="37.5" rx="3.6" ry="1.8" fill={colors.furShade} opacity="0.14" />
      <ellipse cx="32" cy="39.2" rx="5.8" ry="3.2" fill={colors.furLight} opacity="0.45" />

      <path
        d="M30.6 39.5c.9-0.7 2.1-0.7 3 0-0.5 1.2-1.2 1.6-1.5 1.6s-1-0.4-1.5-1.6Z"
        fill={colors.nose}
        stroke={colors.outline}
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 41.2c0 1.5-2.2 2-3.5 0.7M32 41.2c0 1.5 2.2 2 3.5 0.7"
        fill="none"
        stroke={colors.outline}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M13 34h6M13 37h5.5M51 34h-6M51 37h-5.5"
        fill="none"
        stroke={colors.outline}
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.38"
      />

      <path
        d="M20 46c7 3 17 3 24 0"
        fill="none"
        stroke={colors.collar}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="50"
        r="2.8"
        fill={`url(#${uid}-tag)`}
        stroke={colors.tagOutline}
        strokeWidth="0.8"
      />
      <circle cx="31.1" cy="49.2" r="0.7" fill="#FFFFFF" opacity="0.55" />
    </svg>
  );
}
