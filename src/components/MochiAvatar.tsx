interface MochiAvatarProps {
  className?: string;
  animated?: boolean;
}

/**
 * Compact 3D kawaii Mochi face matching the exact reference silhouette
 * for the navbar button and message bubbles.
 */
export function MochiAvatar({ className = 'h-10 w-10', animated = false }: MochiAvatarProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="mochi3d-av-head" cx="38%" cy="28%" r="76%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.58" stopColor="#F5F6F8" />
          <stop offset="1" stopColor="#CFD4DC" />
        </radialGradient>
        <radialGradient id="mochi3d-av-eye" cx="34%" cy="28%" r="72%">
          <stop offset="0" stopColor="#3B3D42" />
          <stop offset="0.5" stopColor="#141518" />
          <stop offset="1" stopColor="#09090B" />
        </radialGradient>
      </defs>

      <ellipse cx="32" cy="56" rx="16" ry="2.6" fill="#0A0A0A" opacity="0.12" />

      <g className={animated ? 'mochi-cat-ear-left' : undefined}>
        <path d="M12 29c-2-8-1.5-15 1.8-16.5 3.2-1.4 9.5 3 14 8.5Z" fill="url(#mochi3d-av-head)" />
      </g>
      <g className={animated ? 'mochi-cat-ear-right' : undefined}>
        <path d="M52 29c2-8 1.5-15-1.8-16.5-3.2-1.4-9.5 3-14 8.5Z" fill="url(#mochi3d-av-head)" />
      </g>

      <path
        d="M32 16c14.5 0 24.5 8 24.5 20.5S46.5 56 32 56 7.5 49 7.5 36.5 17.5 16 32 16Z"
        fill="url(#mochi3d-av-head)"
      />

      <g className={animated ? 'mochi-cat-blink' : undefined}>
        <ellipse cx="18.5" cy="37.5" rx="3" ry="3.5" fill="url(#mochi3d-av-eye)" />
        <ellipse cx="45.5" cy="37.5" rx="3" ry="3.5" fill="url(#mochi3d-av-eye)" />
        <circle cx="17.5" cy="36.2" r="0.8" fill="#FFFFFF" opacity="0.45" />
        <circle cx="44.5" cy="36.2" r="0.8" fill="#FFFFFF" opacity="0.45" />
      </g>

      <path
        d="M27.2 39.8c1.3 1.9 3.9 1.9 4.8-.2.9 2.1 3.5 2.1 4.8.2"
        fill="none"
        stroke="#18191C"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
