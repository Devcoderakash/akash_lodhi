import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  AudioLines,
  Binary,
  Braces,
  BrainCircuit,
  ChartColumn,
  Code2,
  Cpu,
  Database,
  HardDrive,
  LayoutGrid,
  Network,
  Sparkles,
  Telescope,
  WandSparkles,
  Webhook,
  Workflow,
} from 'lucide-react';
import { CERTIFICATION_CATEGORY_ICONS } from '../config/certification.config';
import type { CertificationItem } from '../data/portfolio';

const CERTIFICATE_ICONS: Record<string, LucideIcon> = {
  'google-workspace-ai': LayoutGrid,
  'cisco-python-1': Code2,
  'gcp-genai-gemini': Sparkles,
  'gcp-prompt-vertex': WandSparkles,
  'cisco-modern-ai': BrainCircuit,
  'cisco-insights-ai': Telescope,
  'cisco-c-2': Binary,
  'cisco-c-1': Braces,
  'gcp-serverless-api': Webhook,
  'gcp-looker': ChartColumn,
  'gcp-dataplex': Database,
  'gcp-speech-lang': AudioLines,
  'gcp-event-messaging': Workflow,
  'gcp-cloud-storage': HardDrive,
  'gcp-monitoring': Activity,
  'gcp-networking': Network,
  'gcp-compute': Cpu,
};

export function CertificationMark({
  certificate,
  size = 'card',
}: {
  certificate: CertificationItem;
  size?: 'card' | 'modal';
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const Icon =
    CERTIFICATE_ICONS[certificate.id] ??
    CERTIFICATION_CATEGORY_ICONS[certificate.category];
  const showImage = Boolean(certificate.badgeImageUrl) && !imageFailed;

  // Google Cloud badges are wide artwork with white top/bottom margins baked in.
  // Cropping them to their 3:2 band makes the badge fill the tile.
  const isWideBadge = certificate.issuer === 'Google Cloud';
  const isModal = size === 'modal';

  return (
    <span
      aria-hidden={showImage ? undefined : true}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-muted-surface transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 ${
        isModal
          ? isWideBadge
            ? 'h-28 w-[168px] rounded-[20px]'
            : 'h-28 w-28 rounded-[20px]'
          : isWideBadge
            ? 'h-16 w-24 rounded-[14px]'
            : 'h-16 w-16 rounded-[14px]'
      }`}
    >
      {showImage ? (
        <img
          src={certificate.badgeImageUrl}
          alt={`${certificate.issuer} credential badge — ${certificate.title}`}
          width={isWideBadge ? (isModal ? 168 : 96) : isModal ? 112 : 64}
          height={isModal ? 112 : 64}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
            isWideBadge ? 'object-cover' : 'object-contain p-1.5'
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : null}

      {!showImage || !imageLoaded ? (
        <Icon
          className={isModal ? 'h-8 w-8' : 'h-6 w-6'}
          strokeWidth={1.6}
        />
      ) : null}
    </span>
  );
}
