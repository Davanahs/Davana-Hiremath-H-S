import { ExperienceItem, FreelanceItem, HackathonItem, SkillCategory } from '../types/portfolio';

export const PROFILE = {
  name: 'Davana Hiremath H S',
  shortMark: 'DH',
  title: 'Software Developer | Backend Development & Generative AI',
  headline: 'Building Backend Systems & Generative AI Applications',
  subheadline: 'Software Developer | Backend Development & Generative AI',
  location: 'Mangalore, Karnataka, India',
  phone: '+91 9535584969',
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
    "I'm a Computer Science and Engineering student who enjoys building software applications, exploring Generative AI and working on practical ideas. Through projects, hackathons and team collaborations, I've gained hands-on exposure to backend development, AI integration and web technologies. I enjoy learning new things, researching unfamiliar topics and turning ideas into working projects.",
  languages: ['Kannada', 'English', 'Hindi'],
  personalInterests: [
    {
      title: 'Communication & People',
      description:
        'I enjoy communicating with people, exchanging ideas, collaborating and building connections.',
      tag: 'People & Collaboration',
    },
    {
      title: 'Research & Exploration',
      description:
        'I enjoy doing deep research, exploring unfamiliar topics and understanding how things work.',
      tag: 'Curiosity',
    },
    {
      title: 'Travelling',
      description:
        'I enjoy travelling, discovering new places, cultures and experiences.',
      tag: 'Exploration',
    },
    {
      title: 'Content Creation',
      description:
        "I'm interested in exploring content creation, digital storytelling and creative media.",
      tag: 'Future Interest',
    },
    {
      title: 'Public Relations',
      description:
        "I'm interested in learning about public relations, communication and community engagement. These are future interests, not professional experience.",
      tag: 'Future Interest',
    },
  ],
  aboutJourney: {
    whoIAm:
      "I'm a Computer Science and Engineering student at A J Institute of Engineering & Technology, Mangalore (CGPA 8.53), interested in software development, backend development, and Generative AI.",
    approach:
      'Through coursework, hackathons, technical workshops, and team projects, I have gained practical exposure to building REST APIs with FastAPI, working with PostgreSQL databases, integrating LLM APIs, and collaborating with teammates to turn ideas into working software.',
    whatIEnjoy:
      'I enjoy learning unfamiliar technologies, researching topics in depth, solving practical implementation challenges, and connecting with people to share ideas and build together.',
    futureDirection:
      'As an aspiring Software Developer, I am looking for opportunities to grow in backend engineering, Generative AI applications, and cloud workflows while continuing to learn from real-world engineering teams.',
  },
  certifications: [
    {
      title: 'AWS Cloud Computing',
      issuer: 'Elewayte',
      focus: 'EC2, S3, IAM & basic cloud deployment workflows',
    },
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      focus: 'Cloud architecture & distributed computing fundamentals',
    },
    {
      title: 'Prompt to Prototype',
      issuer: 'Google for Startups',
      focus: 'Rapid Generative AI prototyping & application workflows',
    },
    {
      title: 'Prompt Engineering',
      issuer: 'Scaler',
      focus: 'Structured prompting & LLM workflow design',
    },
    {
      title: 'Advanced Software Engineering',
      issuer: 'JPMorgan Chase & Co. – Forage',
      focus: 'Virtual software engineering simulation & backend tasks',
    },
    {
      title: 'AI Tools Workshop',
      issuer: 'Be10X',
      focus: 'Applied AI productivity & workflow tooling',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ktrix-solutions',
    organization: 'Ktrix Solutions Pvt. Ltd.',
    role: 'Technical Intern',
    location: 'Mangalore, Karnataka',
    duration: 'May – July 2026',
    type: 'Internship',
    summary:
      'Worked on Python and FastAPI backend features on a Neon PostgreSQL database, multi-AI routing logic, and ranked result sorting.',
    responsibilities: [
      'Built backend features in Python and FastAPI connected to a Neon PostgreSQL database.',
      'Wrote SQL queries for structured application data access.',
      'Contributed to project deliverables and resolved implementation issues in a collaborative team environment.',
    ],
    technologies: ['Python', 'FastAPI', 'Neon PostgreSQL', 'SQL', 'LLM APIs', 'Local Models'],
    contributions: [
      'Worked on multi-AI routing logic directing requests across LLM providers.',
      'Used local models for classification and general tasks.',
      'Implemented a top-K algorithm to sort and return ranked results.',
    ],
    verifiedOutcome:
      'Delivered FastAPI backend endpoints, SQL queries, multi-AI routing logic, and top-K ranking features.',
  },
  {
    id: 'net2next-technologies',
    organization: 'Net2Next Technologies',
    role: 'Intern',
    location: 'Chikkamagaluru, Karnataka',
    duration: 'April – May 2026',
    type: 'Internship',
    summary:
      'Completed a three-week technical internship involving individual application development and a mentored team Buildathon.',
    responsibilities: [
      'Independently developed an Expense Tracker application to record and monitor personal expenses.',
      'Participated in a group-based technical internship with practical project activities.',
      'Collaborated with a mentored team to build and demonstrate a separate Buildathon project.',
    ],
    technologies: ['Group Technical Internship', 'Mentored Team Buildathon'],
    separateProjectStack: {
      title: 'Individual Expense Tracker Stack (Verified from Repository)',
      technologies: [
        'Angular 20',
        'Ionic 8',
        'TypeScript',
        'Capacitor 8',
        'Ionic Storage',
        'Chart.js',
        'Anime.js',
        'Android (Capacitor UPI Plugin)',
      ],
    },
    contributions: [
      'Designed and developed an individual Expense Tracker application.',
      'Implemented expense management and tracking functionality.',
      'Participated in a team-based Buildathon project.',
    ],
    verifiedOutcome:
      'Completed the three-week internship with an individual Expense Tracker application and a separate mentored team Buildathon demonstration.',
  },
  {
    id: 'elewayte-cloud',
    organization: 'Elewayte',
    role: 'Cloud Computing Training',
    location: 'Online Training Program',
    duration: 'July – August 2025',
    type: 'Training Program',
    summary:
      'Completed structured AWS cloud computing training covering core compute, storage, access management, and basic deployment workflows.',
    responsibilities: [
      'Practiced working with AWS EC2 compute instances and S3 object storage.',
      'Learned AWS IAM access management and basic cloud deployment workflows.',
    ],
    technologies: ['AWS EC2', 'AWS S3', 'AWS IAM', 'Cloud Deployment'],
    contributions: [
      'Completed structured hands-on AWS training modules and certification.',
    ],
    verifiedOutcome: 'Earned the AWS Cloud Computing certificate from Elewayte.',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'anvil-2026',
    eventName: 'Anvil 2026 — Problem 03 (Omium Sponsored Track)',
    organization: 'Anvil Hackathon · Omium Track',
    location: 'Hackathon Track Entry',
    date: '2026',
    classification: 'Official Hackathon Participation',
    statusLabel: 'Official Hackathon Participation',
    projectDeveloped: 'Multi-Agent Workflow OS',
    linkedProjectId: 'multi-agent-os',
    teamContribution:
      'Worked on the FastAPI backend, DAG-based task scheduling and parallel execution engine, multi-provider LLM routing fallback, SSE event streaming, and Omium tracing integration.',
    problemStatement:
      'Single-threaded AI agents stall sequentially, fail on provider rate limits (429/403), and give users little visibility into intermediate steps.',
    solutionOverview:
      'Built a Multi-Agent Workflow OS that decomposes prompts into dependency-aware task graphs, runs independent tasks in parallel waves, cascades across LLM providers on failures, and streams updates to a ReactFlow dashboard.',
    technologies: ['FastAPI', 'Next.js', 'ReactFlow', 'PostgreSQL (Neon)', 'SSE', 'Omium SDK', 'Groq', 'Gemini'],
    githubUrl: 'https://github.com/Davanahs/Multi-agent',
  },
  {
    id: 'net2next-buildathon',
    eventName: 'Net2Next Mentored Buildathon',
    organization: 'Net2Next Technologies',
    location: 'Chikkamagaluru, Karnataka',
    date: 'April – May 2026',
    classification: 'Mentored Buildathon',
    statusLabel: 'Mentored Buildathon',
    projectDeveloped: 'Mentored Team Buildathon Project',
    teamContribution:
      'Collaborated within a mentored team during the three-week Chikkamagaluru internship to build and present a Buildathon project (separate from the individual Expense Tracker application).',
    problemStatement:
      'Turning a team idea into a working prototype within the mentorship sprint window.',
    solutionOverview:
      'Worked collaboratively with teammates and mentors to deliver a working Buildathon prototype.',
    technologies: ['Team Collaboration', 'Rapid Prototyping'],
  },
  {
    id: 'traveloop-odoo',
    eventName: 'Odoo Hackathon Project — Traveloop',
    organization: 'Odoo Hackathon Origin (Chinmaygouda/odoo)',
    location: 'Hackathon Origin',
    date: '2026',
    classification: 'Hackathon-Related Project',
    statusLabel: 'Hackathon-Related Project',
    projectDeveloped: 'Traveloop — AI Travel Planner',
    linkedProjectId: 'traveloop',
    teamContribution:
      'Independently worked on Traveloop’s AI travel itinerary generation (destination, dates, duration, preferences), FastAPI endpoints, and frontend experience, and plan to continue improving it.',
    problemStatement:
      'Travelers often switch between scattered tabs, spreadsheets, maps, and checklists to organize a single trip.',
    solutionOverview:
      'Built an AI travel planner powered by Gemini 2.5 Flash that generates day-wise itineraries, budget breakdowns, packing lists, and shareable travel journals.',
    technologies: ['FastAPI', 'Next.js', 'TypeScript', 'Gemini 2.5 Flash', 'SQLAlchemy', 'Leaflet.js'],
    githubUrl: 'https://github.com/Chinmaygouda/odoo',
  },
  {
    id: 'civiclens-hack',
    eventName: 'CivicLens — Civic Engagement Prototype',
    organization: 'Hackathon-Oriented Prototype',
    location: 'Repository Project',
    date: '2026',
    classification: 'Hackathon-Related Prototype',
    statusLabel: 'Hackathon-Related Prototype',
    projectDeveloped: 'CivicLens',
    linkedProjectId: 'civiclens',
    teamContribution:
      'Built React 19 UI components and Gemini API integrations for plain-language policy summaries and anonymous issue reporting.',
    problemStatement:
      'Policy documents are often difficult for citizens to read, and people may avoid reporting public issues without identity privacy.',
    solutionOverview:
      'Prototype platform providing Simple/ELI15/Pros-Cons policy explanations, alias-based issue reporting with Gemini verification, and location lookup.',
    technologies: ['React 19', 'TypeScript', 'Recharts', 'Gemini API'],
    githubUrl: 'https://github.com/Davanahs/CivicLens',
  },
  {
    id: 'openenv-eval',
    eventName: 'OpenEnv — Spreadsheet Data Cleanup',
    organization: 'Experimental Agentic Prototype',
    location: 'Repository Project',
    date: '2026',
    classification: 'Independent Prototype',
    statusLabel: 'Independent Prototype',
    projectDeveloped: 'OpenEnv Spreadsheet Cleanup',
    linkedProjectId: 'openenv-cleanup',
    teamContribution:
      'Built an OpenEnv-compatible Python/Pandas spreadsheet cleanup environment with FastAPI WebSocket logs and a React inspection dashboard.',
    problemStatement:
      'Testing how heuristic or LLM agents clean missing values, duplicates, and inconsistent spreadsheet formatting safely.',
    solutionOverview:
      'Interactive evaluation prototype with reset/step/state endpoints, approval gates, Pandas quality scoring, and a live log dashboard.',
    technologies: ['Python', 'FastAPI', 'OpenEnv Core', 'Pandas', 'WebSockets', 'React', 'Docker'],
    githubUrl: 'https://github.com/Davanahs/openenv-spreadsheet-cleanup',
    screenshotUrl: '/images/projects/openenv-logs.png',
  },
];

export const FREELANCE_PROJECTS: FreelanceItem[] = [
  {
    id: 'sunshine-infratech',
    clientName: 'Sunshine Infratech',
    projectTitle: 'Sunshine Infratech — Construction Business Website (Collaborative Client Project)',
    category: 'Collaborative Client Web Project',
    summary:
      'Collaborated on building the official website for Sunshine Infratech, a residential, commercial, and infrastructure construction company, to present their services, completed projects, and contact details.',
    clientRequirements: [
      'Present the company’s residential, commercial, and renovation construction services in a clear, structured layout.',
      'Showcase completed construction project galleries (such as Plama Grande, Green Gate, Abhish Pearl, Silver Tower, and Gokul) for client presentations.',
      'Highlight company background metrics and provide clear contact channels for business inquiries.',
    ],
    responsibilities: [
      'Collaborated on the multi-page React + TypeScript frontend (`Home`, `About`, `Services`, `Projects`, `Contact`).',
      'Worked on responsive page layouts, service/project presentation sections, and Framer Motion UI transitions.',
      'Helped organize structured project and service data for clean rendering across desktop and mobile.',
    ],
    technicalDecisions: [
      'Used React, TypeScript, and Vite with modular page components and structured constants so services and project photos remain easy to update.',
      'Added subtle viewport-based Framer Motion animations to keep the presentation modern without slowing down image-heavy pages.',
    ],
    outcome:
      'Delivered a collaborative client website codebase ready for business presentation and online presence.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'],
    githubUrl: 'https://github.com/snehavalthaje/contractor-business-website',
    liveUrl: 'https://sunshineinfratechcivil.com/',
    screenshotUrl: '/images/projects/sunshine-infratech.jpg',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across coursework and projects',
    accent: 'rose',
    items: [
      { name: 'Python', context: 'FastAPI backends, OCR pipelines, AI apps & CV' },
      { name: 'C', context: 'Programming & problem-solving fundamentals' },
      { name: 'SQL', context: 'Queries, schemas & relational data access' },
      { name: 'JavaScript / TypeScript', context: 'React, Next.js, Express & Canvas tooling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & API Development',
    subtitle: 'REST APIs, auth flows & third-party integrations',
    accent: 'lavender',
    items: [
      { name: 'FastAPI', context: 'REST endpoints, async workflows & Swagger docs' },
      { name: 'REST APIs & OpenAPI', context: 'Structured request/response schemas & docs' },
      { name: 'JWT Authentication', context: 'Role-based & time-bound access control' },
      { name: 'Express.js (Node)', context: 'API gateway & caption server endpoints' },
      { name: 'Third-Party API Integration', context: 'LLM APIs & YouTube API workflows' },
      { name: 'DSA (HackerRank)', context: 'Actively practicing data structures & algorithms' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    subtitle: 'Prompt engineering, LLM integration & routing',
    accent: 'rose',
    items: [
      { name: 'Prompt Engineering', context: 'Structured JSON outputs & task prompts' },
      { name: 'Groq & Gemini APIs', context: 'Summarization, vision extraction & chat' },
      { name: 'OpenRouter, Mistral & NVIDIA', context: 'Multi-provider LLM integration' },
      { name: 'Model Routing & Fallback', context: 'Task routing & automatic provider fallback' },
      { name: 'AI Application Development', context: 'Healthcare, video, travel & multi-agent apps' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Web interfaces, styling & interactive UIs',
    accent: 'charcoal',
    items: [
      { name: 'React & Next.js', context: 'Multi-page apps, dashboards & case study UIs' },
      { name: 'HTML & CSS', context: 'Semantic layouts & responsive styling' },
      { name: 'Tailwind CSS', context: 'Component styling & responsive grids' },
      { name: 'Framer Motion', context: 'Page transitions, modals & scroll reveals' },
      { name: 'Android Exposure', context: 'Cross-platform mobile exposure via projects' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & cloud-backed persistence',
    accent: 'lavender',
    items: [
      { name: 'PostgreSQL (Neon)', context: 'SQL queries, encrypted records & Docker DBs' },
      { name: 'MySQL', context: 'Relational database querying & design' },
      { name: 'Firebase', context: 'App data & auth exposure in projects' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Computing & DevOps',
    subtitle: 'Containers, cloud basics & deployment workflows',
    accent: 'rose',
    items: [
      { name: 'AWS (EC2, S3, IAM)', context: 'Elewayte training & cloud workflow basics' },
      { name: 'Docker', context: 'Containerizing FastAPI & PostgreSQL services' },
      { name: 'Git & GitHub', context: 'Version control & collaborative branching' },
      { name: 'Jenkins (CI/CD Lab)', context: 'Academic lab CI/CD pipeline exposure' },
      { name: 'Netlify & Vercel', context: 'Frontend web hosting & deployment' },
    ],
  },
  {
    id: 'ml-cv',
    title: 'Machine Learning & Computer Vision',
    subtitle: 'OCR pipelines, detection models & media tooling',
    accent: 'lavender',
    items: [
      { name: 'PaddleOCR', context: 'Text extraction from scanned medical records' },
      { name: 'YOLOv12 & ResNet50', context: 'Pothole detection variant comparison' },
      { name: 'Roboflow & Kaggle', context: 'Dataset preparation & model evaluation' },
      { name: 'FFmpeg & Whisper', context: 'Video rendering & audio transcription exposure' },
    ],
  },
];
