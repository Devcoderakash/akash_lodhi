# Hyperframes Composition Brief: Akash Lodhi Portfolio

## Objective
Create a short SaaS-style launch brag video for Akash Lodhi's developer portfolio.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — 1920x1080
- Duration: 20 seconds

## Source Material
- Project root: `/Users/akashlodhi/PORTFOLIO`
- Primary files read: `index.html`, `src/index.css`, `src/data/portfolio.ts`, `src/data/projects.ts`, `src/App.tsx`, `package.json`
- Product name: Akash Lodhi (Portfolio)
- Tagline / strongest claim: "I don't follow the blueprint. I create new ones."
- Key UI or visual moment to recreate: The bold hero name treatment with orange dot + the real shipped project cards (StockIN, Homi, VoltRoute) with actual screenshots; the stats strip (21 projects / 14 credentials / 2nd runner-up).
- Copy that must appear verbatim:
  - "I don't follow the blueprint. I create new ones." (headline, may be split across two lines as in site)
  - "Let's build something real." (CTA)
  - "Akash Lodhi"
  - "Developer / Product thinker / Entrepreneur" (role line)
  - "21" "Projects built" / "14" "Verified credentials" / "2nd" "Runner-up · NIT Nagpur" (real stats)

## Creative Direction
- Tone preset: app-store
- Creative direction: clean premium SaaS product launch for a developer portfolio
- Interpretation: Confident, structured, feature-card clean. Smooth slides and crisp reveals, no chaos. Copy is declarative and grounded in real portfolio claims. Motion is snappy-in then holds for readability; restraint reads as premium.
- Angle: Treat the portfolio like a SaaS product launch — crisp proof, real screens, confident copy. A builder who ships products, presented like a product.
- Hook: Big name slam "AKASH LODHI" like a product wordmark with the orange dot, plus "Portfolio, shipped like a product."
- Outro / punchline: "Let's build something real." + Akash Lodhi / role line. Clean confident close.
- Avoid:
  - Generic SaaS language ("streamline your workflow" etc.)
  - Abstract filler visuals
  - Unrelated visual redesign
  - Invented metrics/claims not in the project

## Visual Identity
- Background: #FFFFFF
- Text: #111111 (primary), #6B6B6B (muted)
- Accent: #F2551D (signature orange-red), accent text #B93A0B
- Display font: Inter Tight (Google Fonts; load via @font-face or Google font link in composition) — fallback Inter
- Body/mono font: JetBrains Mono (Google Fonts) — fallback Space Mono (bundled) acceptable if needed, but prefer JetBrains Mono
- Visual references from the project: oversized uppercase name with orange period dot; blueprint/grid motif; thin borders; mono kicker labels like "FIG. 01 / ..."; portrait frame with grid overlay; real project screenshot cards.

## Storyboard
Use the storyboard in `brag-output/brag-plan.md` as the creative contract.

Scene summary:
1. Name Hook — 3.0s — "AKASH LODHI" wordmark slam + orange dot + role line + "Portfolio, shipped like a product."
2. The Thesis — 4.5s — Real headline "I don't follow the blueprint. / I create new ones." + portrait image with blueprint grid treatment.
3. Proof Stats — 5.3s — "21 Projects built", "14 Verified credentials", "2nd Runner-up · NIT Nagpur" appear one by one.
4. Shipped Products — 4.4s — Real screenshots for StockIN, Homi, VoltRoute slide in as product cards (real UI/visual).
5. CTA Outro — 2.8s — "Let's build something real." + Akash Lodhi + role line + Bhopal, India.

## Audio
- Audio role: warm business bed + sparse professional accents
- Audio arc: gentle start → steady support through proof/showcase → soft fade under CTA
- Music: `assets/music/happy-beats-business-moves-vol-11-by-ende-dot-app.mp3` (copied)
- Music treatment: volume ~0.32, fade-in 0.4s, fade out over final 1.2s; keep supportive.
- Music cue guidance: preset cue file read (`/Users/akashlodhi/.agents/skills/brag/assets/music/cues/happy-beats-business-moves-vol-11-by-ende-dot-app.music-cues.json`). Tempo 114.84 BPM. Strong cues in window: 1.60, 3.70, 5.80, 6.34, 8.96, 9.50, 12.65, 17.91s. Target major moments near 1.60s (name reveal lands) and 12.65s (product cards payoff). Sequential stat reveals snap to beat grid near 9.50, 10.54, 11.60. Use as optional hints only.
- Audio-reactive treatment: subtle; modulate a soft orange accent glow/halo opacity or scale slightly with RMS. No waveform/equalizer visuals, no strobing, no text pulsing.
- Audio-coupled moments:
  - Scene 1 (0.8-1.2s) — dot/name accent lands: soft click/drop
  - Scene 3 (~9.5/10.54/11.6s) — stat cards appear one by one: soft drop/card-place per card (sparse)
  - Scene 4 (~12.8s) — first product card lands: soft card slide/place
  - Scene 5 (~17.9s) — CTA lands: gentle impactBell_heavy_000 (soft)
- SFX selection guidance: Use soft interface drops/clicks and card-place/slide for reveals; one gentle bell for final CTA. Match motion. Keep total 4-6 cues. Avoid glitch/punch/chaotic sounds.
- SFX analysis guidance: Use low/medium HF-risk files. Prefer `interface/drop_001-002`, `interface/click_001`, `casino/card-place-1`, `casino/card-slide-1`, `impact/impactBell_heavy_000`.
- Exact SFX choice: Hyperframes/composition may pick from the copied set based on actual animation timing.
- Audio files: music and a small curated SFX set already copied into `brag-output/composition/assets/`.

## Hyperframes Instructions
Build a Hyperframes composition (root index.html mounting one scene per sub-composition under compositions/). Follow hyperframes skill rules (data-start/data-duration on .clip elements, timelines registered as window.__timelines[id], no Date.now/random/timers, no CSS transforms on GSAP-animated elements, etc.). 

Requirements:
- Show at least one real UI/copy/visual element from the source project (use real portrait and real project screenshots in assets/images; use real copy).
- Keep all text readable in the final render (fast-in, then hold; respect reading-time floor).
- Keep the video within 15-25 seconds (20s).
- Include music + sparse SFX (assets already copied). Music fades out at end.
- Subtle audio-reactive treatment on an accent glow element if practical; skip gracefully if not.
- At least 1 major reveal beat-locked to a strong cue (±0.15s) and mark with `// beat-locked:` comment in code; sequential stat reveals snapped to beat grid (±0.10s) and mark with `// beat-grid:` comments.
- Run `npx hyperframes check` before render.
- Keep local. No publishing.

LOOK (for references/look.md): Clean product-launch editorial on white paper (#FFFFFF) with near-black ink (#111111) and a single vivid orange-red accent (#F2551D). Display: Inter Tight 700/800, tight tracking, oversized uppercase nameplates; Mono labels: JetBrains Mono 500 at 13-16px uppercase with letter-spacing. Ground: white with faint 40px blueprint grid lines (#111111 at 4-5% opacity) and occasional thin rule borders (#111111 at 10%). Hero moments: oversized type + real product screenshots in clean rounded-rect frames (radius 12px, 1px border #11111114, soft shadow 0 8px 30px rgba(0,0,0,0.06)). No gradients except none; no dark mode; no neon. BANNED: purple gradients, glassmorphism, generic SaaS blobs, Inter/Space Grotesk-as-default-substitute (use Inter Tight as the project does), loud shadows, decorative 3D.
