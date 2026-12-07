export type MochiMood = 'idle' | 'curious' | 'happy' | 'sleepy';

interface MochiCatProps {
  className?: string;
  animated?: boolean;
  mood?: MochiMood;
}

/**
 * Mochi — smooth matte-3D kawaii white cat matching Akash's exact visual
 * reference: wide rounded head, pointed-but-rounded white ears, wide-set
 * glossy black bead eyes, tiny wavy ω mouth, chubby standing body, short
 * arms & stubby feet, curved white tail, and soft neutral grey 3D shading.
 */
export function MochiCat({
  className = 'h-32 w-32',
  animated = false,
  mood = 'idle',
}: MochiCatProps) {
  const sleeping = mood === 'sleepy';
  const waving = mood === 'curious' || mood === 'happy';

  return (
    <svg
      viewBox="0 0 140 152"
      className={`mochi-cat-art ${mood === 'curious' ? 'mochi-cat-curious' : ''} ${
        sleeping ? 'mochi-cat-sleeping' : ''
      } ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Pure white matte-3D studio lighting (top-left key light, soft grey shade) */}
        <radialGradient id="mochi3d-head" cx="38%" cy="28%" r="74%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.54" stopColor="#F7F8FA" />
          <stop offset="0.82" stopColor="#E4E7EC" />
          <stop offset="1" stopColor="#CDD2DA" />
        </radialGradient>

        <radialGradient id="mochi3d-ear" cx="35%" cy="25%" r="80%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.65" stopColor="#ECEEF2" />
          <stop offset="1" stopColor="#CFD4DC" />
        </radialGradient>

        <linearGradient id="mochi3d-ear-crease" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0" stopColor="#D6DBE3" />
          <stop offset="1" stopColor="#ECEEF2" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="mochi3d-body" cx="40%" cy="28%" r="76%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.56" stopColor="#F3F5F8" />
          <stop offset="0.86" stopColor="#DFE3E9" />
          <stop offset="1" stopColor="#C8CDD6" />
        </radialGradient>

        <radialGradient id="mochi3d-limb" cx="35%" cy="28%" r="78%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#EFF1F5" />
          <stop offset="1" stopColor="#CBD0D8" />
        </radialGradient>

        <linearGradient id="mochi3d-tail" x1="88" y1="130" x2="118" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C8CDD6" />
          <stop offset="0.5" stopColor="#EEF0F4" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>

        <radialGradient id="mochi3d-eye" cx="34%" cy="28%" r="72%">
          <stop offset="0" stopColor="#3B3D42" />
          <stop offset="0.45" stopColor="#17181B" />
          <stop offset="1" stopColor="#09090B" />
        </radialGradient>

        {/* Soft grey ambient contact shadow under feet */}
        <radialGradient id="mochi3d-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0A0A0A" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="#0A0A0A" stopOpacity="0.08" />
          <stop offset="1" stopColor="#0A0A0A" stopOpacity="0" />
        </radialGradient>

        {/* Neck cast shadow under the big round head */}
        <radialGradient id="mochi3d-neck-shadow" cx="50%" cy="20%" r="70%">
          <stop offset="0" stopColor="#4B515C" stopOpacity="0.28" />
          <stop offset="1" stopColor="#4B515C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft floor shadow */}
      <ellipse cx="70" cy="141" rx="28" ry="5.5" fill="url(#mochi3d-shadow)" />

      <g className={animated && !sleeping ? 'mochi-cat-float' : undefined}>
        {/* Cute smooth curved white tail on bottom-right */}
        <g className={animated ? 'mochi-cat-tail' : undefined}>
          <path
            d="M89 124c11 2 20-3 22-12 1-5-2-9-6-8-4 1-5 5-3 9"
            fill="none"
            stroke="#C7CCD5"
            strokeWidth="12.6"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M89 124c11 2 20-3 22-12 1-5-2-9-6-8-4 1-5 5-3 9"
            fill="none"
            stroke="url(#mochi3d-tail)"
            strokeWidth="11.2"
            strokeLinecap="round"
          />
        </g>

        <g className={animated ? 'mochi-cat-breathe' : undefined}>
          {/* Left short chubby leg & foot */}
          <path
            d="M52 122c-1 8 0 15 4 17 4 1.5 10 1 12-2 1.5-2.5 1-9 0-15Z"
            fill="url(#mochi3d-limb)"
          />
          {/* Right short chubby leg & foot */}
          <path
            d="M72 122c-1 6-1.5 12.5 0 15 2 3 8 3.5 12 2 4-2 5-9 4-17Z"
            fill="url(#mochi3d-limb)"
          />

          {/* Small cute chubby white body */}
          <path
            d="M47 92c-3 8-4 21 0 30 3 6 11 8 23 8s20-2 23-8c4-9 3-22 0-30-5-5-41-5-46 0Z"
            fill="url(#mochi3d-body)"
          />

          {/* Left short arm */}
          <path
            d="M49 95c-6 4-10 12-7 17 2.5 3.5 7 1.5 9-4 1.5-4 1-9-2-13Z"
            fill="url(#mochi3d-limb)"
          />

          {/* Right short arm (gently waves when curious/happy) */}
          <g className={animated && waving ? 'mochi-cat-paw-wave' : undefined}>
            <path
              d="M91 95c6 4 10 12 7 17-2.5 3.5-7 1.5-9-4-1.5-4-1-9 2-13Z"
              fill="url(#mochi3d-limb)"
            />
          </g>

          {/* Soft ambient occlusion shadow cast by head onto neck/chest */}
          <ellipse cx="70" cy="94" rx="22" ry="6.5" fill="url(#mochi3d-neck-shadow)" />

          {/* Big rounded head + pointed-but-rounded white ears */}
          <g className="mochi-cat-head-reaction">
            <g className={animated ? 'mochi-cat-head' : undefined}>
              {/* Left ear */}
              <g className={animated && !sleeping ? 'mochi-cat-ear-left' : undefined}>
                <path
                  d="M31 46c-3-13-2.5-25 2.5-27.5 5-2.2 15.5 4.5 23 13Z"
                  fill="url(#mochi3d-ear)"
                />
                <path
                  d="M35.5 41c-1.8-8-1.2-15.5 1.8-17 3-1.2 9.2 3 13.8 8.5Z"
                  fill="url(#mochi3d-ear-crease)"
                  opacity="0.7"
                />
              </g>

              {/* Right ear */}
              <g className={animated && !sleeping ? 'mochi-cat-ear-right' : undefined}>
                <path
                  d="M109 46c3-13 2.5-25-2.5-27.5-5-2.2-15.5 4.5-23 13Z"
                  fill="url(#mochi3d-ear)"
                />
                <path
                  d="M104.5 41c1.8-8 1.2-15.5-1.8-17-3-1.2-9.2 3-13.8 8.5Z"
                  fill="url(#mochi3d-ear-crease)"
                  opacity="0.7"
                />
              </g>

              {/* Wide smooth rounded 3D head */}
              <path
                d="M70 25c24.5 0 42 13.5 42 34.5 0 20.5-17 34-42 34s-42-13.5-42-34C28 38.5 45.5 25 70 25Z"
                fill="url(#mochi3d-head)"
              />

              {/* Subtle 3D top-left sheen */}
              <ellipse
                cx="56"
                cy="38"
                rx="18"
                ry="8"
                transform="rotate(-14 56 38)"
                fill="#FFFFFF"
                opacity="0.55"
              />

              {/* Minimal facial features: wide-set black glossy oval eyes + tiny wavy ω mouth */}
              {sleeping ? (
                <g fill="none" stroke="#1B1C20" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M40 62c3 2.6 7.5 2.6 10.5 0" />
                  <path d="M89.5 62c3 2.6 7.5 2.6 10.5 0" />
                </g>
              ) : (
                <g className={animated ? 'mochi-cat-blink' : undefined}>
                  <g
                    className="mochi-cat-pupils"
                    style={{
                      transform: 'translate(var(--mochi-look-x, 0px), var(--mochi-look-y, 0px))',
                    }}
                  >
                    {/* Left glossy oval eye */}
                    <ellipse cx="45" cy="61.5" rx="5.2" ry="6" fill="url(#mochi3d-eye)" />
                    <ellipse
                      cx="43.3"
                      cy="59.2"
                      rx="1.6"
                      ry="1.2"
                      transform="rotate(-20 43.3 59.2)"
                      fill="#FFFFFF"
                      opacity="0.45"
                    />

                    {/* Right glossy oval eye */}
                    <ellipse cx="95" cy="61.5" rx="5.2" ry="6" fill="url(#mochi3d-eye)" />
                    <ellipse
                      cx="93.3"
                      cy="59.2"
                      rx="1.6"
                      ry="1.2"
                      transform="rotate(-20 93.3 59.2)"
                      fill="#FFFFFF"
                      opacity="0.45"
                    />
                  </g>
                </g>
              )}

              {/* Subtle 3D mouth shadow + tiny cute wavy ω mouth */}
              <path
                d="M61.5 65.8c2.2 3.2 6.8 3.2 8.5-.4 1.7 3.6 6.3 3.6 8.5.4"
                fill="none"
                stroke="#B8BEC8"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.45"
              />
              <path
                d="M61.5 65c2.2 3.2 6.8 3.2 8.5-.4 1.7 3.6 6.3 3.6 8.5.4"
                fill="none"
                stroke="#18191C"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
