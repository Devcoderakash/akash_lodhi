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
  | 'Web Platforms & Civic Tech'
  | 'Creative & Brand Experiences'
  | 'Python, Data & CS Foundations';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'SaaS & Business Systems',
  'AI, ML & Data Science',
  'Mobile & Marketplaces',
  'Web Platforms & Civic Tech',
  'Creative & Brand Experiences',
  'Python, Data & CS Foundations',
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
    id: 'resto',
    title: 'RESTO V2',
    category: 'SaaS & Business Systems',
    icon: 'dining',
    overview:
      'Digital dining, QR-ordering, and real-time kitchen operations platform for restaurants.',
    problemSolved:
      'Restaurants need synchronized table QR ordering, server-side GST billing, and live kitchen state transitions without manual order relays.',
    myContribution:
      'Built the customer QR-ordering app, 6-stage kitchen operations dashboard, and Node/Express + Supabase PostgreSQL realtime SSE backend.',
    techStack: ['React 19', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'PostgreSQL'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/resto-v2.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'RESTO V2 project mark',
    liveDemoUrl: 'https://resto-hazel-three.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/RESTO',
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
  {
    id: 'satish-furniture',
    title: 'Satish Furniture & Doors',
    category: 'Creative & Brand Experiences',
    icon: 'sofa',
    overview:
      'Editorial web showcase and digital product catalog for a Bhopal furniture and custom carpentry showroom.',
    problemSolved:
      'Local craft showrooms often lack a fast, modern digital catalog where homeowners and architects can browse bespoke woodwork.',
    myContribution:
      'Designed and built the responsive React 19 + TypeScript + Tailwind CSS v4 showcase with hardened security headers.',
    techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/satish-furniture.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Satish Furniture & Doors showroom visual',
    previewImageUrl:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    liveDemoUrl: 'https://interiors-by-aura.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/interiors-by-aura',
  },
  {
    id: 'akash-bill-book',
    title: 'Aakash Bill Book',
    category: 'SaaS & Business Systems',
    icon: 'receipt',
    overview:
      'Fast GST and non-GST invoice generator with automatic tax math, amount-in-words, and A4 print layout.',
    problemSolved:
      'Small shop owners need quick, print-ready GST and normal bills without fighting bloated accounting software.',
    myContribution:
      'Built the React + TypeScript billing app with auto-incrementing invoice numbers, SGST/CGST calculation, and offline browser storage.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Print A4'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/akash-bill-book.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Aakash Bill Book live interface preview',
    liveDemoUrl: 'https://akash-bill-book.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/Akash-bill-book',
  },
  {
    id: 'visit-reward-dashboard',
    title: 'AURA Rewards Dashboard',
    category: 'SaaS & Business Systems',
    icon: 'trophy',
    overview:
      'Customer visit-tracking and loyalty rewards management dashboard backed by Supabase.',
    problemSolved:
      'Local businesses need a simple way to track repeat customer visits and issue loyalty rewards without manual punch cards.',
    myContribution:
      'Authored the PRD/TRD and built the TypeScript web dashboard with Supabase backend integration.',
    techStack: ['TypeScript', 'React', 'Supabase', 'Tailwind CSS'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/visit-reward-dashboard.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'AURA Rewards Dashboard project mark',
    liveDemoUrl: 'https://visit-reward-dashboard.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/visit-reward-dashboard',
  },
  {
    id: 'invoice-project',
    title: 'Aakash Furniture GST Invoice',
    category: 'SaaS & Business Systems',
    icon: 'receipt',
    overview:
      'GST-compliant invoicing and billing web app with client-side PDF export, HSN codes, and WhatsApp sharing.',
    problemSolved:
      'Furniture retail and manufacturing businesses require CGST/SGST/IGST invoices with HSN codes and offline-first storage.',
    myContribution:
      'Built with React 19, TypeScript, Tailwind CSS v4, jsPDF, html2canvas, and Vitest unit tests.',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'jsPDF', 'Vitest'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/invoice-project.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Aakash Furniture GST Invoice project mark',
    githubUrl: 'https://github.com/Devcoderakash/Invoice-project',
  },
  {
    id: 'voice-task-ai',
    title: 'Voice Task AI',
    category: 'AI, ML & Data Science',
    icon: 'mail',
    overview:
      'Voice-first task management web app built with React 19, Vite, and Tailwind CSS.',
    problemSolved:
      'Capturing quick tasks hands-free should be faster than typing into multi-step todo forms.',
    myContribution:
      'Built the React 19 + Vite frontend with interactive task completion feedback and modular UI components.',
    techStack: ['React 19', 'JavaScript', 'Vite', 'Tailwind CSS'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/voice-task-ai.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Voice Task AI project mark',
    githubUrl: 'https://github.com/Devcoderakash/voice-task-ai',
  },
  {
    id: 'cjp-bhopal',
    title: 'CJP Bhopal Chapter',
    category: 'Web Platforms & Civic Tech',
    icon: 'trophy',
    overview:
      'Interactive community web platform built with React, TypeScript, Tailwind CSS, and shadcn/ui.',
    problemSolved:
      'Provides an expressive, responsive digital hub for community updates and local chapter engagement.',
    myContribution:
      'Built and deployed the TypeScript + Vite web application on Vercel with Cloudflare Wrangler config.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/cjp-bhopal.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'CJP Bhopal Chapter project mark',
    liveDemoUrl: 'https://cockroach-janta-party-bhopal-chapte.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/COCKROACH-JANTA-PARTY-BHOPAL-CHAPTER',
  },
  {
    id: 'student-marks-check',
    title: 'Student Marks Check',
    category: 'Python, Data & CS Foundations',
    icon: 'code',
    overview:
      'Python application for checking, validating, and analyzing student marks with automated test coverage.',
    problemSolved:
      'Manual mark-sheet verification is error-prone and slow without automated validation checks.',
    myContribution:
      'Structured a clean Python package with app modules, documentation, and unit tests.',
    techStack: ['Python', 'Pytest', 'CLI / App'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/student-marks-check.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Student Marks Check project mark',
    githubUrl: 'https://github.com/Devcoderakash/student_marks_check',
  },
  {
    id: 'case-study-2',
    title: 'Chemical Property Visualizer',
    category: 'Python, Data & CS Foundations',
    icon: 'ml',
    overview:
      'Python data visualization case study analyzing chemical property datasets from Excel spreadsheets.',
    problemSolved:
      'Turns raw multi-column chemical dataset spreadsheets into clear visual insights.',
    myContribution:
      'Built the Python analysis and visualization script for the Case Study 2 dataset.',
    techStack: ['Python', 'Data Visualization', 'Excel'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/case-study-2.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Chemical Property Visualizer project mark',
    githubUrl: 'https://github.com/Devcoderakash/Case_Study_2',
  },
  {
    id: 'dsa-question',
    title: 'DSA & LeetCode Solutions',
    category: 'Python, Data & CS Foundations',
    icon: 'code',
    overview:
      'Structured repository of Data Structures and Algorithms solutions in Python with progress stats.',
    problemSolved:
      'Maintains clean, documented algorithmic solutions for technical interview preparation.',
    myContribution:
      'Implemented and documented classic LeetCode problems including Two Sum, Add Two Numbers, and Median of Two Sorted Arrays.',
    techStack: ['Python', 'Algorithms', 'Data Structures'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/dsa-question.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'DSA & LeetCode Solutions project mark',
    githubUrl: 'https://github.com/Devcoderakash/DSA_Question',
  },
  {
    id: 'amcat-python-pyq',
    title: 'AMCAT Python PYQ Practice',
    category: 'Python, Data & CS Foundations',
    icon: 'code',
    overview:
      'Python practice sheet covering previous-year AMCAT coding and aptitude problem patterns.',
    problemSolved:
      'Organizes timed coding assessment practice problems in Python for placement readiness.',
    myContribution:
      'Solved and compiled AMCAT Python PYQ exercises in a dedicated practice repository.',
    techStack: ['Python', 'Problem Solving'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/amcat-python-pyq.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'AMCAT Python PYQ Practice project mark',
    githubUrl: 'https://github.com/Devcoderakash/AMCAT-Python-PYQ-Practice-Sheet',
  },
  {
    id: 'dhun-lounge',
    title: 'Dhun Lounge',
    category: 'Creative & Brand Experiences',
    icon: 'sofa',
    overview:
      'A cinematic, nostalgic music lounge — a virtual café for Hindi and indie songs tied to memories.',
    problemSolved:
      'Streaming interfaces optimise for catalogue volume. Dhun Lounge explores a slower, mood-led listening experience built around nostalgia, place and memory.',
    myContribution:
      'Designed and built the immersive React experience with a cosy café atmosphere, cinematic transitions, minimal floating player UI and responsive behaviour.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/dhun-lounge.jpg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Dhun Lounge live interface preview',
    liveDemoUrl: 'https://dhun-lounge.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/dhun-lounge',
  },
  {
    id: 'ai-review-boost',
    title: 'ReviewQR AI',
    category: 'SaaS & Business Systems',
    icon: 'mail',
    overview:
      'QR-first review acceleration platform that turns in-store visits into Google reviews with AI-assisted drafts and private triage.',
    problemSolved:
      'Customers want to leave a review but freeze at a blank text box, while unhappy experiences need a private path before they become public.',
    myContribution:
      'Built the mobile review journey, showroom dashboard, QR studio, analytics funnel and private triage workflow with context-aware draft generation.',
    techStack: ['React', 'TypeScript', 'TanStack Router', 'Tailwind CSS', 'AI drafts'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/ai-review-boost.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'ReviewQR AI project mark',
    githubUrl: 'https://github.com/Devcoderakash/ai-review-boost',
  },
  {
    id: 'aakash-furniture-catalog',
    title: 'Aakash Furniture Catalog',
    category: 'SaaS & Business Systems',
    icon: 'sofa',
    overview:
      'Furniture showroom catalog and cloud-backed admin portal with Google Drive media management.',
    problemSolved:
      'Local furniture showrooms need a modern catalog and a simple way to publish product photography without a heavyweight ecommerce stack.',
    myContribution:
      'Built the public catalog, admin portal, Express and MongoDB API, JWT auth and Google Drive upload flow in a Bun workspace.',
    techStack: ['React 19', 'TanStack Router', 'Tailwind CSS v4', 'Express', 'MongoDB', 'Google Drive API'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/aakash-furniture-catalog.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'Aakash Furniture Catalog project mark',
    githubUrl: 'https://github.com/Devcoderakash/aakash-furniture-catalog',
  },
  {
    id: 'studyforge-notes-hub',
    title: 'StudyForge Notes Hub',
    category: 'Web Platforms & Civic Tech',
    icon: 'campus',
    overview:
      'Academic notes discovery and lead-generation portal built for SISTec and RGPV students.',
    problemSolved:
      'Students lose precious revision time hunting through unorganised PDFs, dead WhatsApp groups and syllabus files that never match the exam.',
    myContribution:
      'Built the interactive note showcase, subject directory, preview modals, pricing flow and WhatsApp lead capture.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/studyforge-notes-hub.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'StudyForge Notes Hub project mark',
    githubUrl: 'https://github.com/Devcoderakash/studyforge-notes-hub',
  },
  {
    id: 'vibehaus-aesthetic-hub',
    title: 'VIBEHAUS Studio',
    category: 'Creative & Brand Experiences',
    icon: 'sofa',
    overview:
      'Pinterest-inspired room transformation and aesthetic desk setup studio with a WhatsApp inquiry flow.',
    problemSolved:
      'Made-to-order decor studios need a visual portfolio that turns inspiration into qualified custom requests without a traditional checkout.',
    myContribution:
      'Built the masonry inspiration gallery, touch-friendly before/after slider, policy pages and WhatsApp quote flow.',
    techStack: ['React', 'Vite', 'TanStack Router', 'Tailwind CSS', 'Framer Motion'],
    status: 'Active Build',
    screenshots: [],
    thumbnailUrl: '/projects/vibehaus-aesthetic-hub.svg',
    thumbnailFit: 'cover',
    thumbnailAlt: 'VIBEHAUS Studio project mark',
    liveDemoUrl: 'https://vibehaus-aesthetic-hub.vercel.app',
    githubUrl: 'https://github.com/Devcoderakash/vibehaus-aesthetic-hub',
  },
];
