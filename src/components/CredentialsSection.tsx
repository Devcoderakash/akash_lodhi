import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { EASE } from '../config/motion.config';
import { withBase } from '../lib/base';
import { PROJECTS } from '../data/projects';
import {
  CERTIFICATION_CATEGORIES,
  PORTFOLIO_CONTENT,
  type CertificationCategory,
  type CertificationItem,
} from '../data/portfolio';
import { CertificationMark } from './CertificationArt';
import { CertificationModal } from './CertificationModal';
import { Reveal, SectionHeader } from './SectionPrimitives';

type FilterValue = 'All' | CertificationCategory;

const CERTIFICATIONS = PORTFOLIO_CONTENT.certifications;
const CERTIFICATES = PORTFOLIO_CONTENT.certificates;
const TOTAL_SKILLS = PORTFOLIO_CONTENT.skillsMatrix.reduce(
  (sum, group) => sum + group.items.length,
  0,
);

const FILTER_OPTIONS: FilterValue[] = ['All', ...CERTIFICATION_CATEGORIES];

const FILTER_COUNTS = FILTER_OPTIONS.reduce<Record<FilterValue, number>>(
  (counts, filter) => {
    counts[filter] =
      filter === 'All'
        ? CERTIFICATIONS.length
        : CERTIFICATIONS.filter((certificate) => certificate.category === filter).length;
    return counts;
  },
  { All: 0, AI: 0, Programming: 0, Cloud: 0, Tools: 0 },
);

const LINKEDIN_PROFILE_URL =
  PORTFOLIO_CONTENT.contact.links.find((link) => link.label === 'LinkedIn')?.href ??
  'https://www.linkedin.com/in/-akash-lodhi/';

const LINKEDIN_STATS = [
  { value: String(CERTIFICATIONS.length), label: 'Credly badges' },
  { value: String(CERTIFICATES.length), label: 'Certificates' },
  { value: String(TOTAL_SKILLS), label: 'Skills' },
  { value: String(PROJECTS.length), label: 'Projects' },
];

function CertificationCard({
  certificate,
  onOpen,
}: {
  certificate: CertificationItem;
  onOpen: () => void;
}) {
  const visibleSkills = certificate.skills.slice(0, 3);
  const extraSkillCount = certificate.skills.length - visibleSkills.length;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${certificate.title} — ${certificate.issuer}. Open certificate details.`}
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
      }}
      className="credential-card group flex h-full flex-col rounded-[20px] border border-border bg-background p-4 text-left"
    >
      <span className="flex items-start justify-between gap-3">
        <CertificationMark certificate={certificate} />
        <span
          aria-hidden="true"
          className="credential-arrow inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted"
        >
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
      </span>

      <span className="label mt-3">{certificate.category}</span>

      <span className="mt-1.5 line-clamp-2 block text-[16px] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[17px]">
        {certificate.title}
      </span>

      <span className="mt-1.5 line-clamp-2 block text-[13px] leading-[1.55] text-muted">
        {certificate.description}
      </span>

      <span className="mt-3 flex flex-wrap gap-1.5">
        {visibleSkills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-border bg-muted-surface px-2 py-0.5 text-[10px] font-medium leading-[1.4] text-muted"
          >
            {skill}
          </span>
        ))}
        {extraSkillCount > 0 ? (
          <span className="rounded-full border border-transparent px-1 py-0.5 font-mono text-[9.5px] leading-[1.4] text-muted">
            +{extraSkillCount}
          </span>
        ) : null}
      </span>

      <span className="mt-auto pt-3">
        <span className="flex items-end justify-between gap-3 border-t border-border pt-3">
          <span className="min-w-0">
            <span className="block truncate text-[12px] font-medium">{certificate.issuer}</span>
            <span className="label mt-1 block">{certificate.issuedAt}</span>
          </span>
          <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted transition-colors duration-300 group-hover:text-foreground">
            Details
          </span>
        </span>
      </span>
    </motion.button>
  );
}

export function CredentialsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
  const [certPaused, setCertPaused] = useState(false);
  const [certHovering, setCertHovering] = useState(false);
  const [activeCertIndex, setActiveCertIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const stepNudgeRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);
  const dragMovedRef = useRef(false);
  const reduceMotion = useReducedMotion();

  const closeModal = useCallback(() => setSelectedCertificate(null), []);

  useEffect(() => {
    if (reduceMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    let lastUiTick = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const half = track.scrollWidth / 2;
        if (half > 0) {
          // Continuous smooth glide when active
          if (!certPaused && !certHovering && !selectedCertificate && dragStartXRef.current === null) {
            offsetRef.current += 48 * dt;
          }

          // Smoothly ease any Prev/Next button nudge
          if (Math.abs(stepNudgeRef.current) > 0.25) {
            const delta = stepNudgeRef.current * Math.min(1, dt * 10);
            offsetRef.current += delta;
            stepNudgeRef.current -= delta;
          } else if (stepNudgeRef.current !== 0) {
            offsetRef.current += stepNudgeRef.current;
            stepNudgeRef.current = 0;
          }

          // Seamless modulo wrap in both directions
          offsetRef.current = ((offsetRef.current % half) + half) % half;
          track.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;

          if (now - lastUiTick > 180) {
            lastUiTick = now;
            const cardWidth = half / CERTIFICATES.length;
            const idx = Math.floor((offsetRef.current + cardWidth * 0.35) / cardWidth) % CERTIFICATES.length;
            setActiveCertIndex(idx);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [certPaused, certHovering, reduceMotion, selectedCertificate]);

  const stepCerts = (direction: -1 | 1) => {
    const cardStep = window.innerWidth < 640 ? 296 : 366;
    if (reduceMotion && trackRef.current) {
      const half = trackRef.current.scrollWidth / 2;
      if (half > 0) {
        offsetRef.current = (((offsetRef.current + direction * cardStep) % half) + half) % half;
        trackRef.current.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }
      return;
    }
    stepNudgeRef.current += direction * cardStep;
  };

  const visibleCertifications =
    activeFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((certificate) => certificate.category === activeFilter);

  return (
    <section
      id="credentials"
      className="border-t border-border bg-background py-14 sm:py-20 md:py-32"
      aria-labelledby="credentials-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-14">
        <Reveal>
          <SectionHeader
            index="05"
            label="Credentials"
            title="Verified, not just listed."
            description={`All ${CERTIFICATIONS.length} verified Credly badges, organised by discipline. Filter the gallery, then open any card for the skills, issuer and official verification link.`}
            titleId="credentials-heading"
          />
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <div className="flex flex-col gap-4 border-t border-border pt-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-nowrap gap-2 overflow-x-auto pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="group"
              aria-label="Filter certifications by category"
            >
              {FILTER_OPTIONS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={active}
                    aria-label={`${filter}: ${FILTER_COUNTS[filter]} ${
                      FILTER_COUNTS[filter] === 1 ? 'certificate' : 'certificates'
                    }`}
                    className={`credential-filter min-h-11 shrink-0 rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.06em] ${
                      active
                        ? 'border-accent bg-accent text-foreground'
                        : 'border-border text-muted hover:border-accent-text hover:text-accent-text'
                    }`}
                  >
                    {filter}
                    <span className={`ml-1.5 ${active ? 'text-foreground/55' : 'text-muted/70'}`}>
                      {FILTER_COUNTS[filter]}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="label">{visibleCertifications.length} shown · verified on Credly</p>
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          Showing {visibleCertifications.length}{' '}
          {activeFilter === 'All' ? '' : `${activeFilter} `}
          {visibleCertifications.length === 1 ? 'certificate' : 'certificates'}.
        </p>

        <motion.div
          key={activeFilter}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: reduceMotion ? 0 : 0.035 },
            },
          }}
          className="mt-8 grid gap-3.5 sm:grid-cols-2"
        >
          {visibleCertifications.map((certificate) => (
            <CertificationCard
              key={certificate.id}
              certificate={certificate}
              onOpen={() => setSelectedCertificate(certificate)}
            />
          ))}
        </motion.div>

        <Reveal delay={0.05} className="mt-16">
          <div className="flex flex-col gap-4 border-t border-foreground pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label">Certificates · {CERTIFICATES.length}</p>
              <h3 className="mt-2 text-[clamp(1.35rem,2.4vw,1.85rem)] font-medium leading-tight tracking-[-0.03em]">
                Hackathons, academies &amp; recognitions.
              </h3>
              <p className="mt-1.5 text-[13px] text-muted">
                Auto-scrolling gallery — hover to pause, click any certificate to inspect.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepCerts(-1)}
                aria-label="Previous certificate"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepCerts(1)}
                aria-label="Next certificate"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setCertPaused((paused) => !paused)}
                aria-pressed={certPaused}
                aria-label={certPaused ? 'Resume certificate auto-scroll' : 'Pause certificate auto-scroll'}
                className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
              >
                {certPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            onMouseEnter={() => setCertHovering(true)}
            onMouseLeave={() => {
              setCertHovering(false);
              dragStartXRef.current = null;
            }}
            onFocus={() => setCertHovering(true)}
            onBlur={() => setCertHovering(false)}
            onPointerDown={(e) => {
              dragStartXRef.current = e.clientX;
              dragMovedRef.current = false;
            }}
            onPointerMove={(e) => {
              if (dragStartXRef.current === null || !trackRef.current) return;
              const dx = e.clientX - dragStartXRef.current;
              if (Math.abs(dx) > 4) dragMovedRef.current = true;
              dragStartXRef.current = e.clientX;
              const half = trackRef.current.scrollWidth / 2;
              if (half > 0) {
                offsetRef.current = (((offsetRef.current - dx) % half) + half) % half;
                trackRef.current.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
              }
            }}
            onPointerUp={() => {
              dragStartXRef.current = null;
            }}
            className="relative -mx-4 mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] sm:-mx-6 md:mx-0"
          >
            <div ref={trackRef} className="flex w-max gap-4 px-4 py-2 will-change-transform sm:px-6 md:px-0">
              {[...CERTIFICATES, ...CERTIFICATES].map((cert, index) => {
                const isDuplicate = index >= CERTIFICATES.length;
                const displayNumber = String((index % CERTIFICATES.length) + 1).padStart(2, '0');
                return (
                  <button
                    key={`${cert.id}-${index}`}
                    type="button"
                    tabIndex={isDuplicate ? -1 : undefined}
                    aria-hidden={isDuplicate ? true : undefined}
                    onClick={() => {
                      if (dragMovedRef.current) return;
                      setSelectedCertificate(cert);
                    }}
                    aria-haspopup="dialog"
                    aria-label={
                      isDuplicate
                        ? undefined
                        : `${cert.title} — ${cert.issuer}. Open certificate preview.`
                    }
                    className="credential-card group flex w-[280px] shrink-0 flex-col overflow-hidden rounded-[20px] border border-border bg-background text-left transition-transform duration-300 hover:-translate-y-1 hover:border-foreground sm:w-[330px] lg:w-[350px]"
                  >
                    {cert.certificateImageUrl ? (
                      <span className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden border-b border-border bg-white p-2.5">
                        <img
                          src={withBase(cert.certificateImageUrl)}
                          alt={isDuplicate ? '' : `${cert.title} certificate`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-500 ease-expo group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-2.5 top-2.5 rounded-full border border-border bg-background/90 px-2 py-0.5 font-mono text-[9px] tracking-[0.06em] text-muted backdrop-blur-xs">
                          {displayNumber}
                        </span>
                      </span>
                    ) : null}

                    <span className="flex flex-1 flex-col p-4">
                      <span className="label truncate">{cert.issuer}</span>
                      <span className="mt-1.5 line-clamp-2 block text-[15px] font-medium leading-[1.35] tracking-[-0.02em]">
                        {cert.title}
                      </span>
                      <span className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3 text-[11px] text-muted mt-4">
                        <span className="label truncate">{cert.issuedAt}</span>
                        <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted transition-colors duration-300 group-hover:text-foreground">
                          Inspect ↗
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-border">
              <div
                className="h-full bg-foreground transition-[width] duration-200"
                style={{ width: `${((activeCertIndex + 1) / CERTIFICATES.length) * 100}%` }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.08em] text-muted">
              {String(activeCertIndex + 1).padStart(2, '0')} / {String(CERTIFICATES.length).padStart(2, '0')}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-12">
          <div className="rounded-[20px] border border-border bg-muted-surface/50 p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="label">LinkedIn / Profile snapshot</p>
                <h3 className="mt-3 text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-tight tracking-[-0.03em]">
                  The professional version of the same story.
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  Licenses &amp; certifications, skills, projects and featured work also live on
                  LinkedIn.
                </p>
              </div>

              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-outline w-fit"
              >
                View LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border md:grid-cols-4">
              {LINKEDIN_STATS.map((stat) => (
                <div key={stat.label} className="bg-background p-4 md:p-5">
                  <p className="text-[clamp(1.5rem,2.8vw,2rem)] font-medium leading-none tracking-[-0.04em]">
                    {stat.value}
                  </p>
                  <p className="label mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            {CERTIFICATIONS.length} Credly badges · {CERTIFICATES.length} certificates
          </p>
          <a
            href={PORTFOLIO_CONTENT.credlyProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="link-underline inline-flex min-h-11 w-fit items-center gap-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted"
          >
            Credly profile <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <CertificationModal certificate={selectedCertificate} onClose={closeModal} />
    </section>
  );
}
