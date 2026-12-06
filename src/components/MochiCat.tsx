import { useId } from 'react';
import { PET_CONFIG } from '../config/pet.config';

export type MochiMood = 'idle' | 'curious' | 'happy' | 'sleepy';

interface MochiCatProps {
  className?: string;
  animated?: boolean;
  mood?: MochiMood;
}

/**
 * Mochi's full-body portrait. Layered SVG gradients and fine fur marks keep
 * her soft and dimensional from 52px in the chat header to 112px on the page,
 * without a heavy 3D model or raster asset.
 */
export function MochiCat({
  className = 'h-32 w-32',
  animated = false,
  mood = 'idle',
}: MochiCatProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const { colors, name } = PET_CONFIG;
  const sleeping = mood === 'sleepy';

  return (
    <svg
      viewBox="0 0 140 140"
      className={`mochi-cat-art ${mood === 'curious' ? 'mochi-cat-curious' : ''} ${
        sleeping ? 'mochi-cat-sleeping' : ''
      } ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${uid}-fur`} cx="35%" cy="24%" r="80%">
          <stop offset="0" stopColor={colors.furLight} />
          <stop offset="0.52" stopColor={colors.fur} />
          <stop offset="1" stopColor={colors.furShade} />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="70" y1="63" x2="70" y2="125" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="0.56" stopColor="#F5EFE4" />
          <stop offset="1" stopColor="#DDD3C3" />
        </linearGradient>
        <linearGradient id={`${uid}-tail`} x1="102" y1="121" x2="127" y2="91" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={colors.furShade} />
          <stop offset="0.55" stopColor={colors.fur} />
          <stop offset="1" stopColor={colors.furLight} />
        </linearGradient>
        <radialGradient id={`${uid}-ear`} cx="42%" cy="28%" r="78%">
          <stop offset="0" stopColor="#E8CDC6" />
          <stop offset="1" stopColor={colors.earInner} />
        </radialGradient>
        <radialGradient id={`${uid}-iris`} cx="38%" cy="30%" r="78%">
          <stop offset="0" stopColor={colors.eyeLight} />
          <stop offset="0.58" stopColor={colors.eye} />
          <stop offset="1" stopColor="#5E4E3E" />
        </radialGradient>
        <linearGradient id={`${uid}-tag`} x1="52" y1="79" x2="88" y2="93" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F7F4ED" />
          <stop offset="0.56" stopColor={colors.tag} />
          <stop offset="1" stopColor="#B8B0A3" />
        </linearGradient>
        <radialGradient id={`${uid}-paw`} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#E4DACB" />
        </radialGradient>
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={colors.outline} stopOpacity="0.16" />
          <stop offset="1" stopColor={colors.outline} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="72" cy="129" rx="38" ry="6.5" fill={`url(#${uid}-shadow)`} />

      <g className={animated && !sleeping ? 'mochi-cat-float' : undefined}>
        <g className={animated ? 'mochi-cat-tail' : undefined}>
          <path
            d="M100 116c14 7 27 0 27-12 0-10-10-15-17-8-5 5-3 13 4 15 4 1 7-1 9-4"
            fill="none"
            stroke={colors.outline}
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M100 116c14 7 27 0 27-12 0-10-10-15-17-8-5 5-3 13 4 15 4 1 7-1 9-4"
            fill="none"
            stroke={`url(#${uid}-tail)`}
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M118 119c4-2 6-5 6-9M123 108c2-1 3-3 3-5"
            fill="none"
            stroke={colors.furShade}
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M121 104c5-2 6-7 3-10"
            fill="none"
            stroke={colors.furHighlight}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>

        <g className={animated ? 'mochi-cat-breathe' : undefined}>
          <path
            d="M43 119C31 116 28 99 35 83c6-14 18-22 35-22s35 8 41 22c7 16 4 33-8 36-12 4-43 4-60 0Z"
            fill={`url(#${uid}-body)`}
            stroke={colors.outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M55 77c7-6 23-6 30 0 4 8 1 19-7 24-4 3-12 3-16 0-8-5-11-16-7-24Z"
            fill={colors.furHighlight}
            opacity="0.48"
          />
          <path
            d="M61 98c2 2 4 4 5 6M70 101v4M79 98c-2 2-4 4-5 6"
            fill="none"
            stroke={colors.furShade}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d="M38 96c-3 3-3 7 0 10M102 96c3 3 3 7 0 10"
            fill="none"
            stroke={colors.furShade}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M43 90c3 11 9 18 17 23"
            fill="none"
            stroke={colors.furHighlight}
            strokeWidth="2.3"
            strokeLinecap="round"
            opacity="0.36"
          />
          <path
            d="M100 88c-1 12-7 21-16 27"
            fill="none"
            stroke={colors.furShade}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.3"
          />

          <ellipse cx="70" cy="75.5" rx="16" ry="3.2" fill={colors.furShade} opacity="0.18" />

          <ellipse
            cx="53"
            cy="116"
            rx="10.5"
            ry="5.7"
            fill={`url(#${uid}-paw)`}
            stroke={colors.outline}
            strokeWidth="2.1"
          />
          <ellipse
            cx="87"
            cy="116"
            rx="10.5"
            ry="5.7"
            fill={`url(#${uid}-paw)`}
            stroke={colors.outline}
            strokeWidth="2.1"
          />
          <path
            d="M49 115.4v2.8M53 115.4v3.6M57 115.4v2.8M83 115.4v2.8M87 115.4v3.6M91 115.4v2.8"
            fill="none"
            stroke={colors.outline}
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.3"
          />

          <path
            d="M47 72.8c9 5 37 5 46 0"
            fill="none"
            stroke={colors.collar}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M49.5 72.5c9 4 32 4 41 0"
            fill="none"
            stroke={colors.collarLight}
            strokeWidth="1"
            strokeLinecap="round"
          />

          <circle cx="70" cy="77.4" r="1.35" fill="none" stroke={colors.tagOutline} strokeWidth="0.8" />
          <path d="M70 78.7v0.8" stroke={colors.tagOutline} strokeWidth="0.9" strokeLinecap="round" />
          <rect
            x="51"
            y="79.3"
            width="38"
            height="13.5"
            rx="4.5"
            fill={`url(#${uid}-tag)`}
            stroke={colors.tagOutline}
            strokeWidth="1"
          />
          <rect x="53.5" y="80.6" width="33" height="3.3" rx="1.65" fill="#FFFFFF" opacity="0.46" />
          <text
            x="70"
            y="88.2"
            textAnchor="middle"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="6.8"
            fontWeight="600"
            letterSpacing="0.35"
            fill={colors.outline}
          >
            {name.toUpperCase()}
          </text>

          <g className="mochi-cat-head-reaction">
            <g className={animated ? 'mochi-cat-head' : undefined}>
              <g className={animated && !sleeping ? 'mochi-cat-ear-left' : undefined}>
                <path
                  d="M43 31C38 22 37 13 40 10c4-2 11 4 18 13Z"
                  fill={`url(#${uid}-fur)`}
                  stroke={colors.outline}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M45.5 26.5c-3-6-3-10.5-1.2-12.6 3 .8 6.8 3.8 9.6 7.6Z" fill={`url(#${uid}-ear)`} />
                <path
                  d="M47 23c-1-2.5-1-5 0-7M50 24c0-2.2 1-4 2-5.5"
                  fill="none"
                  stroke={colors.nose}
                  strokeWidth="0.55"
                  strokeLinecap="round"
                  opacity="0.4"
                />
                <path
                  d="M45 18c2-2 4-2 6 0"
                  fill="none"
                  stroke={colors.furHighlight}
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>
              <g className={animated && !sleeping ? 'mochi-cat-ear-right' : undefined}>
                <path
                  d="M97 31c5-9 6-18 3-21-4-2-11 4-18 13Z"
                  fill={`url(#${uid}-fur)`}
                  stroke={colors.outline}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M94.5 26.5c3-6 3-10.5 1.2-12.6-3 .8-6.8 3.8-9.6 7.6Z" fill={`url(#${uid}-ear)`} />
                <path
                  d="M93 23c1-2.5 1-5 0-7M90 24c0-2.2-1-4-2-5.5"
                  fill="none"
                  stroke={colors.nose}
                  strokeWidth="0.55"
                  strokeLinecap="round"
                  opacity="0.4"
                />
                <path
                  d="M95 18c-2-2-4-2-6 0"
                  fill="none"
                  stroke={colors.furHighlight}
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>

              <ellipse
                cx="70"
                cy="44"
                rx="31"
                ry="27.5"
                fill={`url(#${uid}-fur)`}
                stroke={colors.outline}
                strokeWidth="2.4"
              />
              <path
                d="M45.5 24c-8.5 8-8.5 26.5-1 37"
                fill="none"
                stroke={colors.furHighlight}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.42"
              />
              <path
                d="M64 23l-2 7M70 21.2v8M76 23l2 7"
                fill="none"
                stroke={colors.furShade}
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.38"
              />

              {sleeping ? (
                <g fill="none" stroke={colors.outline} strokeWidth="2.4" strokeLinecap="round">
                  <path d="M48.5 45c5 5 12.5 5 17.5 0" />
                  <path d="M74 45c5 5 12.5 5 17.5 0" />
                </g>
              ) : (
                <g className={animated ? 'mochi-cat-blink' : undefined}>
                  <ellipse cx="56.5" cy="45.2" rx="7.8" ry="8.6" fill={colors.pupil} />
                  <ellipse cx="83.5" cy="45.2" rx="7.8" ry="8.6" fill={colors.pupil} />
                  <g
                    className="mochi-cat-pupils"
                    style={{
                      transform: 'translate(var(--mochi-look-x, 0px), var(--mochi-look-y, 0px))',
                    }}
                  >
                    <ellipse cx="56.5" cy="46.2" rx="6" ry="6.8" fill={`url(#${uid}-iris)`} />
                    <ellipse cx="83.5" cy="46.2" rx="6" ry="6.8" fill={`url(#${uid}-iris)`} />
                    <ellipse cx="56.5" cy="46.7" rx="2.8" ry="4.8" fill={colors.pupil} />
                    <ellipse cx="83.5" cy="46.7" rx="2.8" ry="4.8" fill={colors.pupil} />
                    <circle cx="53.9" cy="40.8" r="1.75" fill="#FFFFFF" />
                    <circle cx="80.9" cy="40.8" r="1.75" fill="#FFFFFF" />
                    <circle cx="59.6" cy="50.3" r="0.8" fill="#FFFFFF" opacity="0.78" />
                    <circle cx="86.6" cy="50.3" r="0.8" fill="#FFFFFF" opacity="0.78" />
                  </g>
                  <path
                    d="M49.3 39.7c4.4-2.4 9.4-2.4 14.2 0M76.8 39.7c4.8-2.4 9.8-2.4 14.2 0"
                    fill="none"
                    stroke={colors.outline}
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.28"
                  />
                </g>
              )}

              <ellipse cx="44.5" cy="55.5" rx="6" ry="3" fill={colors.furShade} opacity="0.18" />
              <ellipse cx="95.5" cy="55.5" rx="6" ry="3" fill={colors.furShade} opacity="0.18" />
              <ellipse cx="70" cy="56.8" rx="9.2" ry="5.2" fill={colors.furLight} opacity="0.5" />

              <path
                d="M66.9 55.4c1.8-1.3 4.4-1.3 6.2 0-1 2.2-2.3 2.9-3.1 2.9s-2.1-.7-3.1-2.9Z"
                fill={colors.nose}
                stroke={colors.outline}
                strokeWidth="0.7"
                strokeLinejoin="round"
              />
              <ellipse cx="69.1" cy="55.1" rx="0.9" ry="0.5" fill="#FFFFFF" opacity="0.7" />
              <path
                d="M70 58.4c0 2.7-3.5 3.5-5.6 1.2M70 58.4c0 2.7 3.5 3.5 5.6 1.2"
                fill="none"
                stroke={colors.outline}
                strokeWidth="1.3"
                strokeLinecap="round"
              />

              <path
                d="M35 51c-9-3-15-4-20-4M35 55c-9 0-15 1-20 3M35 59c-8 2-13 5-17 8M105 51c9-3 15-4 20-4M105 55c9 0 15 1 20 3M105 59c8 2 13 5 17 8"
                fill="none"
                stroke={colors.outline}
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.35"
              />
              <path
                d="M64.8 53.2h.1M75.2 53.2h.1M70 54.2h.1"
                stroke={colors.outline}
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.3"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
