export interface CapabilityItem {
  id: string;
  title: string;
  oneLiner: string;
  details: string;
}

export interface NextItem {
  id: string;
  title: string;
  badge: 'Active Venture' | 'Idea';
  description: string;
}

export interface PathItem {
  title: string;
  meta: string;
  line: string;
}

export type CertificationCategory = 'AI' | 'Programming' | 'Cloud' | 'Tools';

export const CERTIFICATION_CATEGORIES = ['AI', 'Programming', 'Cloud', 'Tools'] as const;

export interface CertificationItem {
  id: string;
  title: string;
  description: string;
  category: CertificationCategory;
  issuer: string;
  issuedAt: string;
  skills: string[];
  credentialUrl?: string;
  credentialId?: string;
  badgeImageUrl?: string;
  certificateImageUrl?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const PORTFOLIO_CONTENT = {
  hero: {
    headline: "I don't follow the blueprint. I create new ones.",
    subline:
      'Akash Lodhi — full-stack developer, product thinker and entrepreneur. I design and build calm, useful products from the database to the last pixel.',
    bioLine: 'BTech CS (AI and Data Science) · Bhopal, India',
    indexLabel: 'Independent portfolio',
    locationLine: 'Bhopal, India · Working everywhere',
    name: 'Akash Lodhi',
    roleLine: 'Developer / Product thinker / Entrepreneur',
    statementMuted: 'Not following blueprints.',
    statementStrong: 'Building new ones.',
    studyCaption: 'An idea, taking shape.',
    studyMeta: 'Full-stack · AI · Independent ventures',
  },
  whatIDo: [
    {
      id: 'fullstack',
      title: 'Full-stack development',
      oneLiner:
        'Shipping complete web products across frontend interfaces, APIs, and databases.',
      details: 'React, TypeScript, JavaScript, Node.js, Express, Go.',
    },
    {
      id: 'uiux',
      title: 'UI/UX design',
      oneLiner:
        'Crafting calm, intentional layouts and tactile interactions people enjoy using.',
      details: 'Design systems, responsive typography, accessible flows.',
    },
    {
      id: 'ai',
      title: 'AI and automation',
      oneLiner:
        'Exploring practical machine learning, data science, and background workflow automation.',
      details: 'Python, Machine Learning, Data Science, BullMQ, AI workflows.',
    },
    {
      id: 'product',
      title: 'Product engineering',
      oneLiner:
        'Framing real-world problems first and scoping lean, useful software.',
      details: 'Problem discovery, MVP architecture, user-first iteration.',
    },
    {
      id: 'backend',
      title: 'Backend architecture',
      oneLiner:
        'Designing clean relational schemas, concurrent APIs, and reliable job queues.',
      details: 'PostgreSQL, Supabase, Prisma, Redis, Go services.',
    },
  ] as CapabilityItem[],
  buildingNext: [
    {
      id: 'wttudio',
      title: 'WT&tudio',
      badge: 'Active Venture',
      description:
        'A creative technology studio building expressive digital experiences, modern websites and innovative web solutions.',
    },
    {
      id: 'saas-micro-ops',
      title: 'AI Micro-Ops for Local Shops',
      badge: 'Idea',
      description:
        'Exploring lightweight tools that turn informal customer messages into clean stock and invoice records.',
    },
    {
      id: 'builder-graph',
      title: 'Builder Context Memory',
      badge: 'Idea',
      description:
        'Connecting code commits directly with product notes and next experiments.',
    },
  ] as NextItem[],
  path: [
    {
      title: 'BTech CS (AI and Data Science)',
      meta: 'SISTec, Bhopal',
      line: 'Building strong foundations in computer science, artificial intelligence, and data science.',
    },
    {
      title: 'Development journey',
      meta: 'Full-Stack Products',
      line: 'Built StockIN, Homi, MailPilot, VoltRoute, IntelliLearn, and RESTO while learning by shipping.',
    },
    {
      title: 'Hackathons',
      meta: 'NIT Nagpur · APEX 1.0',
      line: '2nd Runner-Up at Rising India Hackathon, NIT Nagpur (₹11,000 recognition) and APEX 1.0 participant.',
    },
    {
      title: 'Entrepreneurial steps',
      meta: 'WT&tudio',
      line: 'Turning product curiosity and software craft into independent ventures and experiments.',
    },
  ] as PathItem[],
  certifications: [
    {
      id: 'google-workspace-ai',
      title: 'Get Started with Google Workspace Tools Skill Badge',
      description:
        'A hands-on introduction to Google Workspace tools, with an AI foundation for everyday productivity.',
      category: 'Tools',
      issuer: 'Google',
      issuedAt: '2024',
      skills: ['Artificial Intelligence (AI)'],
      credentialUrl:
        'https://www.credly.com/badges/6241b4c7-2160-411b-aaf1-773dd6b2e7e6/linked_in_profile',
    },
    {
      id: 'cisco-python-1',
      title: 'Python Essentials 1',
      description:
        'Foundational Python skills covering syntax, logic and procedural programming.',
      category: 'Programming',
      issuer: 'Cisco',
      issuedAt: 'Oct 2026',
      skills: ['Python', 'Algorithmic Thinking', 'Procedural Programming'],
      credentialUrl:
        'https://www.credly.com/badges/ffc5968e-3eb3-4d7b-912e-36806d915de5',
      badgeImageUrl:
        'https://images.credly.com/images/68c0b94d-f6ac-40b1-a0e0-921439eb092e/image.png',
    },
    {
      id: 'gcp-genai-gemini',
      title: 'Develop GenAI Apps with Gemini and Streamlit Skill Badge',
      description:
        'Build generative AI applications with Gemini, Vertex AI and Streamlit.',
      category: 'AI',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Generative AI', 'Gemini', 'Vertex AI', 'Streamlit', 'Python'],
      credentialUrl:
        'https://www.credly.com/badges/5a3c5e66-733b-4b12-aa19-d2acaf3cd15f',
      badgeImageUrl:
        'https://images.credly.com/images/1dbef1bd-cdb0-40e1-bff4-8200448c3161/blob',
    },
    {
      id: 'gcp-prompt-vertex',
      title: 'Prompt Design in Vertex AI Skill Badge',
      description:
        'Prompt design patterns for building reliable experiences with Gemini APIs.',
      category: 'AI',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Artificial Intelligence (AI)', 'Gemini APIs', 'Prompt Engineering'],
      credentialUrl:
        'https://www.credly.com/badges/1d4e10a0-fe1a-4622-b097-d2b24352e161',
      badgeImageUrl:
        'https://images.credly.com/images/cef82b2e-970a-4318-8e59-c3e26b7f5c19/image.png',
    },
    {
      id: 'cisco-modern-ai',
      title: 'Introduction to Modern AI',
      description:
        'A practical introduction to machine learning, computer vision and chatbots.',
      category: 'AI',
      issuer: 'Cisco',
      issuedAt: 'Dec 2025',
      skills: ['Machine Learning', 'Computer Vision', 'Chatbots'],
      credentialUrl:
        'https://www.credly.com/badges/b8b4254c-7e04-4587-b25f-22b917622ee5',
      badgeImageUrl:
        'https://images.credly.com/images/e2d12302-10f9-40d4-8ff1-066a7008b61d/blob',
    },
    {
      id: 'cisco-insights-ai',
      title: 'Find Insights with AI',
      description:
        'Using LLMs and AI tools to analyse information and surface meaningful themes.',
      category: 'AI',
      issuer: 'Cisco',
      issuedAt: 'Dec 2025',
      skills: ['LLM Prompting', 'AI Tool Selection', 'Thematic Analysis'],
      credentialUrl:
        'https://www.credly.com/badges/57e13b1d-951a-4128-9df0-c18abbf01459',
      badgeImageUrl:
        'https://images.credly.com/images/5ba48a47-11b2-452f-a641-5184ba2f6a67/blob',
    },
    {
      id: 'cisco-c-2',
      title: 'C Essentials 2',
      description:
        'Advanced C concepts — pointers, memory management, structures and file handling.',
      category: 'Programming',
      issuer: 'Cisco',
      issuedAt: 'Dec 2025',
      skills: ['Pointers', 'Memory Management', 'Structures', 'Files'],
      credentialUrl:
        'https://www.credly.com/badges/123104ca-d2a4-410a-b8ad-6d0a779de6a3',
      badgeImageUrl:
        'https://images.credly.com/images/5d1947e0-1cca-4056-ac90-4c2a061f091f/image.png',
    },
    {
      id: 'cisco-c-1',
      title: 'C Essentials 1',
      description:
        'C programming fundamentals — arrays, functions and memory allocation.',
      category: 'Programming',
      issuer: 'Cisco',
      issuedAt: 'Dec 2025',
      skills: ['C Programming', 'Arrays', 'Functions', 'Memory Allocation'],
      credentialUrl:
        'https://www.credly.com/badges/a003a339-588a-44cc-9e70-d315909885bf',
      badgeImageUrl:
        'https://images.credly.com/images/440f3466-4d13-490e-9afd-5f2747f47806/image.png',
    },
    {
      id: 'gcp-serverless-api',
      title: 'Deploy and Secure Serverless APIs with API Gateway',
      description:
        'Deploy and secure serverless APIs with Google Cloud API Gateway.',
      category: 'Cloud',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['API Gateway', 'API Management', 'APIs'],
      credentialUrl:
        'https://www.credly.com/badges/daa3e156-3a6b-4d8f-97ce-e8de80be05d6',
      badgeImageUrl:
        'https://images.credly.com/images/bb5df9eb-54d0-4671-bed3-efb034c0682d/blob',
    },
    {
      id: 'gcp-looker',
      title: 'Get Started with Looker Skill Badge',
      description:
        'Explore, analyse and visualise data with Looker and BigQuery.',
      category: 'Tools',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['BigQuery', 'Data Analysis', 'Data Visualization', 'Looker'],
      credentialUrl:
        'https://www.credly.com/badges/aa8e9616-5753-4554-8263-87f06eb84a55',
      badgeImageUrl:
        'https://images.credly.com/images/6f45928f-206d-4340-98fd-ef9605fd8606/image.png',
    },
    {
      id: 'gcp-dataplex',
      title: 'Get Started with Dataplex Skill Badge',
      description:
        'Data mesh and governance fundamentals with Dataplex on Google Cloud.',
      category: 'Cloud',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Dataplex', 'Data Mesh', 'GCP Data Platform'],
      credentialUrl:
        'https://www.credly.com/badges/3a533026-df40-4f0f-aa30-3a3cc54881c4',
      badgeImageUrl:
        'https://images.credly.com/images/1aa38026-5e9d-45f5-becc-288601568ad5/image.png',
    },
    {
      id: 'gcp-speech-lang',
      title: 'Implement Speech and Language Solutions with Pre-trained APIs',
      description:
        'Add speech recognition and synthesis to applications with pre-trained APIs.',
      category: 'AI',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Cloud Speech API', 'Speech Recognition', 'Speech Synthesis'],
      credentialUrl:
        'https://www.credly.com/badges/85bca890-4bfb-432d-82e4-223771481024',
      badgeImageUrl:
        'https://images.credly.com/images/1e28665a-38ab-4569-bdcb-706cbcbd9b63/blob',
    },
    {
      id: 'gcp-event-messaging',
      title: 'Implement Event-Driven Messaging and Automation Workflows',
      description:
        'Automate event-driven workflows with Pub/Sub and Cloud Scheduler.',
      category: 'Cloud',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Pub/Sub', 'Cloud Scheduler'],
      credentialUrl:
        'https://www.credly.com/badges/9d92036a-67c2-465a-976a-dd8510e62011',
      badgeImageUrl:
        'https://images.credly.com/images/81d18a6f-00e5-42bf-83ca-c05f61b72f84/blob',
    },
    {
      id: 'gcp-cloud-storage',
      title: 'Implement Cloud Storage and Data Protection Solutions',
      description:
        'Implement Cloud Storage solutions with data protection and bucket lock.',
      category: 'Cloud',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Cloud Storage', 'Bucket Lock'],
      credentialUrl:
        'https://www.credly.com/badges/3bf15938-4b67-4791-b9d4-59f0f2ea86f0',
      badgeImageUrl:
        'https://images.credly.com/images/88e2d83e-e9ab-4615-a98b-c8536869e4e6/blob',
    },
    {
      id: 'gcp-monitoring',
      title: 'Monitoring in Google Cloud Skill Badge',
      description:
        'Monitor, observe and maintain workloads with Google Cloud Monitoring.',
      category: 'Cloud',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Cloud Monitoring', 'Google Cloud Platform (GCP)'],
      credentialUrl:
        'https://www.credly.com/badges/3df90490-265d-474d-948b-6da3d6b515b8',
      badgeImageUrl:
        'https://images.credly.com/images/5a9654e8-37e5-4043-8a94-eeb0f98a2a9c/image.png',
    },
    {
      id: 'gcp-networking',
      title: 'Networking Fundamentals on Google Cloud Skill Badge',
      description:
        'Core networking on Google Cloud — VPCs, load balancers and connectivity.',
      category: 'Cloud',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['VPC', 'Load Balancers', 'Networking'],
      credentialUrl:
        'https://www.credly.com/badges/4fcbb0e8-4423-454c-94cf-c15431476d64',
      badgeImageUrl:
        'https://images.credly.com/images/6edf3d92-7a1f-425f-aa2b-d17223df9cf7/image.png',
    },
    {
      id: 'gcp-compute',
      title: 'The Basics of Google Cloud Compute Skill Badge',
      description:
        'Run virtual machines and web servers on Google Cloud Compute Engine.',
      category: 'Cloud',
      issuer: 'Google Cloud',
      issuedAt: 'Oct 2024',
      skills: ['Compute Engine', 'Virtual Machines', 'Web Servers'],
      credentialUrl:
        'https://www.credly.com/badges/d3c4ba00-7549-4c7f-b4f7-7a436d24c5c2',
      badgeImageUrl:
        'https://images.credly.com/images/7623fefd-ebbd-4d8f-a053-f41dca852d9e/image.png',
    },
  ] as CertificationItem[],
  certificates: [
    {
      id: 'cert-gemini-student',
      title: 'Gemini Certified Student (University)',
      description:
        'Awarded by Google for Education for demonstrating the knowledge, skills, and core competencies needed to use Google AI.',
      category: 'AI',
      issuer: 'Google for Education',
      issuedAt: '16 Nov 2025 · Valid till Nov 2028',
      skills: ['Google AI', 'Gemini', 'Generative AI', 'AI Literacy'],
      certificateImageUrl: '/certificates/google-gemini-certified-student.jpg',
    },
    {
      id: 'cert-gdg-techsprint',
      title: 'TechSprint Hackathon 2025',
      description:
        'Recognized by Google Developer Group On Campus OIST for participation and application of Google Technology in TechSprint Hackathon 2025.',
      category: 'Tools',
      issuer: 'Google Developer Group On Campus OIST',
      issuedAt: '2025',
      skills: ['Google Technology', 'Hackathon', 'Rapid Prototyping'],
      certificateImageUrl: '/certificates/gdg-techsprint-2025.jpg',
    },
    {
      id: 'cert-saksham-mobile-dev',
      title: 'Mobile Application Development (VAC)',
      description:
        'Completed the 1-Week Value Addition Course in Mobile Application Development covering mobile app design and engineering fundamentals.',
      category: 'Programming',
      issuer: 'Saksham Digital Technology',
      issuedAt: '12–16 Jan 2026',
      skills: ['Mobile Application Development', 'UI Workflows', 'App Engineering'],
      credentialId: 'SDT01311',
      credentialUrl: 'https://sakshamdigitaltechnology.com/certificate',
      certificateImageUrl: '/certificates/saksham-mobile-dev.jpg',
    },
    {
      id: 'cert-nit-nagpur',
      title: 'Rising India Hackathon 1.0 — 2nd Runner-Up',
      description:
        'Secured 2nd Runner-Up representing Team TECH BHARAT at the national-level Rising India Hackathon organized by Nagpur Institute of Technology.',
      category: 'Tools',
      issuer: 'Nagpur Institute of Technology, Nagpur',
      issuedAt: '21–22 Apr 2026',
      skills: ['Hackathon', 'Team Leadership', 'Full-Stack Engineering', 'Problem Solving'],
      certificateImageUrl: '/certificates/nit-nagpur-rising-india-hackathon.jpg',
    },
    {
      id: 'cert-india-ai-buildathon',
      title: 'India AI Impact Buildathon',
      description:
        'Participated alongside 40,000+ participants across India in the nationwide AI innovation challenge at India AI Impact Summit 2026.',
      category: 'AI',
      issuer: 'HCL GUVI · India AI Impact Summit 2026',
      issuedAt: '16 Feb 2026',
      skills: ['Artificial Intelligence', 'AI Innovation', 'Problem Solving'],
      certificateImageUrl: '/certificates/india-ai-impact-buildathon.jpg',
    },
    {
      id: 'cert-mmgeis-esri',
      title: 'MMGEIS — Stage 1 Completion (Geospatial Technologies)',
      description:
        'Completed Stage 1 of the Master Mentors Geo-Enabling Indian Scholars (MMGEIS) program and advanced to Stage 2.',
      category: 'Tools',
      issuer: 'Centre for Knowledge Sovereignty & Esri India',
      issuedAt: '16 Dec 2026',
      skills: ['GIS', 'Geospatial Technologies', 'Spatial Analysis'],
      certificateImageUrl: '/certificates/mmgeis-esri-stage-1.jpg',
    },
    {
      id: 'cert-mycaptain',
      title: 'MyCaptain Campus Ambassador Program (Marketing)',
      description:
        'Awarded Certificate of Recognition for completing ambassadorship in Marketing under MyCaptain’s Campus Ambassador Program.',
      category: 'Tools',
      issuer: 'MyCaptain (By Imarticus Learning)',
      issuedAt: '29 Apr 2026',
      skills: ['Marketing', 'Community Growth', 'Campus Leadership'],
      certificateImageUrl: '/certificates/mycaptain-campus-ambassador.jpg',
    },
    {
      id: 'cert-cisco-python-1',
      title: 'Python Essentials 1',
      description:
        'Completed Python Essentials 1 offered by Sagar Group of Institutions-SISTec through the Cisco Networking Academy & Python Institute program.',
      category: 'Programming',
      issuer: 'Cisco Networking Academy · Python Institute',
      issuedAt: '15 Oct 2026',
      skills: ['Python', 'Algorithmic Thinking', 'Procedural Programming'],
      credentialId: '9feffdba-eed2-4961-aef8-ccf047382525',
      credentialUrl: 'https://www.credly.com/badges/ffc5968e-3eb3-4d7b-912e-36806d915de5',
      certificateImageUrl: '/certificates/cisco-python-essentials-1.jpg',
    },
    {
      id: 'cert-cisco-modern-ai',
      title: 'Introduction to Modern AI',
      description:
        'Completed Introduction to Modern AI offered by Sagar Group of Institutions-SISTec through the Cisco Networking Academy program.',
      category: 'AI',
      issuer: 'Cisco Networking Academy',
      issuedAt: '27 Dec 2025',
      skills: ['Modern AI', 'Machine Learning', 'Computer Vision', 'Chatbots'],
      credentialId: '7e7bba55-817e-4d29-a284-f881abec94a0',
      credentialUrl: 'https://www.credly.com/badges/b8b4254c-7e04-4587-b25f-22b917622ee5',
      certificateImageUrl: '/certificates/cisco-intro-modern-ai.jpg',
    },
    {
      id: 'cert-cisco-apply-ai',
      title: 'Apply AI: Analyze Customer Reviews',
      description:
        'Completed Apply AI: Analyze Customer Reviews offered by Sagar Group of Institutions-SISTec through the Cisco Networking Academy program.',
      category: 'AI',
      issuer: 'Cisco Networking Academy',
      issuedAt: '27 Dec 2025',
      skills: ['Applied AI', 'Sentiment Analysis', 'LLM Prompting'],
      credentialId: '46d8b594-639a-454d-8a28-e07537ecb6de',
      certificateImageUrl: '/certificates/cisco-apply-ai-reviews.jpg',
    },
    {
      id: 'cert-cisco-packet-tracer',
      title: 'Getting Started with Cisco Packet Tracer',
      description:
        'Completed Getting Started with Cisco Packet Tracer offered by Networking Academy through the Cisco Networking Academy program.',
      category: 'Cloud',
      issuer: 'Cisco Networking Academy',
      issuedAt: '14 Dec 2026',
      skills: ['Cisco Packet Tracer', 'Networking', 'Network Simulation'],
      credentialId: '715319dc-8adb-4016-bbed-e98ee191fbaa',
      certificateImageUrl: '/certificates/cisco-packet-tracer.jpg',
    },
    {
      id: 'cert-cisco-c-2',
      title: 'C Essentials 2',
      description:
        'Completed C Essentials 2 offered by Sagar Group of Institutions-SISTec through the Cisco Networking Academy & C++ Institute program.',
      category: 'Programming',
      issuer: 'Cisco Networking Academy · C++ Institute',
      issuedAt: '31 Dec 2025',
      skills: ['C Programming', 'Pointers', 'Memory Management', 'Structures'],
      credentialUrl: 'https://www.credly.com/badges/123104ca-d2a4-410a-b8ad-6d0a779de6a3',
      certificateImageUrl: '/certificates/cisco-c-essentials-2.jpg',
    },
    {
      id: 'cert-cisco-c-1',
      title: 'C Essentials 1',
      description:
        'Completed C Essentials 1 offered by Sagar Group of Institutions-SISTec through the Cisco Networking Academy & C++ Institute program.',
      category: 'Programming',
      issuer: 'Cisco Networking Academy · C++ Institute',
      issuedAt: '14 Dec 2025',
      skills: ['C Programming', 'Arrays', 'Functions', 'Memory Allocation'],
      credentialUrl: 'https://www.credly.com/badges/a003a339-588a-44cc-9e70-d315909885bf',
      certificateImageUrl: '/certificates/cisco-c-essentials-1.jpg',
    },
  ] as CertificationItem[],
  credlyProfileUrl: 'https://www.credly.com/users/akash-lodhi.cef8c9ec',
  skillsMatrix: [
    {
      group: 'Frontend & Mobile',
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Flutter', 'Dart', 'TanStack Router'],
    },
    {
      group: 'Backend & Databases',
      items: ['Node.js', 'Express', 'Go (Gin)', 'FastAPI', 'PostgreSQL', 'Supabase', 'Prisma', 'Redis', 'BullMQ'],
    },
    {
      group: 'AI, ML & Data Science',
      items: ['Python', 'Artificial Intelligence (AI)', 'Generative AI', 'Vertex AI', 'Gemini APIs', 'Prompt Engineering', 'Scikit-Learn', 'SHAP', 'MLflow'],
    },
    {
      group: 'Cloud & Foundations',
      items: ['Google Cloud Platform (GCP)', 'BigQuery', 'Looker', 'API Gateway', 'Cloud Storage', 'C / C++', 'Git & CI/CD'],
    },
  ] as SkillGroup[],
  contact: {
    heading: "Let's build something worth remembering.",
    email: 'lodhiakash286@gmail.com',
    whatsapp: '7869461895',
    whatsappDisplay: '+91 78694 61895',
    whatsappUrl: 'https://wa.me/917869461895',
    links: [
      {
        label: 'Email',
        href: 'mailto:lodhiakash286@gmail.com',
      },
      {
        label: 'WhatsApp',
        href: 'https://wa.me/917869461895',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/-akash-lodhi/',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/Devcoderakash',
      },
      {
        label: 'Instagram',
        href: null as string | null,
      },
    ],
  },
};
