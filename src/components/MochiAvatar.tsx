import { useId } from 'react';
import { PET_CONFIG } from '../config/pet.config';

interface MochiAvatarProps {
  className?: string;
  animated?: boolean;
}

/**
 * Compact 3D-shaded Mochi face for the navbar and message bubbles.
 * Matches MochiCat's soft cream-white volumetric look down to 18px.
 */
export function MochiAvatar({ className = 'h-10 w-10', animated = false }: MochiAvatarProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const { colors } = PET_CONFIG;

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-fur`} cx="36%" cy="26%" r="78%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.42" stopColor={colors.furLight} />
          <stop offset="0.75" stopColor={colors.fur} />
          <stop offset="1" stopColor="#CEC0AC" />
        </radialGradient>
        <radialGradient id={`${uid}-ear`} cx="44%" cy="30%" r="76%">
          <stop offset="0" stopColor="#EBD0CA" />
          <stop offset="1" stopColor="#BA8F88" />
        </radialGradient>
        <radialGradient id={`${uid}-iris`} cx="38%" cy="30%" r="76%">
          <stop offset="0" stopColor="#D5C0A3" />
          <stop offset="0.52" stopColor={colors.eye} />
          <stop offset="1" stopColor="#4A3B2E" />
        </radialGradient>
        <radialGradient id={`${uid}-nose`} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#EBB4AE" />
          <stop offset="1" stopColor="#A66B65" />
        </radialGradient>
        <linearGradient id={`${uid}-tag`} x1="28" y1="47" x2="37" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.56" stopColor={colors.tag} />
          <stop offset="1" stopColor="#B8B0A3" />
        </linearGradient>
      </defs>

      <ellipse cx="32" cy="59" rx="16" ry="2.4" fill="#0A0A0A" opacity="0.1" />

      <g className={animated ? 'mochi-cat-ear-left' : undefined}>
        <path
          d="M15 26C10 17 11 8 14 7c5 0 11 6 17 15Z"
          fill={`url(#${uid}-fur)`}
          stroke="#CFC2AE"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <path d="M17 23c-2-4-2-8 0-10 2 1 5 3 8 6Z" fill={`url(#${uid}-ear)`} />
      </g>
      <g className={animated ? 'mochi-cat-ear-right' : undefined}>
        <path
          d="M49 26c5-9 4-18 1-19-5 0-11 6-17 15Z"
          fill={`url(#${uid}-fur)`}
          stroke="#CFC2AE"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <path d="M47 23c2-4 2-8 0-10-2 1-5 3-8 6Z" fill={`url(#${uid}-ear)`} />
      </g>

      <ellipse
        cx="32"
        cy="31"
        rx="19.5"
        ry="18"
        fill={`url(#${uid}-fur)`}
        stroke="#CFC2AE"
        strokeWidth="0.75"
      />
      <path
        d="M17.5 23c-4.5 5-4.5 15-1 21"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />

      <g className={animated ? 'mochi-cat-blink' : undefined}>
        <ellipse cx="24" cy="31" rx="4.9" ry="5.5" fill="#181412" />
        <ellipse cx="40" cy="31" rx="4.9" ry="5.5" fill="#181412" />
        <ellipse cx="24" cy="31.5" rx="3.9" ry="4.4" fill={`url(#${uid}-iris)`} />
        <ellipse cx="40" cy="31.5" rx="3.9" ry="4.4" fill={`url(#${uid}-iris)`} />
        <ellipse cx="24" cy="31.9" rx="1.9" ry="3.1" fill="#13100E" />
        <ellipse cx="40" cy="31.9" rx="1.9" ry="3.1" fill="#13100E" />
        <circle cx="22.3" cy="28.1" r="1.25" fill="#FFFFFF" />
        <circle cx="38.3" cy="28.1" r="1.25" fill="#FFFFFF" />
      </g>

      <ellipse cx="17.8" cy="37.5" rx="3.6" ry="1.8" fill={colors.blush} opacity="0.28" />
      <ellipse cx="46.2" cy="37.5" rx="3.6" ry="1.8" fill={colors.blush} opacity="0.28" />
      <ellipse cx="32" cy="39.2" rx="5.8" ry="3.2" fill="#FFFDF9" opacity="0.65" />

      <path
        d="M30.5 39.5c.95-0.7 2.15-0.7 3.1 0-0.5 1.25-1.2 1.65-1.55 1.65s-1.05-0.4-1.55-1.65Z"
        fill={`url(#${uid}-nose)`}
      />
      <path
        d="M32 41.2c0 1.5-2.2 2-3.5 0.7M32 41.2c0 1.5 2.2 2 3.5 0.7"
        fill="none"
        stroke="#6C5F53"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M13 34h6M13 37h5.5M51 34h-6M51 37h-5.5"
        fill="none"
        stroke="#8F8375"
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.4"
      />

      <path
        d="M20 46c7 3 17 3 24 0"
        fill="none"
        stroke={colors.collar}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="50"
        r="2.8"
        fill={`url(#${uid}-tag)`}
        stroke="#A59D90"
        strokeWidth="0.6"
      />
      <circle cx="31.1" cy="49.2" r="0.7" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}
