import type { LucideIcon } from 'lucide-react';
import { Cloud, Code2, LayoutGrid, Sparkles } from 'lucide-react';
import type { CertificationCategory } from '../data/portfolio';

export const CERTIFICATION_CATEGORY_ICONS: Record<CertificationCategory, LucideIcon> = {
  AI: Sparkles,
  Programming: Code2,
  Cloud: Cloud,
  Tools: LayoutGrid,
};
