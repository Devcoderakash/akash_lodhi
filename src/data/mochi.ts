import { PORTFOLIO_CONTENT } from './portfolio';
import { PROJECTS, type ProjectItem } from './projects';

export interface MochiAction {
  label: string;
  href?: string;
  projectId?: string;
  showAll?: boolean;
}

export interface MochiReply {
  text: string;
  actions?: MochiAction[];
}

const PROJECT_COUNT = PROJECTS.length;
const CREDENTIAL_COUNT = PORTFOLIO_CONTENT.certifications.length;

export const MOCHI_SUGGESTIONS = [
  'Show me around',
  'Explore projects',
  'What are his skills?',
  'How do I contact him?',
] as const;

export const MOCHI_HOVER_LINES = [
  'Mrrp? Want me to show you around?',
  'I know where everything is.',
  'Should I introduce you to Akash?',
  'Looking for his projects?',
  'I can take you to his skills.',
] as const;

export const MOCHI_INTRO = {
  title: 'Hey! I’m Mochi 🐾',
  body: 'Akash’s little companion. Let me show you around!',
  action: 'Show me around',
} as const;

const EMAIL = PORTFOLIO_CONTENT.contact.email;
const EMAIL_HREF = `mailto:${EMAIL}`;
const WHATSAPP = PORTFOLIO_CONTENT.contact.whatsappDisplay;
const WHATSAPP_HREF = PORTFOLIO_CONTENT.contact.whatsappUrl;
const PREFERRED_PROJECTS = ['stockin', 'homi', 'voltroute', 'resto', 'intelilearn', 'bunkkerrs']
  .map((id) => PROJECTS.find((project) => project.id === id))
  .filter((project): project is ProjectItem => Boolean(project));

export const MOCHI_WELCOME = `Hey! I’m Mochi, Akash’s little companion. He’s a full-stack developer and product thinker from Bhopal — ${PROJECT_COUNT} projects, ${CREDENTIAL_COUNT} verified certifications, and a soft spot for calm, useful interfaces. Where should we start?`;

export const MOCHI_WELCOME_ACTIONS: MochiAction[] = [
  { label: 'About Akash', href: '#capabilities' },
  { label: 'Explore Projects', href: '#work' },
  { label: 'View Certifications', href: '#credentials' },
  { label: 'Explore Skills', href: '#skills' },
  { label: 'Contact Akash', href: '#contact' },
];

const TOUR_REPLY: MochiReply = {
  text: 'Here’s the map. Tap anywhere and I’ll take you there.',
  actions: [
    { label: 'Home', href: '#top' },
    { label: 'About Akash', href: '#capabilities' },
    { label: 'Explore Projects', href: '#work' },
    { label: 'View Certifications', href: '#credentials' },
    { label: 'Explore Skills', href: '#skills' },
    { label: 'Contact Akash', href: '#contact' },
  ],
};

const HOME_REPLY: MochiReply = {
  text: 'We’re home! This is where Akash’s story starts. Want to see what he builds or how he works?',
  actions: [
    { label: 'See projects', href: '#work' },
    { label: 'About Akash', href: '#capabilities' },
  ],
};

const WORK_REPLY: MochiReply = {
  text: `Meow! Akash has ${PROJECT_COUNT} builds across SaaS, AI/ML, marketplaces, civic tech and CS foundations. A good place to start: ${PREFERRED_PROJECTS.map((project) => project.title).join(', ')}.`,
  actions: [
    { label: 'See selected work', href: '#work' },
    { label: `Open all ${PROJECT_COUNT} projects`, showAll: true },
  ],
};

const ABOUT_REPLY: MochiReply = {
  text: `That’s my human! ${PORTFOLIO_CONTENT.hero.subline} He studies BTech CS (AI and Data Science) at SISTec, Bhopal, and builds through AuraForge and WT&tudio.`,
  actions: [
    { label: 'See capabilities', href: '#capabilities' },
    { label: 'See the journey', href: '#journey' },
  ],
};

const SKILLS_REPLY: MochiReply = {
  text: `Purr… here’s Akash’s toolkit: ${PORTFOLIO_CONTENT.skillsMatrix
    .map((group) => `${group.group}: ${group.items.slice(0, 4).join(', ')}`)
    .join('. ')}.`,
  actions: [
    { label: 'See skills', href: '#skills' },
    { label: `Open all ${PROJECT_COUNT} projects`, showAll: true },
  ],
};

const AVAILABILITY_REPLY: MochiReply = {
  text: 'Yes — my human is open to a small number of product builds. The best fit is an end-to-end product: problem framing, interface, APIs and the data model. Share the problem, timeline and what success looks like.',
  actions: [
    { label: 'Start a project', href: '#contact' },
    { label: 'Email Akash', href: EMAIL_HREF },
    { label: 'WhatsApp Akash', href: WHATSAPP_HREF },
  ],
};

const CONTACT_REPLY: MochiReply = {
  text: `Want to talk to my human? Email ${EMAIL} or WhatsApp ${WHATSAPP}. Akash replies within 24–48 hours from Bhopal, India (IST). You can also use the brief form and it will open your email app with everything filled in.`,
  actions: [
    { label: 'Open contact form', href: '#contact' },
    { label: 'Email Akash', href: EMAIL_HREF },
    { label: 'WhatsApp Akash', href: WHATSAPP_HREF },
  ],
};

const JOURNEY_REPLY: MochiReply = {
  text: `My human studies BTech CS (AI and Data Science) at SISTec, Bhopal. He was 2nd Runner-Up at the Rising India Hackathon, NIT Nagpur, and an APEX 1.0 participant. Along the way he shipped ${PROJECT_COUNT} projects and turned the work into AuraForge and WT&tudio.`,
  actions: [
    { label: 'See the journey', href: '#journey' },
    { label: 'See certifications', href: '#credentials' },
  ],
};

const CREDENTIALS_REPLY: MochiReply = {
  text: `${CREDENTIAL_COUNT} verified Credly badges across Google Cloud, Google and Cisco — including Generative AI with Gemini, Vertex AI prompt design, BigQuery, Looker and Python essentials.`,
  actions: [
    { label: 'See certifications', href: '#credentials' },
    { label: 'Open Credly', href: PORTFOLIO_CONTENT.credlyProfileUrl },
  ],
};

const NOW_REPLY: MochiReply = {
  text: 'AuraForge is the venture arm for focused SaaS products. WT&tudio is an active creative technology studio. Two ideas are on the bench: AI Micro-Ops for local shops and a builder context memory tool.',
  actions: [{ label: 'See what is next', href: '#now' }],
};

const HELP_REPLY: MochiReply = TOUR_REPLY;

const FALLBACK_REPLY: MochiReply = {
  text: 'Mew? I know Akash’s portfolio best. Ask me about his projects, skills, journey, certifications, availability or how to get in touch — or tap a suggestion below.',
  actions: [
    { label: 'See selected work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
};

const GREETING_REPLY: MochiReply = {
  text: 'Mrrp! I’m Mochi, Akash’s cat and portfolio guide. I can help you find the right project, understand his stack, or get in touch. What would you like to explore?',
  actions: [
    { label: 'See selected work', href: '#work' },
    { label: 'About Akash', href: '#capabilities' },
  ],
};

function projectReply(project: ProjectItem): MochiReply {
  return {
    text: `${project.title} — ${project.overview} Akash’s contribution: ${project.myContribution}`,
    actions: [
      { label: `Open ${project.title}`, projectId: project.id },
      { label: 'All projects', showAll: true },
      ...(project.liveDemoUrl ? [{ label: 'Live demo ↗', href: project.liveDemoUrl }] : []),
    ],
  };
}

export function getMochiReply(rawInput: string): MochiReply {
  const input = rawInput.toLowerCase().trim();
  if (!input) return HELP_REPLY;

  const project = PROJECTS.find((item) => {
    const title = item.title.toLowerCase();
    const id = item.id.replace(/-/g, ' ');
    return input.includes(title) || input.includes(id);
  });
  if (project) return projectReply(project);

  if (/(^(hi|hey|hello|yo|namaste)\b|good (morning|evening))/.test(input)) {
    return GREETING_REPLY;
  }

  if (/(^|\b)(home|top|start over|beginning)(\b|$)/.test(input)) {
    return HOME_REPLY;
  }

  if (/(tour|navigate|guide me|show me around|where can i go|sections|menu|take me)/.test(input)) {
    return TOUR_REPLY;
  }

  if (/(available|availability|hire|freelance|collab|work together|open to|kaam k|kaam kar|project kar)/.test(input)) {
    return AVAILABILITY_REPLY;
  }

  if (/(contact|email|reach|talk|message|connect|mail|number|phone|whatsapp)/.test(input)) {
    return CONTACT_REPLY;
  }

  if (/(credential|certif|license|licence|badge|credly|course|google cloud|cert)/.test(input)) {
    return CREDENTIALS_REPLY;
  }

  if (/(journey|education|college|study|studies|hackathon|nit|award|runner|sistec|background)/.test(input)) {
    return JOURNEY_REPLY;
  }

  if (/(skill|stack|tech|tool|frontend|backend|database|react|python|go\b|ai\b|ml\b)/.test(input)) {
    return SKILLS_REPLY;
  }

  if (/(now|venture|auraforge|wt&tudio|wttudio|building next|current|idea)/.test(input)) {
    return NOW_REPLY;
  }

  if (/(about|who is|who's|akash|intro|bio|kya karta|kaun|background)/.test(input)) {
    return ABOUT_REPLY;
  }

  if (/(project|work|build|portfolio|case study|see first|start|best|favourite|favorite|kaam|banaya|dikhao)/.test(input)) {
    return WORK_REPLY;
  }

  if (/(help|explore|guide|navigate|where|how do i|what can you)/.test(input)) {
    return HELP_REPLY;
  }

  if (/(thanks|thank you|bye|goodbye|ok|okay)/.test(input)) {
    return {
      text: 'Anytime. I’ll be here if you want to explore more — or send Akash a note when you’re ready.',
      actions: [{ label: 'Go to contact', href: '#contact' }],
    };
  }

  return FALLBACK_REPLY;
}
