import type { ProjectItem } from '../data/projects';

export function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.previewImageUrl) {
    return (
      <img
        src={project.previewImageUrl}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  /* Crisp domain-tailored mini UI mockups for projects without an OG image */
  switch (project.id) {
    case 'stockin':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-white/85 dark:fill-[#161420]/90" />
          <rect x="26" y="26" width="84" height="28" rx="8" className="fill-lavender/65 dark:fill-violet/30" />
          <rect x="118" y="26" width="84" height="28" rx="8" className="fill-mint/70 dark:fill-emerald-900/40" />
          <rect x="210" y="26" width="84" height="28" rx="8" className="fill-blush/65 dark:fill-rose-900/35" />
          <rect x="34" y="34" width="42" height="5" rx="2.5" className="fill-violet/70" />
          <rect x="34" y="43" width="26" height="4" rx="2" className="fill-charcoal/25 dark:fill-white/25" />
          <rect x="126" y="34" width="46" height="5" rx="2.5" className="fill-emerald-600/70 dark:fill-emerald-400/70" />
          <rect x="126" y="43" width="30" height="4" rx="2" className="fill-charcoal/25 dark:fill-white/25" />
          <rect x="218" y="34" width="38" height="5" rx="2.5" className="fill-rose-500/70" />
          <rect x="218" y="43" width="24" height="4" rx="2" className="fill-charcoal/25 dark:fill-white/25" />
          <rect x="26" y="64" width="268" height="50" rx="10" className="fill-cream/90 dark:fill-white/5" />
          <rect x="38" y="76" width="90" height="6" rx="3" className="fill-charcoal/40 dark:fill-white/40" />
          <rect x="38" y="89" width="140" height="5" rx="2.5" className="fill-charcoal/20 dark:fill-white/20" />
          <rect x="38" y="100" width="110" height="5" rx="2.5" className="fill-charcoal/20 dark:fill-white/20" />
          <rect x="228" y="78" width="52" height="20" rx="10" className="fill-violet" />
        </svg>
      );

    case 'mailpilot':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-white/85 dark:fill-[#161420]/90" />
          <rect x="28" y="28" width="160" height="8" rx="4" className="fill-violet/70" />
          <rect x="28" y="44" width="110" height="5" rx="2.5" className="fill-charcoal/25 dark:fill-white/25" />
          <rect x="28" y="62" width="124" height="48" rx="10" className="fill-lavender/50 dark:fill-violet/20" />
          <path d="M36 72 L90 92 L144 72" fill="none" stroke="#1E4A3E" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="164" y="62" width="128" height="48" rx="10" className="fill-mint/55 dark:fill-emerald-900/30" />
          <rect x="176" y="75" width="76" height="6" rx="3" className="fill-charcoal/45 dark:fill-white/45" />
          <rect x="176" y="88" width="96" height="5" rx="2.5" className="fill-charcoal/20 dark:fill-white/20" />
          <circle cx="274" cy="36" r="10" className="fill-blush" />
        </svg>
      );

    case 'voltroute':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-white/85 dark:fill-[#161420]/90" />
          <path d="M36 96 C80 42, 130 108, 184 52 S254 44, 282 72" fill="none" stroke="#1E4A3E" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="6 6" />
          <circle cx="36" cy="96" r="8" className="fill-mint stroke-charcoal" strokeWidth="2" />
          <circle cx="184" cy="52" r="9" className="fill-violet" />
          <circle cx="282" cy="72" r="8" className="fill-blush stroke-charcoal" strokeWidth="2" />
          <rect x="28" y="26" width="96" height="24" rx="12" className="fill-mint/85" />
          <rect x="38" y="35" width="58" height="6" rx="3" className="fill-charcoal/70" />
          <rect x="206" y="92" width="84" height="22" rx="11" className="fill-lavender/80 dark:fill-violet/35" />
        </svg>
      );

    case 'resto':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-white/85 dark:fill-[#161420]/90" />
          <rect x="26" y="26" width="82" height="88" rx="10" className="fill-cream dark:fill-white/5" />
          <rect x="119" y="26" width="82" height="88" rx="10" className="fill-lavender/45 dark:fill-violet/20" />
          <rect x="212" y="26" width="82" height="88" rx="10" className="fill-mint/55 dark:fill-emerald-900/30" />
          <rect x="36" y="36" width="44" height="6" rx="3" className="fill-charcoal/50 dark:fill-white/50" />
          <rect x="36" y="50" width="62" height="18" rx="6" className="fill-white dark:fill-white/10" />
          <rect x="36" y="74" width="62" height="18" rx="6" className="fill-white dark:fill-white/10" />
          <rect x="129" y="36" width="48" height="6" rx="3" className="fill-violet" />
          <rect x="129" y="50" width="62" height="24" rx="6" className="fill-white/90 dark:fill-white/10" />
          <rect x="222" y="36" width="44" height="6" rx="3" className="fill-emerald-600 dark:fill-emerald-400" />
          <rect x="222" y="50" width="62" height="24" rx="6" className="fill-white/90 dark:fill-white/10" />
        </svg>
      );

    case 'ev-range-ml':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-white/85 dark:fill-[#161420]/90" />
          <rect x="32" y="84" width="24" height="28" rx="5" className="fill-lavender" />
          <rect x="66" y="64" width="24" height="48" rx="5" className="fill-violet/70" />
          <rect x="100" y="42" width="24" height="70" rx="5" className="fill-violet" />
          <rect x="134" y="54" width="24" height="58" rx="5" className="fill-mint" />
          <path d="M36 74 L78 54 L112 34 L146 46 L186 28" fill="none" stroke="#1B1B24" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          <rect x="182" y="28" width="108" height="84" rx="10" className="fill-cream/90 dark:fill-white/5" />
          <rect x="196" y="44" width="76" height="8" rx="4" className="fill-violet/80" />
          <rect x="196" y="62" width="56" height="6" rx="3" className="fill-charcoal/25 dark:fill-white/25" />
          <rect x="196" y="76" width="68" height="6" rx="3" className="fill-mint" />
        </svg>
      );

    case 'govverify':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-white/85 dark:fill-[#161420]/90" />
          <rect x="28" y="28" width="142" height="84" rx="10" className="fill-cream dark:fill-white/5" />
          <rect x="40" y="42" width="32" height="36" rx="6" className="fill-lavender" />
          <rect x="82" y="44" width="72" height="7" rx="3.5" className="fill-charcoal/50 dark:fill-white/50" />
          <rect x="82" y="58" width="56" height="5" rx="2.5" className="fill-charcoal/25 dark:fill-white/25" />
          <rect x="82" y="70" width="64" height="5" rx="2.5" className="fill-charcoal/25 dark:fill-white/25" />
          <rect x="184" y="28" width="106" height="84" rx="10" className="fill-mint/55 dark:fill-emerald-900/30" />
          <circle cx="237" cy="60" r="18" className="fill-white/90 dark:fill-white/10" />
          <path d="M229 60 L235 66 L246 54" fill="none" stroke="#1E4A3E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="206" y="88" width="62" height="6" rx="3" className="fill-charcoal/40 dark:fill-white/40" />
        </svg>
      );

    case 'apex':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-[#181624]" />
          <rect x="28" y="28" width="90" height="10" rx="5" className="fill-violet" />
          <rect x="28" y="48" width="180" height="14" rx="6" className="fill-white/90" />
          <rect x="28" y="70" width="140" height="6" rx="3" className="fill-white/35" />
          <rect x="28" y="90" width="78" height="22" rx="11" className="fill-mint" />
          <rect x="114" y="90" width="78" height="22" rx="11" className="fill-white/15" />
          <circle cx="264" cy="70" r="28" className="fill-violet/35" />
          <circle cx="264" cy="70" r="14" className="fill-blush/80" />
        </svg>
      );

    case 'student-marks-check':
    case 'dsa-question':
    case 'amcat-python-pyq':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-[#181624]" />
          <circle cx="32" cy="30" r="4" className="fill-blush" />
          <circle cx="46" cy="30" r="4" className="fill-mint" />
          <circle cx="60" cy="30" r="4" className="fill-lavender" />
          <rect x="28" y="48" width="110" height="7" rx="3.5" className="fill-violet/80" />
          <rect x="44" y="64" width="170" height="6" rx="3" className="fill-white/40" />
          <rect x="44" y="78" width="140" height="6" rx="3" className="fill-mint/75" />
          <rect x="28" y="94" width="96" height="6" rx="3" className="fill-lavender/65" />
        </svg>
      );

    case 'visit-reward-dashboard':
    case 'cjp-bhopal':
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="14" y="14" width="292" height="112" rx="14" className="fill-white/85 dark:fill-[#161420]/90" />
          <rect x="28" y="26" width="120" height="38" rx="10" className="fill-lavender/65 dark:fill-violet/25" />
          <rect x="158" y="26" width="134" height="38" rx="10" className="fill-mint/65 dark:fill-emerald-900/35" />
          <rect x="28" y="74" width="264" height="38" rx="10" className="fill-cream dark:fill-white/5" />
          <rect x="40" y="88" width="132" height="8" rx="4" className="fill-violet/70" />
          <rect x="218" y="84" width="60" height="16" rx="8" className="fill-blush" />
        </svg>
      );

    default:
      /* aakash-bill-book, invoice-project, voice-task-ai, case-study-2 */
      return (
        <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
          <rect x="52" y="14" width="216" height="112" rx="12" className="fill-white/90 dark:fill-[#161420]/90" />
          <rect x="68" y="26" width="84" height="8" rx="4" className="fill-violet" />
          <rect x="206" y="26" width="46" height="8" rx="4" className="fill-mint" />
          <rect x="68" y="46" width="184" height="1" className="fill-charcoal/15 dark:fill-white/15" />
          <rect x="68" y="56" width="120" height="6" rx="3" className="fill-charcoal/35 dark:fill-white/35" />
          <rect x="214" y="56" width="38" height="6" rx="3" className="fill-charcoal/35 dark:fill-white/35" />
          <rect x="68" y="72" width="104" height="6" rx="3" className="fill-charcoal/20 dark:fill-white/20" />
          <rect x="214" y="72" width="38" height="6" rx="3" className="fill-charcoal/20 dark:fill-white/20" />
          <rect x="68" y="94" width="184" height="18" rx="6" className="fill-lavender/65 dark:fill-violet/25" />
        </svg>
      );
  }
}
