import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  BrainCircuit,
  Code2,
  GraduationCap,
  Home,
  Image as ImageIcon,
  Mail,
  ReceiptText,
  ShieldCheck,
  Sofa,
  Trophy,
  UtensilsCrossed,
  Warehouse,
  Zap,
} from 'lucide-react';
import type { ProjectIconKind, ProjectItem } from '../data/projects';
import { withBase } from '../lib/base';

const PROJECT_ICONS: Record<ProjectIconKind, LucideIcon> = {
  warehouse: Warehouse,
  home: Home,
  campus: GraduationCap,
  mail: Mail,
  volt: Zap,
  dining: UtensilsCrossed,
  ml: BrainCircuit,
  shield: ShieldCheck,
  trophy: Trophy,
  sofa: Sofa,
  receipt: ReceiptText,
  code: Code2,
};

export function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const Icon = PROJECT_ICONS[project.icon] ?? ImageIcon;
  const showImage = Boolean(project.thumbnailUrl) && !imageFailed;
  const fit = project.thumbnailFit ?? 'cover';
  const alt =
    project.thumbnailAlt ??
    (fit === 'contain' ? `${project.title} logo` : `${project.title} project preview`);

  return (
    <span
      aria-hidden={showImage ? undefined : true}
      className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-border bg-muted-surface text-muted transition-transform duration-500 ease-expo group-hover:-translate-y-0.5"
    >
      {showImage ? (
        <img
          src={withBase(project.thumbnailUrl)}
          alt={alt}
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
            fit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : null}

      {!showImage || !imageLoaded ? (
        <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
      ) : null}
    </span>
  );
}
