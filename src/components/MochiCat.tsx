import { useId } from 'react';
import { PET_CONFIG } from '../config/pet.config';

export type MochiMood = 'idle' | 'curious' | 'happy' | 'sleepy';

interface MochiCatProps {
  className?: string;
  animated?: boolean;
  mood?: MochiMood;
}

/**
 * Mochi — a naturally proportioned, cream-white sitting kitten rendered in
 * lightweight layered SVG. Avoids oversized cartoon eyes, thick outlines,
 * and plastic toy proportions in favour of realistic feline anatomy.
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
      viewBox="0 0 140 148"
      className={`mochi-cat-art ${mood === 'curious' ? 'mochi-cat-curious' : ''} ${
        sleeping ? 'mochi-cat-sleeping' : ''
      } ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Warm studio key light from upper-left across cream-ivory fur */}
        <radialGradient id={`${uid}-fur-head`} cx="38%" cy="28%" r="74%">
          <stop offset="0" stopColor="#FFFDF9" />
          <stop offset="0.45" stopColor={colors.furLight} />
          <stop offset="0.78" stopColor={colors.fur} />
          <stop offset="1" stopColor="#CFC1AC" />
        </radialGradient>

        <linearGradient id={`${uid}-fur-body`} x1="48" y1="62" x2="96" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFDF9" />
          <stop offset="0.48" stopColor="#F5EFE4" />
          <stop offset="0.82" stopColor="#E4D9C7" />
          <stop offset="1" stopColor="#C8B9A3" />
        </linearGradient>

        <radialGradient id={`${uid}-chest`} cx="45%" cy="22%" r="78%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#FBF7EF" />
          <stop offset="1" stopColor="#E2D6C3" />
        </radialGradient>

        <radialGradient id={`${uid}-haunch`} cx="35%" cy="35%" r="75%">
          <stop offset="0" stopColor="#F9F4EA" />
          <stop offset="0.68" stopColor="#E5DAC8" />
          <stop offset="1" stopColor="#C7B8A2" />
        </radialGradient>

        <linearGradient id={`${uid}-tail`} x1="88" y1="128" x2="128" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C9BA9F" />
          <stop offset="0.5" stopColor="#F2EADF" />
          <stop offset="1" stopColor="#FFFDF9" />
        </linearGradient>

        <radialGradient id={`${uid}-ear-inner`} cx="45%" cy="35%" r="75%">
          <stop offset="0" stopColor="#E6C6BF" />
          <stop offset="0.7" stopColor="#CFA7A0" />
          <stop offset="1" stopColor="#B0867F" />
        </radialGradient>

        {/* Natural feline hazel-amber iris (proportionate, not oversized) */}
        <radialGradient id={`${uid}-iris`} cx="42%" cy="38%" r="72%">
          <stop offset="0" stopColor="#D6C4A5" />
          <stop offset="0.45" stopColor="#9A8263" />
          <stop offset="0.85" stopColor="#5E4C39" />
          <stop offset="1" stopColor="#2C231B" />
        </radialGradient>

        <radialGradient id={`${uid}-nose`} cx="40%" cy="32%" r="72%">
          <stop offset="0" stopColor="#E8B3AD" />
          <stop offset="0.7" stopColor="#C98D87" />
          <stop offset="1" stopColor="#A26862" />
        </radialGradient>

        <radialGradient id={`${uid}-paw`} cx="40%" cy="28%" r="78%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.62" stopColor="#F5EFE5" />
          <stop offset="1" stopColor="#CFC1AD" />
        </radialGradient>

        <linearGradient id={`${uid}-tag`} x1="62" y1="74" x2="78" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#E6E1D6" />
          <stop offset="1" stopColor="#B8B0A2" />
        </linearGradient>

        {/* Soft floor contact shadow */}
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0A0A0A" stopOpacity="0.15" />
          <stop offset="0.55" stopColor="#0A0A0A" stopOpacity="0.06" />
          <stop offset="1" stopColor="#0A0A0A" stopOpacity="0" />
        </radialGradient>

        {/* Chin & neck ambient occlusion */}
        <radialGradient id={`${uid}-neck-ao`} cx="50%" cy="20%" r="75%">
          <stop offset="0" stopColor="#7B6D5C" stopOpacity="0.22" />
          <stop offset="1" stopColor="#7B6D5C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft contact shadow beneath sitting paws & haunches */}
      <ellipse cx="72" cy="135" rx="34" ry="6" fill={`url(#${uid}-shadow)`} />

      <g className={animated && !sleeping ? 'mochi-cat-float' : undefined}>
        {/* Graceful curved tail resting around the right haunch */}
        <g className={animated ? 'mochi-cat-tail' : undefined}>
          <path
            d="M88 128c17 3 32-4 34-16 1-8-6-13-12-8-4 3-3 10 3 12 3 1 6-1 8-3"
            fill="none"
            stroke="#C7B9A4"
            strokeWidth="6.4"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M88 128c17 3 32-4 34-16 1-8-6-13-12-8-4 3-3 10 3 12 3 1 6-1 8-3"
            fill="none"
            stroke={`url(#${uid}-tail)`}
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          <path
            d="M112 122c5-2 8-6 8-10"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        <g className={animated ? 'mochi-cat-breathe' : undefined}>
          {/* Back haunch curve (gives real seated cat depth) */}
          <path
            d="M52 94c-11 4-15 17-12 29 2 7 9 11 18 11h24c10 0 17-4 19-11 3-12-1-25-12-29Z"
            fill={`url(#${uid}-haunch)`}
          />

          {/* Slender seated feline torso */}
          <path
            d="M53 66c-6 10-9 26-7 44 1 11 4 21 9 23h30c5-2 8-12 9-23 2-18-1-34-7-44-6-6-28-6-34 0Z"
            fill={`url(#${uid}-fur-body)`}
          />

          {/* Fluffy chest ruff */}
          <path
            d="M57 67c5-3 21-3 26 0 4 9 2 22-5 28-4 3-12 3-16 0-7-6-9-19-5-28Z"
            fill={`url(#${uid}-chest)`}
          />
          {/* Fine fur texture strokes on chest & flanks */}
          <path
            d="M64 84c2 2.5 3.5 4.5 4.5 6.5M70 86v5M76 84c-2 2.5-3.5 4.5-4.5 6.5"
            fill="none"
            stroke="#CFC2AE"
            strokeWidth="0.85"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M49 98c-1.5 3-1.5 6.5 0 9.5M91 98c1.5 3 1.5 6.5 0 9.5"
            fill="none"
            stroke="#C7B9A5"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M52 78c-2 11-2 23 1 34"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Tucked front legs & delicate paws */}
          <path
            d="M59 95c-1 14-1 27 0 34M81 95c1 14 1 27 0 34"
            fill="none"
            stroke="#D6C9B6"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.55"
          />
          <ellipse cx="62" cy="132" rx="6.6" ry="3.8" fill={`url(#${uid}-paw)`} />
          <ellipse cx="78" cy="132" rx="6.6" ry="3.8" fill={`url(#${uid}-paw)`} />
          <path
            d="M59.5 131.5v2.2M62 131.5v2.6M64.5 131.5v2.2M75.5 131.5v2.2M78 131.5v2.6M80.5 131.5v2.2"
            fill="none"
            stroke="#B4A692"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.5"
          />

          {/* Neck ambient occlusion */}
          <ellipse cx="70" cy="69" rx="15" ry="5.5" fill={`url(#${uid}-neck-ao)`} />

          {/* Subtle thin collar & tiny MOCHI tag */}
          <path
            d="M55 66.5c6.5 3.6 23.5 3.6 30 0"
            fill="none"
            stroke="#262626"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M57 66.2c6 3 20 3 26 0"
            fill="none"
            stroke="#666666"
            strokeWidth="0.55"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="70" cy="69.6" r="0.9" fill="none" stroke="#9A9184" strokeWidth="0.6" />
          <rect
            x="61.5"
            y="70.8"
            width="17"
            height="7.5"
            rx="3.75"
            fill={`url(#${uid}-tag)`}
            stroke="#9C9488"
            strokeWidth="0.55"
          />
          <text
            x="70"
            y="76"
            textAnchor="middle"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="4.1"
            fontWeight="600"
            letterSpacing="0.35"
            fill="#1E1C1A"
          >
            {name.toUpperCase()}
          </text>

          {/* Head + Ears */}
          <g className="mochi-cat-head-reaction">
            <g className={animated ? 'mochi-cat-head' : undefined}>
              {/* Left pointed kitten ear */}
              <g className={animated && !sleeping ? 'mochi-cat-ear-left' : undefined}>
                <path
                  d="M49 33c-3-8.5-3.5-17.5-.5-20.5 3-1.5 9.5 4.5 14 13Z"
                  fill={`url(#${uid}-fur-head)`}
                />
                <path
                  d="M51 29.5c-2.2-5.5-2.2-10.5-.4-12.5 2.4.6 5.8 3.6 8.2 7.5Z"
                  fill={`url(#${uid}-ear-inner)`}
                />
                <path
                  d="M51.5 26.5c1.5-1.4 3.2-1.2 4.5.2"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </g>

              {/* Right pointed kitten ear */}
              <g className={animated && !sleeping ? 'mochi-cat-ear-right' : undefined}>
                <path
                  d="M91 33c3-8.5 3.5-17.5.5-20.5-3-1.5-9.5 4.5-14 13Z"
                  fill={`url(#${uid}-fur-head)`}
                />
                <path
                  d="M89 29.5c2.2-5.5 2.2-10.5.4-12.5-2.4.6-5.8 3.6-8.2 7.5Z"
                  fill={`url(#${uid}-ear-inner)`}
                />
                <path
                  d="M88.5 26.5c-1.5-1.4-3.2-1.2-4.5.2"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </g>

              {/* Naturally proportioned feline head with soft cheek tufts */}
              <path
                d="M70 21c13.5 0 22.5 8.8 23.2 21.2.4 7.8-3.8 16.2-11.2 20.5-4.4 2.6-8 3.6-12 3.6s-7.6-1-12-3.6c-7.4-4.3-11.6-12.7-11.2-20.5C47.5 29.8 56.5 21 70 21Z"
                fill={`url(#${uid}-fur-head)`}
              />
              {/* Fine fur strands on crown & cheeks */}
              <path
                d="M66.5 24.5l-1 4.5M70 23.8v5M73.5 24.5l1 4.5"
                fill="none"
                stroke="#CFC2AE"
                strokeWidth="0.8"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M49 32c-3 6-3 14.5 1.5 21.5M91 32c3 6 3 14.5-1.5 21.5"
                fill="none"
                stroke="#FFFDF9"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Proportionate, expressive almond feline eyes */}
              {sleeping ? (
                <g fill="none" stroke="#5A4F44" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M54.5 43.2c3.2 2.4 7.4 2.4 10.2 0" />
                  <path d="M75.3 43.2c3.2 2.4 7.4 2.4 10.2 0" />
                </g>
              ) : (
                <g className={animated ? 'mochi-cat-blink' : undefined}>
                  {/* Subtle orbital fur shadow */}
                  <ellipse cx="59.5" cy="42.4" rx="6.2" ry="5.1" fill="#B8A996" opacity="0.22" />
                  <ellipse cx="80.5" cy="42.4" rx="6.2" ry="5.1" fill="#B8A996" opacity="0.22" />

                  {/* Almond eye shape */}
                  <path
                    d="M54 42.4c1.8-3.8 8.8-3.8 11 0-2 3.8-9 3.8-11 0Z"
                    fill="#1C1714"
                  />
                  <path
                    d="M75 42.4c2.2-3.8 9.2-3.8 11 0-2 3.8-9 3.8-11 0Z"
                    fill="#1C1714"
                  />

                  <g
                    className="mochi-cat-pupils"
                    style={{
                      transform: 'translate(var(--mochi-look-x, 0px), var(--mochi-look-y, 0px))',
                    }}
                  >
                    <ellipse cx="59.5" cy="42.4" rx="3.9" ry="3.6" fill={`url(#${uid}-iris)`} />
                    <ellipse cx="80.5" cy="42.4" rx="3.9" ry="3.6" fill={`url(#${uid}-iris)`} />
                    {/* Natural feline pupil */}
                    <ellipse cx="59.5" cy="42.5" rx="1.65" ry="2.75" fill="#120F0D" />
                    <ellipse cx="80.5" cy="42.5" rx="1.65" ry="2.75" fill="#120F0D" />
                    {/* Crisp studio catchlights */}
                    <circle cx="57.9" cy="40.9" r="1.05" fill="#FFFFFF" />
                    <circle cx="78.9" cy="40.9" r="1.05" fill="#FFFFFF" />
                    <circle cx="61.1" cy="43.8" r="0.45" fill="#FFFFFF" opacity="0.75" />
                    <circle cx="82.1" cy="43.8" r="0.45" fill="#FFFFFF" opacity="0.75" />
                  </g>

                  {/* Delicate upper lash line */}
                  <path
                    d="M53.8 41.8c2.2-3.2 9.2-3.2 11.4 0M74.8 41.8c2.2-3.2 9.2-3.2 11.4 0"
                    fill="none"
                    stroke="#3E332A"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                </g>
              )}

              {/* Soft natural muzzle pads */}
              <ellipse cx="66.8" cy="53.6" rx="4.2" ry="3" fill="#FFFDF9" opacity="0.8" />
              <ellipse cx="73.2" cy="53.6" rx="4.2" ry="3" fill="#FFFDF9" opacity="0.8" />

              {/* Small natural pink cat nose */}
              <path
                d="M67.7 50.8c1.4-.9 3.2-.9 4.6 0-.7 1.7-1.6 2.3-2.3 2.3s-1.6-.6-2.3-2.3Z"
                fill={`url(#${uid}-nose)`}
              />
              <ellipse cx="69.3" cy="50.5" rx="0.75" ry="0.4" fill="#FFFFFF" opacity="0.72" />

              {/* Delicate feline mouth */}
              <path
                d="M70 53.1v1.2M70 54.3c0 1.6-2.3 2.1-3.6.7M70 54.3c0 1.6 2.3 2.1 3.6.7"
                fill="none"
                stroke="#7A6C5E"
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              {/* Fine natural whiskers */}
              <path
                d="M52 51c-7.5-1.8-13-2.2-17.5-1.8M52 53.6c-7.5 0-13 .8-17.5 2.2M52.5 56.2c-6.5 1.5-11 3.5-14.5 5.5M88 51c7.5-1.8 13-2.2 17.5-1.8M88 53.6c7.5 0 13 .8 17.5 2.2M87.5 56.2c6.5 1.5 11 3.5 14.5 5.5"
                fill="none"
                stroke="#8F8274"
                strokeWidth="0.6"
                strokeLinecap="round"
                opacity="0.45"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
