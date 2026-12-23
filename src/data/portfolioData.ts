import {
  CoreExpertiseCard,
  ExperienceRecord,
  ProjectItem,
  ServiceOffering,
  TechCategory,
} from '../types';

export const PROFILE = {
  fullName: 'Piyush Kumar Lokhande',
  shortName: 'Piyush.',
  headline: 'Backend Developer & AI Builder',
  location: 'Pune, Maharashtra',
  availability: 'Available for immediate full-time roles & freelance builds',
  email: 'piyushlokhande160@gmail.com',
  phone: '7000612383',
  phoneDisplay: '+91 70006 12383',
  whatsappBase: 'https://wa.me/917000612383',
  linkedin: 'https://www.linkedin.com/in/piyush-lokhande-9118a0252',
  github: 'https://github.com/Piyushlokhande12',
  resumePath: '/assets/aistudio/Piyush_llc_c42ad407.pdf',
  resumeFileName: 'Piyush_Kumar_Lokhande_Resume.pdf',
  skyHeroPhoto: '/assets/aistudio/my.png',
  cutoutPortrait: '/assets/aistudio/Gemini_Generated_Image_eee6168df55723bb_0751050e.png',
  summary:
    'Backend Developer with 8 months of internship experience building REST APIs with and Node.js. Built a blockchain governance backend (MST DAO) and a JWT/RBAC-secured travel booking platform. MCA graduate (2026) with strong fundamentals in DSA, system design, and API performance.',
};

export function buildWhatsAppUrl(message: string): string {
  return `${PROFILE.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const SERVICES: ServiceOffering[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    tagline: 'Fast, responsive full-stack websites and dashboards tailored to your product.',
    description:
      'From clean landing pages and portfolios to full-stack React + Node.js web apps with authentication, payments, and database persistence.',
    deliverables: [
      'Responsive React.js & TypeScript interfaces',
      'Clean REST API integration & state flows',
      'SEO metadata, fast page loads & mobile polish',
      'Deployment setup and code handover',
    ],
    idealFor: 'Startups, founders, agencies, and local businesses',
    accent: 'cobalt',
    whatsappMessage:
      'Hi Piyush, I want to inquire about your Web Development service.',
  },
  {
    id: 'rag-chatbot',
    title: 'RAG AI Chatbots',
    shortTitle: 'RAG AI Chatbots',
    tagline: 'Custom AI assistants grounded directly on your PDFs, docs, and business data.',
    description:
      'Build intelligent Retrieval-Augmented Generation chatbots that answer customer questions accurately from your knowledge base, websites, or product documentation—reducing manual support load.',
    deliverables: [
      'Document ingestion, chunking & vector search',
      'Accurate grounded answers with source citations',
      'Embeddable web chat widget & WhatsApp hooks',
      'Guardrails, prompt tuning & latency optimization',
    ],
    idealFor: 'SaaS products, support teams, edtech & ecommerce stores',
    accent: 'sky',
    whatsappMessage:
      'Hi Piyush, I want to inquire about building a custom RAG AI Chatbot.',
  },
  {
    id: 'backend-api',
    title: 'Backend & REST APIs',
    shortTitle: 'Backend & APIs',
    tagline: 'Modular, secure Node.js, NestJS & database architectures built to scale.',
    description:
      'Production-ready APIs featuring JWT/RBAC authentication, schema design, query indexing, payment gateway verification, and clean global error handling.',
    deliverables: [
      'NestJS / Express.js modular REST architectures',
      'PostgreSQL, MongoDB & MySQL schema modeling',
      'JWT authentication, RBAC & request validation',
      'Payment webhooks, Docker setup & API docs',
    ],
    idealFor: 'Product teams needing reliable API foundations',
    accent: 'emerald',
    whatsappMessage:
      'Hi Piyush, I want to discuss a Backend / REST API development project.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mst-dao',
    title: 'MST DAO — Decentralized Governance Platform',
    role: 'Backend Developer',
    category: 'Backend & Web3',
    period: '2025 — 2026',
    shortDescription:
      'Governance backend powering proposal submissions, token-based voting workflows, and Ethereum smart contract integration.',
    productView: {
      summary:
        'Enabled community members to submit governance proposals, cast verified token-weighted votes, and inspect proposal status transparently.',
      outcomes: [
        'Streamlined proposal submission and lifecycle tracking workflows',
        'Verified on-chain vote recording linked to Ethereum smart contracts',
        'Reliable API performance protecting sensitive transaction records',
      ],
    },
    systemView: {
      architecture: 'Node.js · NestJS · Solidity · Web3.js · MongoDB / PostgreSQL',
      highlights: [
        'Modular NestJS controllers, services, and workflow guards',
        'Web3.js bridge reading and recording votes against Solidity contracts',
        'Structured validation and secure handling of blockchain transaction payloads',
      ],
    },
    tech: ['Node.js', 'NestJS', 'Solidity', 'Web3.js', 'Ethereum', 'PostgreSQL'],
    githubUrl: 'https://github.com/Piyushlokhande12',
    accent: 'navy',
  },
  {
    id: 'trago',
    title: 'Trago — Travel Guide Booking Platform',
    role: 'Backend Developer',
    category: 'REST APIs & Auth',
    period: '2025',
    shortDescription:
      'Full MVC backend securing trip listings, bookings, and itinerary workflows with JWT authentication and role-based access control.',
    productView: {
      summary:
        'Delivered a reliable booking experience where travelers browse curated trips, reserve guides securely, and manage multi-day itineraries without friction.',
      outcomes: [
        'Clear role separation between travelers, travel guides, and admins',
        'Fast trip search and filtering across high-traffic endpoints',
        'Predictable itinerary creation and reservation status updates',
      ],
    },
    systemView: {
      architecture: 'Node.js · Express.js · MongoDB · JWT & RBAC (MVC)',
      highlights: [
        'Custom JWT verification and role-based access control middleware',
        'Clean MVC separation across routes, controllers, and Mongoose models',
        'Targeted MongoDB indexing to cut response latency on listing queries',
      ],
    },
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC', 'REST APIs'],
    githubUrl: 'https://github.com/Piyushlokhande12',
    accent: 'cobalt',
  },
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform with Payment Integration',
    role: 'Backend Developer',
    category: 'Full-Stack APIs',
    period: '2024 — 2025',
    shortDescription:
      'Normalized commerce backend with inventory management, payment gateway verification, and automatic order-status transitions.',
    productView: {
      summary:
        'Ensured shoppers and store operators stay aligned on stock availability, checkout verification, and live order fulfillment updates.',
      outcomes: [
        'Consistent inventory tracking across products, carts, and orders',
        'Verified payment checkout flow preventing duplicate or stale orders',
        'Clear error feedback when inputs or gateway callbacks fail',
      ],
    },
    systemView: {
      architecture: 'Node.js · Express.js · MongoDB · Payment Gateway API',
      highlights: [
        'Normalized relational-style schemas for products, orders, inventory, and users',
        'Server-side payment signature verification and automatic status updates',
        'Thorough schema validation and centralized error-handling middleware',
      ],
    },
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Payment API', 'Validation'],
    githubUrl: 'https://github.com/Piyushlokhande12',
    accent: 'teal',
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: [
      { name: 'TypeScript', iconKey: 'typescript', roleNote: 'Primary typed stack' },
      { name: 'JavaScript', iconKey: 'javascript', roleNote: 'ES2022 & async runtime' },
      { name: 'Python', iconKey: 'python', roleNote: 'RAG AI & automation' },
      { name: 'Java', iconKey: 'java', roleNote: 'OOP & DSA' },
      { name: 'C++', iconKey: 'cpp', roleNote: 'Competitive programming' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    items: [
      { name: 'Node.js', iconKey: 'nodejs', roleNote: 'Server runtime' },
      { name: 'NestJS', iconKey: 'nestjs', roleNote: 'Modular architecture' },
      { name: 'Express.js', iconKey: 'express', roleNote: 'MVC REST services' },
      { name: 'REST APIs', iconKey: 'rest', roleNote: 'Validation & middleware' },
      { name: 'JWT / RBAC', iconKey: 'jwt', roleNote: 'Auth & access control' },
      { name: 'Django', iconKey: 'django', roleNote: 'Python web backend' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'MongoDB', iconKey: 'mongodb', roleNote: 'Indexing & schemas' },
      { name: 'PostgreSQL', iconKey: 'postgresql', roleNote: 'Relational modeling' },
      { name: 'MySQL', iconKey: 'mysql', roleNote: 'SQL queries & joins' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'React.js', iconKey: 'react', roleNote: 'Interactive SPAs' },
      { name: 'HTML', iconKey: 'html', roleNote: 'Semantic markup' },
      { name: 'CSS', iconKey: 'css', roleNote: 'Responsive layouts' },
      { name: 'Bootstrap', iconKey: 'bootstrap', roleNote: 'Rapid UI grids' },
    ],
  },
  {
    id: 'devops',
    title: 'Tools & DevOps',
    items: [
      { name: 'Git / GitHub', iconKey: 'git', roleNote: 'Branching & PRs' },
      { name: 'Docker', iconKey: 'docker', roleNote: 'Container workflows' },
      { name: 'Linux', iconKey: 'linux', roleNote: 'Shell & server ops' },
      { name: 'Postman', iconKey: 'postman', roleNote: 'API testing & docs' },
    ],
  },
  {
    id: 'blockchain-cs',
    title: 'Web3 & Core CS',
    items: [
      { name: 'Solidity', iconKey: 'solidity', roleNote: 'Smart contracts' },
      { name: 'Web3.js', iconKey: 'web3', roleNote: 'Chain integration' },
      { name: 'Ethereum', iconKey: 'ethereum', roleNote: 'DAO governance' },
      { name: 'DSA & Algorithms', iconKey: 'dsa', roleNote: '100+ problems solved' },
      { name: 'System Design', iconKey: 'system', roleNote: 'OS, OOP, DBMS, CN' },
    ],
  },
];

export const EXPERIENCE: ExperienceRecord[] = [
  {
    period: 'May 2026 — Sep 2026',
    role: 'Backend Developer Intern',
    company: 'Codes For Tomorrow',
    location: 'Remote',
    bullets: [
      'Built and maintained REST APIs in NestJS using a modular, scalable architecture (controllers, services, modules).',
      'Implemented JWT authentication, request validation, and global error-handling middleware to improve API reliability.',
      'Designed database schemas and integrated backend services with frontend applications alongside cross-functional teams.',
      'Participated in code reviews and Git-based collaborative workflows (branching, pull requests).',
    ],
    tech: ['Node.js', 'NestJS', 'TypeScript', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Git'],
  },
];

export const EDUCATION = {
  degree: 'MCA',
  institution: 'IIPS, Devi Ahilya Vishwavidyala (DAVV), Indore',
  period: '2021 — 2026',
  score: 'CGPA: 7.89 / 10',
};

export const CERTIFICATIONS = [
  'Google IT Automation with Python — Coursera',
  'Python Automation Certification — Coursera',
  'Solved 100+ DSA problems on LeetCode and Coding Ninjas',
  'Participated in Smart India Hackathon and Hack Indore',
];

export const CORE_EXPERTISE: CoreExpertiseCard[] = [
  {
    id: 'nodejs',
    title: 'Node.js & Express',
    badge: 'Backend APIs',
    iconKey: 'nodejs',
    description:
      'Production-ready REST APIs built with clean MVC architecture, JWT authentication, RBAC guards, and centralized error handling.',
    ctaLabel: 'Explore Node.js APIs',
    serviceMatch: 'Backend & REST APIs',
    accentHex: '#16A34A',
  },
  {
    id: 'nestjs',
    title: 'NestJS & TypeScript',
    badge: 'Core Expertise',
    iconKey: 'nestjs',
    description:
      'Strongly typed, modular backend services using controllers, providers, and validation pipes honed during internship delivery.',
    ctaLabel: 'Explore NestJS Systems',
    serviceMatch: 'Backend & REST APIs',
    accentHex: '#E0234E',
  },
  {
    id: 'python-rag',
    title: 'Python & RAG AI',
    badge: 'AI Chatbots',
    iconKey: 'python',
    description:
      'Custom Retrieval-Augmented Generation chatbots that answer questions accurately from your PDFs, docs, and business knowledge base.',
    ctaLabel: 'Explore RAG Chatbots',
    serviceMatch: 'RAG AI Chatbots',
    accentHex: '#2563EB',
  },
  {
    id: 'react',
    title: 'React.js Development',
    badge: 'Web Dev',
    iconKey: 'react',
    description:
      'Fast, mobile-responsive single-page apps and clean dashboards wired seamlessly to live REST backends and smooth animations.',
    ctaLabel: 'Explore React Apps',
    serviceMatch: 'Web Development',
    accentHex: '#0284C7',
  },
  {
    id: 'databases',
    title: 'MongoDB & PostgreSQL',
    badge: 'Data Modeling',
    iconKey: 'mongodb',
    description:
      'Normalized SQL schemas, smart MongoDB indexing for faster listing queries, atomic stock updates, and payment verification flows.',
    ctaLabel: 'Explore Database Design',
    serviceMatch: 'Backend & REST APIs',
    accentHex: '#059669',
  },
  {
    id: 'solidity',
    title: 'Solidity & Web3.js',
    badge: 'Blockchain',
    iconKey: 'solidity',
    description:
      'Ethereum smart contract integration and secure on-chain governance workflows built for DAO proposal and voting backends.',
    ctaLabel: 'Explore Web3 Builds',
    serviceMatch: 'Backend & REST APIs',
    accentHex: '#6366F1',
  },
];
