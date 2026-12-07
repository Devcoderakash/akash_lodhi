import { useId } from 'react';
import { PET_CONFIG } from '../config/pet.config';

export type MochiMood = 'idle' | 'curious' | 'happy' | 'sleepy';

interface MochiCatProps {
  className?: string;
  animated?: boolean;
  mood?: MochiMood;
}

/**
 * Mochi's 3D-shaded cream-white cat portrait.
 * Uses multi-stop volumetric gradients, ambient occlusion shadows, and soft fur
 * tufts instead of harsh cartoon outlines so she blends natively onto the page.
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
        {/* Soft 3D head fur lighting (top-left studio key light) */}
        <radialGradient id={`${uid}-head-fur`} cx="36%" cy="26%" r="76%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.38" stopColor={colors.furLight} />
          <stop offset="0.72" stopColor={colors.fur} />
          <stop offset="1" stopColor="#CEC0AC" />
        </radialGradient>

        {/* Volumetric torso shading */}
        <radialGradient id={`${uid}-body-fur`} cx="40%" cy="28%" r="74%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor={colors.furLight} />
          <stop offset="0.78" stopColor="#EFE7D8" />
          <stop offset="1" stopColor="#C9BA9F" />
        </radialGradient>

        {/* Plush chest ruff */}
        <radialGradient id={`${uid}-chest`} cx="46%" cy="25%" r="75%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.65" stopColor="#FAF5EC" />
          <stop offset="1" stopColor="#E4D9C8" />
        </radialGradient>

        {/* Tail volumetric gradient */}
        <linearGradient id={`${uid}-tail`} x1="98" y1="122" x2="128" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C6B7A2" />
          <stop offset="0.45" stopColor={colors.fur} />
          <stop offset="0.85" stopColor="#FFFDF9" />
          <stop offset="1" stopColor="#E6DAC8" />
        </linearGradient>

        {/* Soft inner ear pink-beige depth */}
        <radialGradient id={`${uid}-ear-inner`} cx="44%" cy="32%" r="74%">
          <stop offset="0" stopColor="#EBD0CA" />
          <stop offset="0.65" stopColor="#D7B2AB" />
          <stop offset="1" stopColor="#B88E87" />
        </radialGradient>

        {/* Glossy multi-tone amber-hazel iris */}
        <radialGradient id={`${uid}-iris`} cx="38%" cy="30%" r="76%">
          <stop offset="0" stopColor="#D5C0A3" />
          <stop offset="0.48" stopColor={colors.eye} />
          <stop offset="0.86" stopColor="#5C4A3A" />
          <stop offset="1" stopColor="#2B221B" />
        </radialGradient>

        {/* 3D soft pink nose */}
        <radialGradient id={`${uid}-nose`} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#EBB4AE" />
          <stop offset="0.65" stopColor={colors.nose} />
          <stop offset="1" stopColor="#A66B65" />
        </radialGradient>

        {/* Matte collar */}
        <linearGradient id={`${uid}-collar`} x1="46" y1="71" x2="94" y2="77" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1B1B1B" />
          <stop offset="0.48" stopColor="#3B3B3B" />
          <stop offset="1" stopColor="#181818" />
        </linearGradient>

        {/* Brushed metallic MOCHI name tag */}
        <linearGradient id={`${uid}-tag`} x1="52" y1="79" x2="88" y2="93" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#EBE6DC" />
          <stop offset="1" stopColor="#B8B0A3" />
        </linearGradient>

        {/* Paws */}
        <radialGradient id={`${uid}-paw`} cx="38%" cy="28%" r="78%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#F6F0E6" />
          <stop offset="1" stopColor="#CFC2AE" />
        </radialGradient>

        {/* Soft ambient ground contact shadow */}
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0A0A0A" stopOpacity="0.16" />
          <stop offset="0.6" stopColor="#0A0A0A" stopOpacity="0.06" />
          <stop offset="1" stopColor="#0A0A0A" stopOpacity="0" />
        </radialGradient>

        {/* Soft ambient occlusion under head */}
        <radialGradient id={`${uid}-chin-ao`} cx="50%" cy="25%" r="70%">
          <stop offset="0" stopColor="#7C6E5D" stopOpacity="0.24" />
          <stop offset="1" stopColor="#7C6E5D" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="71" cy="127" rx="40" ry="7.5" fill={`url(#${uid}-shadow)`} />

      <g className={animated && !sleeping ? 'mochi-cat-float' : undefined}>
        {/* Plush curved tail (no heavy black outline) */}
        <g className={animated ? 'mochi-cat-tail' : undefined}>
          <path
            d="M99 116c15 7 28 0 28-12 0-10-10-15-17-8-5 5-3 13 4 15 4 1 7-1 9-4"
            fill="none"
            stroke="#C7B9A5"
            strokeWidth="8.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
          />
          <path
            d="M99 116c15 7 28 0 28-12 0-10-10-15-17-8-5 5-3 13 4 15 4 1 7-1 9-4"
            fill="none"
            stroke={`url(#${uid}-tail)`}
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M119 106c5-2 7-7 4-11"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M112 118c5-1 9-4 11-8"
            fill="none"
            stroke="#B9AA95"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.35"
          />
        </g>

        <g className={animated ? 'mochi-cat-breathe' : undefined}>
          {/* Soft 3D torso with subtle fur-edge rim */}
          <path
            d="M42 119C30 115 28 97 35 82c6-13 18-21 35-21s35 8 41 21c7 15 5 33-7 37-13 4-48 4-62 0Z"
            fill={`url(#${uid}-body-fur)`}
            stroke="#CFC2AE"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />

          {/* Fluffy chest ruff */}
          <path
            d="M52 76c6-5 30-5 36 0 5 9 2 22-8 28-5 3-15 3-20 0-10-6-13-19-8-28Z"
            fill={`url(#${uid}-chest)`}
          />
          {/* Subtle chest fur tufts */}
          <path
            d="M62 96c2 2.5 4 4.5 5 6.5M70 98v5M78 96c-2 2.5-4 4.5-5 6.5"
            fill="none"
            stroke="#CFC2AE"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Side fur contour tufts */}
          <path
            d="M36 94c-2.5 3.5-2.5 7.5 0 11M104 94c2.5 3.5 2.5 7.5 0 11"
            fill="none"
            stroke="#C7B9A5"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Studio rim highlight along left flank */}
          <path
            d="M41 88c3 11 8 19 16 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Chin ambient occlusion shadow */}
          <ellipse cx="70" cy="76" rx="22" ry="7" fill={`url(#${uid}-chin-ao)`} />

          {/* Front paws */}
          <ellipse
            cx="53"
            cy="116"
            rx="11"
            ry="6"
            fill={`url(#${uid}-paw)`}
            stroke="#CEC1AD"
            strokeWidth="0.8"
          />
          <ellipse
            cx="87"
            cy="116"
            rx="11"
            ry="6"
            fill={`url(#${uid}-paw)`}
            stroke="#CEC1AD"
            strokeWidth="0.8"
          />
          <path
            d="M49 115.2v2.8M53 115.2v3.6M57 115.2v2.8M83 115.2v2.8M87 115.2v3.6M91 115.2v2.8"
            fill="none"
            stroke="#B6A894"
            strokeWidth="0.85"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Minimal matte collar */}
          <path
            d="M46.5 72.8c9.5 5 37.5 5 47 0"
            fill="none"
            stroke={`url(#${uid}-collar)`}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M50 72.2c9 3.8 31 3.8 40 0"
            fill="none"
            stroke="#6C6C6C"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Tag drop shadow + metallic MOCHI name tag */}
          <rect x="52" y="80.6" width="36" height="13.5" rx="4.5" fill="#5A4F42" opacity="0.16" />
          <circle cx="70" cy="77.4" r="1.35" fill="none" stroke={colors.tagOutline} strokeWidth="0.8" />
          <path d="M70 78.7v0.8" stroke={colors.tagOutline} strokeWidth="0.9" strokeLinecap="round" />
          <rect
            x="51"
            y="79.2"
            width="38"
            height="13.5"
            rx="4.5"
            fill={`url(#${uid}-tag)`}
            stroke="#A59D90"
            strokeWidth="0.7"
          />
          <rect x="53.5" y="80.4" width="33" height="3.2" rx="1.6" fill="#FFFFFF" opacity="0.6" />
          <text
            x="70"
            y="88.1"
            textAnchor="middle"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="6.7"
            fontWeight="600"
            letterSpacing="0.45"
            fill="#1D1B19"
          >
            {name.toUpperCase()}
          </text>

          <g className="mochi-cat-head-reaction">
            <g className={animated ? 'mochi-cat-head' : undefined}>
              {/* Left ear */}
              <g className={animated && !sleeping ? 'mochi-cat-ear-left' : undefined}>
                <path
                  d="M42 32C37 22 36 12.5 39.5 9.5c4-2 12 4.5 19 14Z"
                  fill={`url(#${uid}-head-fur)`}
                  stroke="#CFC2AE"
                  strokeWidth="0.85"
                  strokeLinejoin="round"
                />
                <path
                  d="M45 27c-3-6-3-10.8-1-13 3 .8 7 4 10 8Z"
                  fill={`url(#${uid}-ear-inner)`}
                />
                <path
                  d="M45.5 23.5c2-1.5 4.2-1.2 6 .5"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </g>

              {/* Right ear */}
              <g className={animated && !sleeping ? 'mochi-cat-ear-right' : undefined}>
                <path
                  d="M98 32c5-10 6-19.5 2.5-22.5-4-2-12 4.5-19 14Z"
                  fill={`url(#${uid}-head-fur)`}
                  stroke="#CFC2AE"
                  strokeWidth="0.85"
                  strokeLinejoin="round"
                />
                <path
                  d="M95 27c3-6 3-10.8 1-13-3 .8-7 4-10 8Z"
                  fill={`url(#${uid}-ear-inner)`}
                />
                <path
                  d="M94.5 23.5c-2-1.5-4.2-1.2-6 .5"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </g>

              {/* Soft fluffy cheeks + head */}
              <path
                d="M70 16.5c18 0 31.5 11.5 32 27 .4 12.5-7 25.5-32 27.2-25-1.7-32.4-14.7-32-27.2.5-15.5 14-27 32-27Z"
                fill={`url(#${uid}-head-fur)`}
                stroke="#CFC2AE"
                strokeWidth="0.9"
              />
              {/* Soft cheek fluff highlights */}
              <path
                d="M43 26c-6 7.5-7 22-1 33"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path
                d="M65 21l-1.5 6M70 19.8v6.5M75 21l1.5 6"
                fill="none"
                stroke="#CFC2AE"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.4"
              />

              {sleeping ? (
                <g fill="none" stroke="#4F453B" strokeWidth="2" strokeLinecap="round">
                  <path d="M48.5 45c5 4.6 12.5 4.6 17.5 0" />
                  <path d="M74 45c5 4.6 12.5 4.6 17.5 0" />
                </g>
              ) : (
                <g className={animated ? 'mochi-cat-blink' : undefined}>
                  {/* Soft orbital socket shadow */}
                  <ellipse cx="56.5" cy="45.6" rx="9" ry="9.5" fill="#B5A694" opacity="0.22" />
                  <ellipse cx="83.5" cy="45.6" rx="9" ry="9.5" fill="#B5A694" opacity="0.22" />

                  {/* Glossy dark eye base */}
                  <ellipse cx="56.5" cy="45.2" rx="7.9" ry="8.7" fill="#181412" />
                  <ellipse cx="83.5" cy="45.2" rx="7.9" ry="8.7" fill="#181412" />

                  <g
                    className="mochi-cat-pupils"
                    style={{
                      transform: 'translate(var(--mochi-look-x, 0px), var(--mochi-look-y, 0px))',
                    }}
                  >
                    <ellipse cx="56.5" cy="46.1" rx="6.4" ry="7.1" fill={`url(#${uid}-iris)`} />
                    <ellipse cx="83.5" cy="46.1" rx="6.4" ry="7.1" fill={`url(#${uid}-iris)`} />
                    <ellipse cx="56.5" cy="46.5" rx="3.1" ry="5" fill="#13100E" />
                    <ellipse cx="83.5" cy="46.5" rx="3.1" ry="5" fill="#13100E" />
                    {/* Primary glossy studio catchlight */}
                    <circle cx="53.7" cy="40.9" r="1.95" fill="#FFFFFF" />
                    <circle cx="80.7" cy="40.9" r="1.95" fill="#FFFFFF" />
                    {/* Secondary bounce catchlight */}
                    <circle cx="59.4" cy="50.1" r="0.85" fill="#FFFFFF" opacity="0.82" />
                    <circle cx="86.4" cy="50.1" r="0.85" fill="#FFFFFF" opacity="0.82" />
                  </g>

                  {/* Soft upper lash line */}
                  <path
                    d="M49.2 39.8c4.4-2.4 9.5-2.4 14.3 0M76.5 39.8c4.8-2.4 9.9-2.4 14.3 0"
                    fill="none"
                    stroke="#3C322A"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    opacity="0.45"
                  />
                </g>
              )}

              {/* Soft natural rosy cheek warmth & plush muzzle */}
              <ellipse cx="45" cy="55.5" rx="6.2" ry="3.2" fill={colors.blush} opacity="0.32" />
              <ellipse cx="95" cy="55.5" rx="6.2" ry="3.2" fill={colors.blush} opacity="0.32" />
              <ellipse cx="70" cy="56.8" rx="9.5" ry="5.5" fill="#FFFDF9" opacity="0.72" />

              {/* Soft 3D pink nose */}
              <path
                d="M66.8 55.2c1.9-1.4 4.5-1.4 6.4 0-1 2.3-2.3 3.1-3.2 3.1s-2.2-.8-3.2-3.1Z"
                fill={`url(#${uid}-nose)`}
              />
              <ellipse cx="69" cy="54.9" rx="1" ry="0.55" fill="#FFFFFF" opacity="0.75" />

              {/* Gentle mouth */}
              <path
                d="M70 58.3c0 2.6-3.4 3.4-5.4 1.2M70 58.3c0 2.6 3.4 3.4 5.4 1.2"
                fill="none"
                stroke="#6C5F53"
                strokeWidth="1.15"
                strokeLinecap="round"
              />

              {/* Delicate whiskers */}
              <path
                d="M36 51c-9-3-15-4-20-4M36 55c-9 0-15 1-20 3M36 59c-8 2-13 5-17 8M104 51c9-3 15-4 20-4M104 55c9 0 15 1 20 3M104 59c8 2 13 5 17 8"
                fill="none"
                stroke="#8F8375"
                strokeWidth="0.75"
                strokeLinecap="round"
                opacity="0.42"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
