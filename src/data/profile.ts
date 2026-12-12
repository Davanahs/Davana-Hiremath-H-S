import { ExperienceItem, FreelanceItem, HackathonItem, SkillCategory } from '../types/portfolio';

export const PROFILE = {
  name: 'Davana Hiremath H S',
  shortMark: 'DH',
  headline: 'Architecting Intelligent Backends & Multi-Agent AI Systems',
  subheadline:
    'Computer Science & Engineering Student · Backend, Generative AI & Cloud Infrastructure',
  location: 'Mangalore, Karnataka, India',
  email: 'davanahsdavanahs@gmail.com',
  github: 'https://github.com/Davanahs',
  linkedin: 'https://linkedin.com/in/davana-hiremath-h-s-440677321',
  resumeUrl: '/resume/Davana_Hiremath_HS_Resume.pdf',
  portraitUrl: '/images/davana-portrait.jpg',
  education: {
    institution: 'A J Institute of Engineering & Technology, Mangalore',
    degree: 'B.E. in Computer Science & Engineering',
    duration: '2023 – 2027',
    cgpa: '8.53',
  },
  intro:
    'I design and build backend-heavy AI applications, cascading LLM routers, zero-knowledge clinical pipelines, and automated media workflows—turning complex APIs, databases, and models into resilient products.',
  aboutJourney: {
    whoIAm:
      'I am a final-year Computer Science & Engineering undergraduate at A J Institute of Engineering & Technology, Mangalore (CGPA 8.53), focused on backend engineering, Generative AI orchestration, and cloud-native architectures.',
    approach:
      'Rather than wrapping a single API prompt around a template UI, I focus on the engineering beneath the surface: consent-bounded access control, cryptographic envelope encryption, topological task scheduling, multi-provider LLM fallback chains, and containerized PostgreSQL persistence.',
    whatIEnjoy:
      'I enjoy building systems where AI reasoning meets deterministic software guarantees—whether orchestrating parallel multi-agent DAGs, processing medical records with local OCR and AES-256-GCM encryption, or automating multi-channel video pipelines with FFmpeg and Celery.',
    futureDirection:
      'Looking ahead, I am focused on software engineering, backend AI systems, and cloud infrastructure roles where I can architect reliable distributed services, agentic workflows, and production data pipelines.',
  },
  certifications: [
    {
      title: 'AWS Cloud Computing',
      issuer: 'Elewayte',
      focus: 'EC2, S3, IAM & cloud deployment workflows',
    },
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      focus: 'Cloud architecture, virtualization & distributed systems',
    },
    {
      title: 'Prompt to Prototype',
      issuer: 'Google for Startups',
      focus: 'Rapid Generative AI product engineering',
    },
    {
      title: 'Prompt Engineering',
      issuer: 'Scaler',
      focus: 'Structured prompting & LLM workflow optimization',
    },
    {
      title: 'Advanced Software Engineering',
      issuer: 'JPMorgan Chase & Co. – Forage',
      focus: 'Backend simulation & enterprise Java/Spring workflows',
    },
    {
      title: 'AI Tools Workshop',
      issuer: 'Be10X',
      focus: 'Applied AI productivity & automation tooling',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ktrix-solutions',
    organization: 'Ktrix Solutions Pvt. Ltd.',
    role: 'Technical Intern',
    location: 'Mangalore, Karnataka',
    duration: 'May – Jul 2026',
    type: 'Internship',
    summary:
      'Engineered Python and FastAPI backend services backed by Neon PostgreSQL, multi-provider LLM routing logic, and top-K result ranking.',
    responsibilities: [
      'Built backend API features in Python and FastAPI connected to a Neon PostgreSQL database.',
      'Wrote SQL queries for structured application data retrieval and persistence.',
      'Collaborated with the engineering team to resolve implementation and integration issues.',
    ],
    technologies: ['Python', 'FastAPI', 'Neon PostgreSQL', 'SQL', 'LLM APIs', 'Local Models'],
    contributions: [
      'Worked on multi-AI routing logic directing requests across multiple LLM providers based on task needs.',
      'Integrated local models for classification and general-purpose inference tasks alongside cloud providers.',
      'Implemented a top-K algorithm to sort and return ranked query results.',
    ],
    verifiedOutcome:
      'Delivered FastAPI backend endpoints, multi-model routing logic, and top-K ranking workflows on Neon PostgreSQL.',
  },
  {
    id: 'net2next-technologies',
    organization: 'Net2Next Technologies',
    role: 'Intern',
    location: 'Chikkamagaluru, Karnataka',
    duration: 'Apr – May 2026',
    type: 'Internship',
    summary:
      'Completed an intensive three-week technical internship culminating in a mentored team Buildathon project.',
    responsibilities: [
      'Completed structured hands-on technical project deliverables during a three-week sprint.',
      'Collaborated within a mentored engineering team to design and build a Buildathon solution.',
    ],
    technologies: ['Python', 'Full-Stack Web', 'Team Collaboration', 'Rapid Prototyping'],
    contributions: [
      'Contributed directly to team Buildathon architecture, implementation, and final demonstration.',
    ],
    verifiedOutcome: 'Successfully delivered the mentored team Buildathon project within the 3-week internship.',
  },
  {
    id: 'elewayte-cloud',
    organization: 'Elewayte',
    role: 'Cloud Computing Intern (Training)',
    location: 'Remote',
    duration: 'Jul – Aug 2025',
    type: 'Training',
    summary:
      'Completed structured AWS cloud computing training focused on core compute, storage, access control, and deployment workflows.',
    responsibilities: [
      'Practiced provisioning and configuring AWS EC2 compute instances and S3 object storage.',
      'Configured AWS IAM roles, policies, and permission boundaries for cloud workloads.',
    ],
    technologies: ['AWS EC2', 'AWS S3', 'AWS IAM', 'Cloud Deployment'],
    contributions: [
      'Built foundational cloud deployment workflows applied later in containerized and cloud-hosted projects.',
    ],
    verifiedOutcome: 'Earned AWS Cloud Computing certification from Elewayte upon completing training.',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'anvil-2026',
    eventName: 'Anvil 2026 — Problem 03 (Omium Sponsored Track)',
    organization: 'Anvil Hackathon · Omium Track',
    location: 'Hackathon Track Submission',
    date: '2026',
    statusLabel: 'Omium Sponsored Track Build',
    projectDeveloped: 'Multi-Agent Workflow OS',
    linkedProjectId: 'multi-agent-os',
    teamContribution:
      'Architected the DAG planner, Kahn topological wave executor, cascading 6-provider LLM router, SSE streaming backend, and Omium causal tracing integration.',
    problemStatement:
      'Single-threaded LLM agents execute slowly, fail silently on provider 429/403 rate limits, and hide internal reasoning steps behind opaque loading spinners.',
    solutionOverview:
      'Compiled natural language goals into dependency-aware Directed Acyclic Graphs (DAGs), executed independent tasks concurrently in topological waves via asyncio.gather, and streamed every state transition over SSE with full Omium causal tracing.',
    technologies: ['FastAPI', 'Next.js', 'ReactFlow', 'PostgreSQL (Neon)', 'SSE', 'Omium SDK', 'Groq', 'Gemini'],
    githubUrl: 'https://github.com/Davanahs/Multi-agent',
  },
  {
    id: 'net2next-buildathon',
    eventName: 'Net2Next Mentored Buildathon',
    organization: 'Net2Next Technologies',
    location: 'Chikkamagaluru, Karnataka',
    date: 'Apr – May 2026',
    statusLabel: 'Mentored Team Buildathon',
    projectDeveloped: 'Buildathon Team Solution',
    teamContribution:
      'Built and demonstrated a working team prototype under industry mentorship during the three-week Chikkamagaluru internship.',
    problemStatement:
      'Translating an end-to-end technical prompt into a functional prototype under tight sprint constraints with mentored engineering review.',
    solutionOverview:
      'Collaborated across design, implementation, and integration to deliver a working Buildathon demonstration.',
    technologies: ['Python', 'REST APIs', 'Collaborative Engineering'],
  },
  {
    id: 'civiclens-hack',
    eventName: 'CivicLens Hackathon Build',
    organization: 'Hackathon Project',
    location: 'Mangalore, India',
    date: 'Jan 2026',
    statusLabel: 'Civic Tech Prototype',
    projectDeveloped: 'CivicLens — AI Civic Engagement Platform',
    linkedProjectId: 'civiclens',
    teamContribution:
      'Developed the React 19 policy simplification and multimodal issue verification flows using Google Gemini APIs and Maps grounding.',
    problemStatement:
      'Citizens struggle to parse dense policy documents and hesitate to report civic issues without identity protection, while administrators lack priority triage.',
    solutionOverview:
      'Two-way civic platform delivering Simple/ELI15/Pros-Cons policy breakdowns, alias-protected issue reporting with multimodal photo verification, and an AI priority dashboard.',
    technologies: ['React 19', 'TypeScript', 'Recharts', 'Gemini 3 Flash', 'Gemini 2.5 Flash Maps'],
    githubUrl: 'https://github.com/Davanahs/CivicLens',
  },
  {
    id: 'traveloop-odoo',
    eventName: 'Odoo Hackathon Project — Traveloop',
    organization: 'Team Build (`Chinmaygouda/odoo`)',
    location: 'Team Repository',
    date: '2026',
    statusLabel: 'AI Travel Concierge Prototype',
    projectDeveloped: 'Traveloop — AI Travel Planner & Journey Journal',
    linkedProjectId: 'traveloop',
    teamContribution:
      'Collaborated on AI itinerary generation, destination/budget workflows, and full-stack Next.js + FastAPI integration.',
    problemStatement:
      'Travelers spend hours juggling scattered blogs, maps, spreadsheets, and checklists to plan multi-stop trips within a budget.',
    solutionOverview:
      'Inference-driven travel concierge powered by Gemini 2.5 Flash generating day-wise schedules, budget allocations, smart packing lists, and shareable digital travel journals.',
    technologies: ['FastAPI', 'Next.js 14', 'TypeScript', 'Gemini 2.5 Flash', 'SQLAlchemy', 'Leaflet.js'],
    githubUrl: 'https://github.com/Chinmaygouda/odoo',
  },
  {
    id: 'openenv-eval',
    eventName: 'OpenEnv Agentic RL Evaluation Build',
    organization: 'OpenEnv Benchmark',
    location: 'Open Source / HuggingFace Docker SDK',
    date: 'Apr 2026',
    statusLabel: 'Agentic Benchmark Environment',
    projectDeveloped: 'OpenEnv — Spreadsheet Data Cleanup',
    linkedProjectId: 'openenv-cleanup',
    teamContribution:
      'Built the OpenEnv-compatible reset/step/state environment, Pandas quality grader, human-in-the-loop approval gates, and WebSocket observability UI.',
    problemStatement:
      'Evaluating autonomous agents on messy real-world spreadsheet cleaning requires deterministic state transitions, safety approval gates, and live step observability.',
    solutionOverview:
      'Three-tier RL evaluation environment exposing FastAPI HTTP/WebSocket endpoints, heuristic and LLM agent modes, and a live React inspection dashboard.',
    technologies: ['Python', 'FastAPI', 'OpenEnv Core', 'Pandas', 'WebSockets', 'React', 'Docker'],
    githubUrl: 'https://github.com/Davanahs/openenv-spreadsheet-cleanup',
    screenshotUrl: '/images/projects/openenv-logs.png',
  },
];

export const FREELANCE_PROJECTS: FreelanceItem[] = [
  {
    id: 'sunshine-infratech',
    clientName: 'Sunshine Infratech',
    projectTitle: 'Sunshine Infratech — Official Construction & Contracting Platform',
    category: 'Client Web Engineering & Brand Showcase',
    summary:
      'Designed and built a modern, responsive corporate website for Sunshine Infratech covering residential, commercial, and infrastructure construction services and completed project galleries.',
    clientRequirements: [
      'Present 12+ construction and engineering service verticals (RCC works, masonry, earthwork, interiors, electrical, plumbing) clearly for prospective clients.',
      'Showcase verified residential and commercial project photography (Plama Grande, Green Gate, Abhish Pearl, Silver Tower, Gokul) in an interactive portfolio.',
      'Communicate company credibility (20+ years experience, 80+ skilled workers, 100+ completed projects) with smooth scroll animations and accessible contact channels.',
    ],
    responsibilities: [
      'Architected the multi-page React + TypeScript application (`Home`, `About`, `Services`, `Projects`, `Contact`) with HashRouter navigation and scroll restoration.',
      'Implemented animated KPI cards, responsive image galleries, and typed service/project data catalogs in `constants.tsx`.',
      'Built a clean, fast-loading Vite bundle tailored for client presentation and business lead inquiries.',
    ],
    technicalDecisions: [
      'Used typed data structures (`types.ts` + `constants.tsx`) so the client team can easily add new completed construction projects and photos.',
      'Applied Framer Motion viewport-triggered reveals (`viewport={{ once: true }}`) for subtle, professional architectural polish without hurting mobile load speed.',
    ],
    outcome:
      'Delivered a complete, production-structured corporate website codebase for Sunshine Infratech.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'],
    githubUrl: 'https://github.com/snehavalthaje/contractor-business-website',
    liveUrlStatus: 'Live deployment link to be linked upon final client confirmation',
    screenshotUrl: '/images/projects/sunshine-infratech.jpg',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core systems, backend & web foundations',
    accent: 'rose',
    items: [
      { name: 'Python', context: 'FastAPI services, AI pipelines, OCR & CV' },
      { name: 'TypeScript', context: 'Full-stack React, Next.js & Express APIs' },
      { name: 'JavaScript (ES6+)', context: 'Canvas engines, DOM & serverless routes' },
      { name: 'SQL', context: 'PostgreSQL queries, schemas & relational design' },
      { name: 'C', context: 'Core algorithms & systems fundamentals' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & API Architecture',
    subtitle: 'Production services, security & async orchestration',
    accent: 'lavender',
    items: [
      { name: 'FastAPI', context: 'Async REST, SSE streams, WebSockets, OpenAPI' },
      { name: 'Express.js (Node)', context: 'API gateways, RBAC middleware & rate limiting' },
      { name: 'JWT & RBAC', context: 'Role-scoped & time-bound consent access control' },
      { name: 'AES-256-GCM Encryption', context: 'Per-record DEK envelope encryption' },
      { name: 'Celery & Redis', context: 'Distributed worker queues & cadence locking' },
      { name: 'Swagger / OpenAPI', context: 'Interactive API documentation & contracts' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI & Multi-Agent Systems',
    subtitle: 'LLM orchestration, routing & prompt engineering',
    accent: 'rose',
    items: [
      { name: 'Multi-Provider LLM Routing', context: 'Groq, Gemini, OpenRouter, Mistral, NVIDIA, OpenAI' },
      { name: 'DAG Task Orchestration', context: 'Topological wave execution & cascading fallback' },
      { name: 'Prompt Engineering', context: 'Strict JSON schemas & clinical/itinerary parsing' },
      { name: 'Voice & Speech AI', context: 'Groq Whisper STT, Web Speech API & TwiML' },
      { name: 'Omium AI Tracing', context: 'Distributed causal spans for agent workflows' },
    ],
  },
  {
    id: 'ml-cv',
    title: 'ML, Computer Vision & Media',
    subtitle: 'Document OCR, object detection & video rendering',
    accent: 'lavender',
    items: [
      { name: 'PaddleOCR', context: 'Local medical scan & prescription digitization' },
      { name: 'YOLOv12 & ResNet50', context: '5-variant pothole detection benchmarking' },
      { name: 'Roboflow & Kaggle', context: 'Dataset preparation & model evaluation' },
      { name: 'FFmpeg & ASS Subtitles', context: '-14 LUFS audio norm & multi-aspect rendering' },
      { name: 'MediaPipe & OpenCV', context: 'Speaker face tracking & dynamic reframing' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Cross-Platform',
    subtitle: 'Interactive interfaces & motion engineering',
    accent: 'charcoal',
    items: [
      { name: 'React 18 / 19 & Next.js', context: 'App Router, SPAs, real-time dashboards' },
      { name: 'Tailwind CSS', context: 'Custom design systems & responsive layouts' },
      { name: 'Framer Motion & Anime.js', context: 'Choreographed UI & SVG animations' },
      { name: 'ReactFlow & Recharts', context: 'Live DAG canvases & analytics visualizations' },
      { name: 'Angular / Ionic / Android', context: 'Capacitor mobile integration & Kotlin basics' },
    ],
  },
  {
    id: 'cloud-db',
    title: 'Databases, Cloud & DevOps',
    subtitle: 'Persistence, containers & cloud infrastructure',
    accent: 'rose',
    items: [
      { name: 'PostgreSQL (Neon & Docker)', context: 'ACID storage, asyncpg, Prisma, SQLAlchemy' },
      { name: 'MySQL & Firebase', context: 'Relational & realtime application databases' },
      { name: 'AWS (EC2, S3, IAM)', context: 'Compute, object storage & access policies' },
      { name: 'Docker & Compose', context: 'Multi-container backend & DB orchestration' },
      { name: 'Jenkins (CI/CD Lab) & Git', context: 'Version control, Netlify & Vercel deploys' },
    ],
  },
];
