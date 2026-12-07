import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Compass,
  Database,
  PenTool,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { withBase } from './lib/base';
import { Navbar } from './components/Navbar';
import { WhatsAppIcon } from './components/BrandIcons';
import { CredentialsSection } from './components/CredentialsSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectThumbnail } from './components/ProjectThumbnail';
import { Reveal, SectionHeader } from './components/SectionPrimitives';
import { EASE } from './config/motion.config';
import { MochiAgent, MOCHI_SHOW_ALL_EVENT, MOCHI_OPEN_PROJECT_EVENT } from './components/MochiAgent';
import { PORTFOLIO_CONTENT } from './data/portfolio';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './data/projects';

const CURRENT_YEAR = new Date().getFullYear();

const GITHUB_PROFILE_URL = 'https://github.com/Devcoderakash';
const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/-akash-lodhi/';

const CATEGORY_COUNTS = PROJECT_CATEGORIES.map((category) => ({
  category,
  count: PROJECTS.filter((project) => project.category === category).length,
})).filter((item) => item.count > 0);

const STATS = [
  { value: String(PROJECTS.length), label: 'Projects built' },
  { value: String(PORTFOLIO_CONTENT.certifications.length), label: 'Verified credentials' },
  { value: '2nd', label: 'Runner-up · NIT Nagpur' },
  { value: 'End to end', label: 'From idea to interface', compact: true },
];

const HERO_BUILDS = ['stockin', 'homi', 'voltroute']
  .map((id) => PROJECTS.find((project) => project.id === id))
  .filter((project): project is ProjectItem => Boolean(project));

const CAPABILITY_ICONS: Record<string, LucideIcon> = {
  fullstack: Code2,
  uiux: PenTool,
  ai: BrainCircuit,
  product: Compass,
  backend: Database,
};

const MARQUEE_ITEMS = [
  'Full-stack product engineering',
  'AI & automation',
  'Interface design',
  'React · TypeScript · Go',
  'PostgreSQL · Supabase',
  'Bhopal → everywhere',
  'Open for select projects',
];

const FOOTER_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#capabilities' },
  { label: 'Now', href: '#now' },
  { label: 'Journey', href: '#journey' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

const ELSEWHERE = [
  { label: 'GitHub', href: GITHUB_PROFILE_URL },
  { label: 'LinkedIn', href: LINKEDIN_PROFILE_URL },
  { label: 'WhatsApp', href: PORTFOLIO_CONTENT.contact.whatsappUrl },
  { label: 'Credly', href: PORTFOLIO_CONTENT.credlyProfileUrl },
];

function SphereGraphic({ small = false }: { small?: boolean }) {
  return (
    <div
      className={`sphere-tilt ${small ? 'sphere-tilt--sm' : ''}`}
      aria-hidden="true"
    >
      <div className="sphere">
        {Array.from({ length: 9 }).map((_, index) => (
          <span key={index} className="sphere-ring" />
        ))}
      </div>
    </div>
  );
}

function MarqueeStrip() {
  return (
    <div
      className="marquee overflow-hidden border-t border-border bg-muted-surface/40 py-4"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[10px] uppercase tracking-[0.12em] text-muted sm:text-[11px]"
          >
            <span>{item}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function HeroStudyCard() {
  return (
    <figure className="frost overflow-hidden rounded-[20px] p-3">
      <div className="flex items-center justify-between gap-4 px-1 pb-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
        <span><span className="text-accent-text">FIG. 01</span> / PORTRAIT</span>
        <span>{CURRENT_YEAR}</span>
      </div>

      <div className="relative overflow-hidden rounded-[14px] border border-border bg-muted-surface">
        <div className="aspect-[4/5] overflow-hidden">
          <picture>
            <source
              type="image/webp"
              srcSet={`${withBase('/portrait-480.webp')} 480w, ${withBase('/portrait-760.webp')} 760w`}
              sizes="(min-width: 1024px) 360px, 100vw"
            />
            <img
              src={withBase('/portrait-760.webp')}
              alt="Portrait of Akash Lodhi"
              width="760"
              height="760"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_35%]"
            />
          </picture>
        </div>

        <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        {[
          'left-2 top-2',
          'right-2 top-2',
          'bottom-2 left-2',
          'bottom-2 right-2',
        ].map((position) => (
          <span
            key={position}
            aria-hidden="true"
            className={`absolute ${position} flex h-5 w-5 items-center justify-center rounded-[4px] bg-background/85 font-mono text-[10px] leading-none text-foreground`}
          >
            +
          </span>
        ))}

        <div className="sphere-scene absolute bottom-3 right-3 flex h-[68px] w-[68px] items-center justify-center rounded-[12px] border border-white/50 bg-background/90 backdrop-blur-sm sm:h-[86px] sm:w-[86px]">
          <SphereGraphic small />
        </div>
      </div>

      <figcaption className="mt-3 flex items-start justify-between gap-4 px-1 pb-1">
        <span className="label">{PORTFOLIO_CONTENT.hero.studyCaption}</span>
        <span className="label max-w-[12rem] text-right">
          {PORTFOLIO_CONTENT.hero.studyMeta}
        </span>
      </figcaption>
    </figure>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const hero = PORTFOLIO_CONTENT.hero;

  return (
    <section
      className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12 md:pb-32 md:pt-16"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-8 h-[560px] w-[560px] rounded-full bg-accent/[0.08] blur-[110px]"
      />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 md:px-14">
        <div className="flex flex-col gap-2 border-t border-foreground pt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {hero.indexLabel} / {CURRENT_YEAR}
          </p>
          <p>{hero.locationLine}</p>
        </div>

        <motion.h1
          id="hero-title"
          className="mt-6 whitespace-nowrap text-[clamp(2.15rem,11.5vw,7rem)] font-semibold uppercase leading-[0.86] tracking-[-0.065em] sm:mt-8"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: EASE }}
        >
          {hero.name}
          <span className="text-accent">.</span>
        </motion.h1>

        <div className="mt-7 border-t border-border pt-4">
          <p className="label">{hero.roleLine}</p>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <motion.p
              className="max-w-[34rem] text-[clamp(1.75rem,3.6vw,2.625rem)] font-medium leading-[1.02] tracking-[-0.045em]"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.85,
                delay: reduceMotion ? 0 : 0.12,
                ease: EASE,
              }}
            >
              <span className="block text-muted">{hero.statementMuted}</span>
              <span className="block">{hero.statementStrong}</span>
            </motion.p>

            <motion.p
              className="mt-7 max-w-[390px] text-[16px] leading-relaxed text-muted md:text-[17px]"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.3,
                ease: EASE,
              }}
            >
              {hero.subline}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.4,
                ease: EASE,
              }}
            >
              <a href="#work" className="btn-primary">
                Explore selected work
                <span className="arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a href="#contact" className="link-underline inline-flex min-h-11 items-center text-sm font-medium">
                Start a project <span aria-hidden="true">↗</span>
              </a>
            </motion.div>

            <motion.div
              className="mt-9 border-t border-border pt-5"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.5,
                ease: EASE,
              }}
            >
              <a
                href="#work"
                aria-label={`See selected builds: ${HERO_BUILDS.map((project) => project.title).join(', ')}`}
                className="group flex flex-wrap items-center gap-4"
              >
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  {HERO_BUILDS.map((project) => (
                    <span
                      key={project.id}
                      className="h-11 w-11 overflow-hidden rounded-[10px] border border-border bg-muted-surface"
                    >
                      <img
                        src={withBase(project.thumbnailUrl)}
                        alt=""
                        width={44}
                        height={44}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full ${
                          project.thumbnailFit === 'contain'
                            ? 'object-contain p-1'
                            : 'object-cover'
                        }`}
                      />
                    </span>
                  ))}
                </span>

                <span className="min-w-0">
                  <span className="label block">Selected builds · {PROJECTS.length} total</span>
                  <span className="mt-1 inline-flex flex-wrap items-center gap-x-1 text-sm font-medium">
                    {HERO_BUILDS.map((project, index) => (
                      <span key={project.id}>
                        {project.title}
                        {index < HERO_BUILDS.length - 1 ? (
                          <span className="text-muted"> · </span>
                        ) : null}
                      </span>
                    ))}
                    <span
                      aria-hidden="true"
                      className="ml-1 transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </span>
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                <a
                  href="#now"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors duration-300 hover:text-accent-text"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Now: WT&amp;tudio
                </a>
                <a
                  href="#credentials"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors duration-300 hover:text-accent-text"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full border border-muted"
                    aria-hidden="true"
                  />
                  {PORTFOLIO_CONTENT.certifications.length} verified credentials
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mx-auto w-full max-w-[390px] lg:col-span-4 lg:mx-0 lg:max-w-none"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.2,
              ease: EASE,
            }}
          >
            <HeroStudyCard />
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-28 md:grid-cols-4 md:gap-8">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`border-t pt-5 ${
                index === 0 ? 'border-foreground' : 'border-border'
              }`}
            >
              <p
                className={`font-medium leading-none tracking-[-0.04em] ${
                  stat.compact
                    ? 'text-[clamp(1.4rem,2.6vw,1.9rem)]'
                    : 'text-[clamp(1.5rem,3vw,2.25rem)]'
                }`}
              >
                {stat.value}
              </p>
              <p className="label mt-3">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function ProjectCard({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${project.title} — ${project.category}. Open project details.`}
      variants={{
        hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduceMotion ? 0 : 0.45, ease: EASE },
        },
      }}
      className="credential-card group flex h-full w-full flex-col rounded-[20px] border border-border bg-background p-4 text-left"
    >
      <span className="flex items-start justify-between gap-3">
        <ProjectThumbnail project={project} />
        <span
          aria-hidden="true"
          className="credential-arrow inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted"
        >
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
      </span>

      <span className="label mt-3">{project.category}</span>

      <span className="mt-1.5 line-clamp-2 block text-[16px] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[17px]">
        {project.title}
      </span>

      <span className="mt-1.5 line-clamp-2 block text-[13px] leading-[1.55] text-muted">
        {project.overview}
      </span>

      <span className="mt-3 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-border bg-muted-surface px-2 py-0.5 text-[10px] font-medium leading-[1.4] text-muted"
          >
            {tech}
          </span>
        ))}
      </span>

      <span className="mt-auto pt-3">
        <span className="flex items-end justify-between gap-3 border-t border-border pt-3">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                project.status === 'Active Build'
                  ? 'bg-accent'
                  : project.status === 'In Development'
                    ? 'bg-muted'
                    : 'border border-muted'
              }`}
            />
            <span className="label">{project.status}</span>
          </span>
          <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted transition-colors duration-300 group-hover:text-foreground">
            Details
          </span>
        </span>
      </span>
    </motion.button>
  );
}

function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reduceMotion = useReducedMotion();

  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    const reduceMotionSetting = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const openProject = (event: Event) => {
      const projectId = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (!projectId) return;

      const project = PROJECTS.find((item) => item.id === projectId);
      if (!project) return;

      setActiveCategory('All');
      setSelectedProject(project);
    };

    const showAllProjects = () => {
      setActiveCategory('All');
      setSelectedProject(null);
      document.getElementById('work')?.scrollIntoView({
        behavior: reduceMotionSetting ? 'auto' : 'smooth',
        block: 'start',
      });
    };

    window.addEventListener(MOCHI_OPEN_PROJECT_EVENT, openProject);
    window.addEventListener(MOCHI_SHOW_ALL_EVENT, showAllProjects);

    return () => {
      window.removeEventListener(MOCHI_OPEN_PROJECT_EVENT, openProject);
      window.removeEventListener(MOCHI_SHOW_ALL_EVENT, showAllProjects);
    };
  }, []);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const projectGroups = PROJECT_CATEGORIES.map((category) => ({
    category,
    projects: visibleProjects.filter((project) => project.category === category),
  })).filter((group) => group.projects.length > 0);

  return (
    <section id="work" className="border-t border-border py-14 sm:py-20 md:py-32" aria-labelledby="work-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-14">
        <Reveal>
          <SectionHeader
            index="01"
            label="Selected work"
            title="Built to solve real problems."
            description={`${PROJECTS.length} public builds and experiments, grouped by discipline. Every project opens to the problem, my contribution and links to the live product or source on GitHub.`}
            titleId="work-heading"
          />
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-nowrap gap-2 overflow-x-auto pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="group"
            aria-label="Filter projects by category"
          >
            {[{ category: 'All' as const, count: PROJECTS.length }, ...CATEGORY_COUNTS].map((item) => {
              const active = activeCategory === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => setActiveCategory(item.category)}
                  aria-pressed={active}
                  aria-controls="project-grid"
                  className={`min-h-11 shrink-0 rounded-full border px-3 py-2 font-mono text-[10px] tracking-[0.03em] transition-colors duration-300 sm:text-[11px] ${
                    active
                      ? 'border-accent bg-accent text-foreground'
                      : 'border-border text-muted hover:border-accent-text hover:text-accent-text'
                  }`}
                >
                  {item.category} — {item.count}
                </button>
              );
            })}
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="link-underline inline-flex min-h-11 w-fit items-center gap-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted"
          >
            GitHub · {PROJECTS.length} public repos <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visibleProjects.length} projects in {projectGroups.length}{' '}
          {projectGroups.length === 1 ? 'category' : 'categories'}.
        </p>

        <motion.div
          id="project-grid"
          key={activeCategory}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: reduceMotion ? 0 : 0.03 },
            },
          }}
          className="mt-12 space-y-14"
        >
          {projectGroups.map((group) => (
            <div key={group.category}>
              <div className="flex items-baseline justify-between gap-4 border-t border-foreground pt-4">
                <h3 className="text-[clamp(1.1rem,2vw,1.4rem)] font-medium tracking-[-0.025em]">
                  {group.category}
                </h3>
                <p className="label">
                  {group.projects.length} {group.projects.length === 1 ? 'project' : 'projects'}
                </p>
              </div>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {group.projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpen={() => setSelectedProject(project)}
                  />
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center gap-5">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            See all repositories on GitHub
            <span aria-hidden="true">↗</span>
          </a>
          <p className="label">Synced from github.com/Devcoderakash</p>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeProject} />
    </section>
  );
}

function CapabilitiesSection() {
  const capabilities = PORTFOLIO_CONTENT.whatIDo;

  return (
    <section
      id="capabilities"
      className="border-t border-border py-14 sm:py-20 md:py-32"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-14">
        <Reveal>
          <SectionHeader
            index="02"
            label="Capabilities"
            title="From schema to the last pixel."
            description="I work across the full product surface — from data models and APIs to the interface and the details people feel."
            titleId="capabilities-heading"
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-border bg-border md:grid-cols-3">
          {capabilities.map((capability, index) => {
            const Icon = CAPABILITY_ICONS[capability.id];

            return (
              <Reveal key={capability.id} delay={index * 0.05} className="bg-background">
                <div className="group flex h-full min-h-[240px] flex-col p-7 transition-colors duration-500 hover:bg-muted-surface md:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <span className="label">{String(index + 1).padStart(2, '0')}</span>
                    {Icon ? (
                      <Icon
                        className="h-5 w-5 text-muted transition-colors duration-500 group-hover:text-accent-text"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <h3 className="mt-8 text-[22px] font-medium leading-tight tracking-[-0.03em] md:text-2xl">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    {capability.oneLiner}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-8">
                    {capability.details.split(', ').map((tag) => (
                      <span key={tag} className="font-mono text-[11px] leading-5 text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={0.25} className="bg-background">
            <div className="flex h-full min-h-[240px] flex-col justify-between bg-accent p-7 text-foreground md:p-9">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-foreground/60">
                06
              </span>
              <p className="mt-10 max-w-[22ch] text-[22px] font-medium leading-tight tracking-[-0.03em] md:text-2xl">
                Developer, product thinker and entrepreneur building calm, useful software.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal id="skills" delay={0.1} className="mt-20 grid scroll-mt-24 gap-10 md:grid-cols-4 md:gap-8">
          {PORTFOLIO_CONTENT.skillsMatrix.map((skillGroup) => (
            <div key={skillGroup.group} className="border-t border-foreground pt-5">
              <p className="label">{skillGroup.group}</p>
              <ul className="mt-5 space-y-1.5 text-[15px] leading-6 text-muted">
                {skillGroup.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function NowSection() {
  return (
    <section id="now" className="border-t border-border py-14 sm:py-20 md:py-32" aria-labelledby="now-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-14">
        <Reveal>
          <SectionHeader
            index="03"
            label="Now"
            title="What I'm building next."
            description="Ventures, active products and ideas currently on the workbench."
            titleId="now-heading"
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {PORTFOLIO_CONTENT.buildingNext.map((item, index) => {
            const active = item.badge !== 'Idea';
            const isPrimary = index === 0;
            return (
              <Reveal
                key={item.id}
                delay={index * 0.05}
                className={`h-full ${isPrimary ? 'md:col-span-2' : ''}`}
              >
                <article
                  className={`card-hover flex h-full flex-col rounded-[20px] border p-5 sm:p-7 md:p-9 ${
                    isPrimary ? 'border-foreground bg-muted-surface/35' : 'border-border'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      {active ? (
                        <span className="live-dot" aria-hidden="true" />
                      ) : (
                        <span
                          className="h-2 w-2 rounded-full border border-muted"
                          aria-hidden="true"
                        />
                      )}
                      {item.badge}
                    </span>
                    <span className="label">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-10 text-[26px] font-medium leading-tight tracking-[-0.03em] md:text-[30px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section
      id="journey"
      className="border-t border-border py-14 sm:py-20 md:py-32"
      aria-labelledby="journey-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-14">
        <Reveal>
          <SectionHeader
            index="04"
            label="Journey"
            title="A path built by shipping."
            description="Learning in public, entering rooms, and turning curiosity into products."
            titleId="journey-heading"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {PORTFOLIO_CONTENT.path.map((milestone, index) => (
            <Reveal key={milestone.title} delay={index * 0.06} className="h-full">
              <div
                className={`h-full border-t pt-5 ${
                  index === 0 ? 'border-foreground' : 'border-border'
                }`}
              >
                <p className="label">
                  {String(index + 1).padStart(2, '0')} · {milestone.meta}
                </p>
                <h3 className="mt-4 text-[20px] font-medium leading-snug tracking-[-0.02em]">
                  {milestone.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{milestone.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [brief, setBrief] = useState({ name: '', email: '', message: '' });
  const [briefNote, setBriefNote] = useState('');

  const handleBriefSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Project brief — ${brief.name || 'New project'}`);
    const body = encodeURIComponent(
      `Name: ${brief.name}\nEmail: ${brief.email}\n\nWhat I'm building:\n${brief.message}`,
    );

    setBriefNote('Opening your email app with the brief filled in…');
    window.location.href = `mailto:${PORTFOLIO_CONTENT.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="border-t border-border py-14 sm:py-20 md:py-32" aria-labelledby="contact-title">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-14">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <p className="label"><span className="text-accent-text">06</span> — Contact</p>
            <h2
              id="contact-title"
              className="mt-6 max-w-[12ch] text-[clamp(2.15rem,6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.05em]"
            >
              {PORTFOLIO_CONTENT.contact.heading}
            </h2>
            <p className="mt-8 max-w-[34rem] text-[17px] leading-relaxed text-muted">
              I take on a small number of product builds at a time. Share the problem, the
              timeline, and what success looks like — I&apos;ll reply with a clear next step.
            </p>

            <p className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              <span className="live-dot" aria-hidden="true" />
              Currently open to new work
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="label">Prefer email?</p>
                <a
                  href={`mailto:${PORTFOLIO_CONTENT.contact.email}`}
                  className="link-underline mt-2 inline-block break-all text-[clamp(1.05rem,2vw,1.35rem)] font-medium leading-snug tracking-[-0.02em]"
                >
                  {PORTFOLIO_CONTENT.contact.email}
                </a>
              </div>

              <div>
                <p className="label">Prefer WhatsApp?</p>
                <a
                  href={PORTFOLIO_CONTENT.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline mt-2 inline-flex items-center gap-2 text-[clamp(1.05rem,2vw,1.35rem)] font-medium leading-snug tracking-[-0.02em]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-accent-text" />
                  {PORTFOLIO_CONTENT.contact.whatsappDisplay}
                </a>
              </div>
            </div>

            <p className="label mt-5">
              Replies within 24–48 hours · Bhopal, India (IST)
            </p>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-5">
            <form onSubmit={handleBriefSubmit} className="frost rounded-[20px] p-6 md:p-8">
              <div className="grid gap-6">
                <label className="block" htmlFor="contact-name">
                  <span className="label">Name</span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={brief.name}
                    onChange={(event) =>
                      setBrief((previous) => ({ ...previous, name: event.target.value }))
                    }
                    placeholder="Your name"
                    className="underline-input mt-2"
                  />
                </label>

                <label className="block" htmlFor="contact-email">
                  <span className="label">Email</span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={brief.email}
                    onChange={(event) =>
                      setBrief((previous) => ({ ...previous, email: event.target.value }))
                    }
                    placeholder="you@company.com"
                    className="underline-input mt-2"
                  />
                </label>

                <label className="block" htmlFor="contact-message">
                  <span className="label">What are you building?</span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={brief.message}
                    onChange={(event) =>
                      setBrief((previous) => ({ ...previous, message: event.target.value }))
                    }
                    placeholder="A sentence or two about the product, audience, and timeline."
                    className="underline-input mt-2 resize-y"
                  />
                </label>
              </div>

              <button type="submit" className="btn-primary mt-8 w-full">
                Send project brief
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </button>

              <a
                href={PORTFOLIO_CONTENT.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border px-4 font-mono text-[10px] uppercase tracking-[0.06em] text-muted transition-colors duration-300 hover:border-accent-text hover:text-accent-text"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Message on WhatsApp
                <span aria-hidden="true">↗</span>
              </a>

              <p
                aria-live="polite"
                className="mt-4 font-mono text-[11px] leading-5 tracking-[0.02em] text-muted"
              >
                {briefNote || 'Opens your email app with the brief filled in. No data is stored.'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-foreground">
      <div className="mx-auto max-w-[1280px] px-4 pb-24 pt-14 sm:px-6 sm:pb-8 md:px-14 md:pt-20">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <p className="text-lg font-medium tracking-[-0.02em]">Akash Lodhi</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Full-stack developer, product thinker and entrepreneur building calm, useful
              software.
            </p>
          </div>

          <div>
            <p className="label">Index</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-accent-text"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label">Elsewhere</p>
            <ul className="mt-4 text-sm">
              {ELSEWHERE.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline inline-flex min-h-11 items-center gap-1"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 overflow-hidden sm:mt-20 md:mt-28" aria-hidden="true">
          <p className="whitespace-nowrap text-[clamp(2.1rem,13.5vw,12.5rem)] font-medium leading-[0.78] tracking-[-0.07em]">
            Akash Lodhi<span className="text-accent">.</span>
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[11px] tracking-[0.04em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} Akash Lodhi</p>
          <a href="#top" className="link-underline inline-flex min-h-11 items-center justify-self-start sm:justify-self-end">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-background text-foreground">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="content" tabIndex={-1}>
          <Hero />
          <MarqueeStrip />
          <WorkSection />
          <CapabilitiesSection />
          <NowSection />
          <JourneySection />
          <CredentialsSection />
          <ContactSection />
        </main>

        <Footer />
        <MochiAgent />
      </div>
    </MotionConfig>
  );
}

export default App;
