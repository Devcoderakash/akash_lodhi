export type ProjectIconKind =
  | 'warehouse'
  | 'home'
  | 'campus'
  | 'mail'
  | 'volt'
  | 'dining'
  | 'ml'
  | 'shield'
  | 'trophy'
  | 'sofa'
  | 'receipt'
  | 'code';

export type ProjectCategory =
  | 'SaaS & Business Systems'
  | 'AI, ML & Data Science'
  | 'Mobile & Marketplaces'
  | 'Web Platforms & Civic Tech';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'SaaS & Business Systems',
  'AI, ML & Data Science',
  'Mobile & Marketplaces',
  'Web Platforms & Civic Tech',
];

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  icon: ProjectIconKind;
  overview: string;
  problemSolved: string;
  myContribution: string;
  techStack: string[];
  status: 'In Development' | 'Active Build' | 'Hackathon Prototype';
  screenshots: string[];
  thumbnailUrl: string;
  thumbnailFit?: 'cover' | 'contain';
  thumbnailAlt?: string;
  previewImageUrl?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

/**
 * Single projects data file — populated from real repositories on
 * https://github.com/Devcoderakash. Empty optional fields are hidden automatically.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'stockin',
    title: 'StockIN',
    category: 'SaaS & Business Systems',
    icon: 'warehouse',
    overview:
      'Enterprise inventory, quotation estimation, customer CRM, and GST tax invoicing suite.',
    problemSolved:
      'Distribution, wholesale, and retail businesses often rely on separate spreadsheets for inventory and external tools for billing—causing overselling, stock mismatches, and missed receivables.',
    myContribution:
      'Built the full-stack React 19 + TypeScript monorepo with dimension-based billing, atomic quotation-to-invoice conversion, customer ledger reconciliation, and Supabase PostgreSQL with RLS.',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Express', 'Supabase', 'PostgreSQL'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/stockin.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'StockIN live interface preview',
    liveDemoUrl: 'https://stock-in-frontend.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/StockIN',
  },
  {
    id: 'homi',
    title: 'Homi',
    category: 'Mobile & Marketplaces',
    icon: 'home',
    overview:
      'On-demand hyper-local household services platform connecting customers with local service professionals.',
    problemSolved:
      'Finding dependable local household professionals often relies on scattered contacts with no structured quoting, privacy masking, or booking flow.',
    myContribution:
      'Built Next.js 16 customer and admin web apps paired with a Go (Gin + GORM) REST API and Supabase PostgreSQL & Storage.',
    techStack: ['Next.js 16', 'TypeScript', 'Go', 'Gin', 'Supabase', 'PostgreSQL'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/homi.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Homi promotional visual',
    previewImageUrl: 'https://homi-kappa.vercel.app/images/homi-promo-banner.jpg',
    liveDemoUrl: 'https://homi-kappa.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/Homi',
  },
  {
    id: 'bunkkerrs',
    title: 'Bunkkerrs',
    category: 'Mobile & Marketplaces',
    icon: 'campus',
    overview:
      'Campus Social OS — a Gen-Z mobile and web social platform built for college students.',
    problemSolved:
      'Campus updates, student communities, and peer connections are fragmented across noisy chat groups with no dedicated student-first mobile experience.',
    myContribution:
      'Built the Flutter (Android & iOS) app backed by Supabase alongside a companion React + Tailwind web landing and admin experience.',
    techStack: ['Flutter', 'Dart', 'Supabase', 'React', 'Tailwind CSS'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/bunkkerrs.png',
    thumbnailFit: 'contain',
    thumbnailAlt: 'Bunkkerrs app logo',
    previewImageUrl: 'https://website-five-beige-12.vercel.app/images/app_logo.png',
    liveDemoUrl: 'https://website-five-beige-12.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/bunkkerr_APP',
  },
  {
    id: 'mailpilot',
    title: 'MailPilot',
    category: 'SaaS & Business Systems',
    icon: 'mail',
    overview:
      'Email marketing and automation SaaS platform for high-throughput campaigns and event-driven workflows.',
    problemSolved:
      'Managing outreach campaigns, reliable asynchronous scheduling, and behavioral analytics usually requires stitching together fragile tools.',
    myContribution:
      'Engineered the React 18 + TypeScript SPA, Express API gateway, Prisma ORM models on Supabase, and BullMQ job queues on Redis.',
    techStack: ['React 18', 'TypeScript', 'Express', 'Prisma', 'Supabase', 'Redis', 'BullMQ'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/mailpilot.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'MailPilot project mark',
    githubUrl: 'https://github.com/Devcoderakash/E_MAILER',
  },
  {
    id: 'voltroute',
    title: 'VoltRoute',
    category: 'AI, ML & Data Science',
    icon: 'volt',
    overview:
      'Smart EV charging decision engine recommending optimal charging bays from battery telemetry and queue states.',
    problemSolved:
      'Electric vehicle drivers face range uncertainty and charger contention when station queue states and real-world range calculations are disconnected.',
    myContribution:
      'Built the React 19 + FastAPI platform combining vehicle telemetry, station queue states, and Groq / Llama 3.3 decision rationale.',
    techStack: ['React 19', 'Tailwind CSS', 'FastAPI', 'Python', 'Groq / Llama 3.3'],
    status: 'Hackathon Prototype',
    screenshots: [],
    thumbnailUrl: '/projects/voltroute.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'VoltRoute live interface preview',
    liveDemoUrl: 'https://ev-smart-charging.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/VOLT-ROUTE',
  },
  {
    id: 'intelilearn',
    title: 'IntelliLearn',
    category: 'AI, ML & Data Science',
    icon: 'campus',
    overview:
      'Full-stack AI learning platform with a contextual tutor, lecture video analyzer, and PYQ test generator.',
    problemSolved:
      'Students juggle fragmented tools for math/code explanations, long lecture videos, practice tests, and interview preparation.',
    myContribution:
      'Developed the full-stack learning workspace with KaTeX/LaTeX rendering, timestamped video Q&A, and interactive exam-board PYQ practice tests.',
    techStack: ['TypeScript', 'React', 'AI Tutor', 'KaTeX'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/intelilearn.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'IntelliLearn project visual',
    previewImageUrl:
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200',
    liveDemoUrl: 'https://intelilearn-three.vercel.app/',
    githubUrl: 'https://github.com/Devcoderakash/intelilearn',
  },
  {
    id: 'ev-range-ml',
    title: 'TechTrack EV Range ML',
    category: 'AI, ML & Data Science',
    icon: 'ml',
    overview:
      'Machine learning regression pipeline predicting electric vehicle driving range from static vehicle specifications.',
    problemSolved:
      'Estimating EV range transparently from manufacturer specs requires calibrated confidence intervals and interpretable feature attributions.',
    myContribution:
      'Engineered Nested CV model training, SHAP explainability, MLflow tracking, FastAPI inference endpoint, Streamlit UI, Docker, and CI checks.',
    techStack: ['Python', 'Scikit-Learn', 'SHAP', 'MLflow', 'FastAPI', 'Streamlit'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/ev-range-ml.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'TechTrack EV Range ML project mark',
    githubUrl: 'https://github.com/Devcoderakash/EV_range_prediction_model',
  },
  {
    id: 'govverify',
    title: 'GovVerify',
    category: 'Web Platforms & Civic Tech',
    icon: 'shield',
    overview:
      'Identity verification and risk assessment prototype running client-side OCR and cross-document reconciliation.',
    problemSolved:
      'Manual citizen document checks at registration desks are prone to missed expiration dates and cross-document field mismatches.',
    myContribution:
      'Built the verification officer dashboard with client-side OCR extraction, synthetic reference matching, and auditable risk dossiers.',
    techStack: ['TypeScript', 'React', 'Client-side OCR', 'Risk Scoring'],
    status: 'Hackathon Prototype',
    screenshots: [],
    thumbnailUrl: '/projects/govverify.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'GovVerify project mark',
    githubUrl: 'https://github.com/Devcoderakash/verified-citizen-link',
  },
  {
    id: 'apex',
    title: 'APEX 1.0',
    category: 'Web Platforms & Civic Tech',
    icon: 'trophy',
    overview:
      'Full-stack hackathon web platform featuring team registration, Cashfree payments, and an admin console.',
    problemSolved:
      'Organizing a large hackathon requires seamless team onboarding, verified payment collection, and live participant management in one place.',
    myContribution:
      'Built the React + TanStack Router frontend, Express TypeScript API, Cashfree payment integration, and Supabase migrations.',
    techStack: ['React', 'TanStack Router', 'Express', 'TypeScript', 'Supabase', 'Cashfree'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/apex.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'APEX 1.0 live interface preview',
    liveDemoUrl: 'https://apexhack.online',
    githubUrl: 'https://github.com/Devcoderakash/apex',
  },
];
