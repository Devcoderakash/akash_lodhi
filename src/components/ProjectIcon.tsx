import type { ProjectIconKind } from '../data/projects';

export function ProjectIcon({ kind }: { kind: ProjectIconKind }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="10"
        className="fill-lavender/60 stroke-charcoal/20 dark:fill-violet/20 dark:stroke-white/15"
        strokeWidth="1.5"
      />
      {kind === 'warehouse' && (
        <>
          <path
            d="M8 16 L18 9 L28 16 V27 H8 V16 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="14"
            y="19"
            width="8"
            height="8"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </>
      )}
      {kind === 'home' && (
        <>
          <path
            d="M9 18 L18 10 L27 18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 17 V26 H24 V17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="21" r="2" fill="#1E4A3E" />
        </>
      )}
      {kind === 'campus' && (
        <>
          <path
            d="M7 15 L18 10 L29 15 L18 20 L7 15 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 18 V24 C12 25.5 24 25.5 24 24 V18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === 'mail' && (
        <>
          <rect
            x="8"
            y="12"
            width="20"
            height="13"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M9 13 L18 20 L27 13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === 'volt' && (
        <path
          d="M20 8 L11 19 H18 L16 28 L25 17 H18 L20 8 Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          fill="#D9EAE2"
        />
      )}
      {kind === 'dining' && (
        <>
          <path
            d="M8 23 H28"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M10 23 C10 16.5 13.5 13 18 13 C22.5 13 26 16.5 26 23"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="11" r="1.5" fill="#1E4A3E" />
        </>
      )}
      {kind === 'ml' && (
        <>
          <circle cx="11" cy="24" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="18" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" fill="#D9EAE2" />
          <circle cx="25" cy="21" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12.5 22 L16.7 13.8 M19.5 13.8 L23.6 19.2 M13.2 23.4 L22.8 21.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === 'shield' && (
        <>
          <path
            d="M18 9 L26 12.5 V19 C26 23.5 22.4 26.8 18 28 C13.6 26.8 10 23.5 10 19 V12.5 L18 9 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 18.5 L17 21 L22 15.5"
            stroke="#1E4A3E"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === 'trophy' && (
        <>
          <path
            d="M12 10 H24 V16 C24 19.5 21.3 22 18 22 C14.7 22 12 19.5 12 16 V10 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 12 H9.5 C9.5 15.5 10.5 17 12 17 M24 12 H26.5 C26.5 15.5 25.5 17 24 17 M18 22 V26 M14 26 H22"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === 'sofa' && (
        <>
          <path
            d="M10 18 V14 C10 12.5 11.2 11.5 12.8 11.5 H23.2 C24.8 11.5 26 12.5 26 14 V18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="8"
            y="18"
            width="20"
            height="6"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M11 24 V26.5 M25 24 V26.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === 'receipt' && (
        <>
          <path
            d="M11 9 H25 V27 L22 25 L19 27 L16 25 L13 27 L11 25.5 V9 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 14 H21.5 M14.5 18 H20 M14.5 22 H18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === 'code' && (
        <>
          <path
            d="M14 13 L9 18 L14 23 M22 13 L27 18 L22 23 M19.5 11.5 L16.5 24.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
