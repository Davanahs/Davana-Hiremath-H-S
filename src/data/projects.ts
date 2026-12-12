import { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'healthbridge',
    title: 'HealthBridge',
    tagline: 'Zero-Knowledge Clinical Intake, OCR & Consent-Driven Medical Vault',
    role: 'Backend, Security & AI Pipeline Developer',
    category: 'Healthcare & Security',
    visualTreatment: 'architecture',
    featured: true,
    shortDescription:
      'Privacy-first medical record platform combining local PaddleOCR digitization, Groq Llama 3.3 70B clinical structuring, AES-256-GCM envelope encryption, and time-bound patient consent.',
    overview:
      'HealthBridge bridges Patients, Doctors, and Caretakers around fragmented physical prescriptions and lab reports. Uploaded scans are digitized locally with PaddleOCR, parsed into FHIR-aligned clinical entities via Groq Llama 3.3 70B, reviewed by the patient in a 15-minute ephemeral queue, and encrypted with per-record AES-256-GCM Data Encryption Keys before storage.',
    problem:
      'Medical records sit across incompatible paper scans while plaintext cloud EHR databases expose sensitive PHI. Meanwhile, emergency responders and caretakers often lack timely, scoped access to dosages and allergies.',
    solution:
      'Engineered a three-tier architecture: a React 18 SPA talking to an Express 4 RBAC/encryption gateway, backed by a Python FastAPI + PaddleOCR + Groq AI microservice and Dockerized PostgreSQL 16 with automatic encrypted JSON failover.',
    workflowSteps: [
      'Patient uploads a prescription or lab scan (PNG/PDF) to the Express API Gateway.',
      'Gateway streams bytes to the FastAPI AI microservice where PaddleOCR extracts raw text locally.',
      'Groq Llama 3.3 70B structures diagnoses, medications, allergies, and lab values into JSON.',
      'Extracted entities wait in a 15-minute ephemeral review queue until the patient explicitly approves.',
      'Gateway generates a random AES-256-GCM DEK, wraps it with the Master Key, scrubs plaintext OCR (`NULL`), and commits ciphertext to PostgreSQL 16 (or encrypted JSON fallback).',
      'Doctors and caretakers inspect decrypted summaries in volatile RAM only when an active, time-bound consent grant passes scope checks.',
    ],
    components: [
      {
        name: 'React 18 Clinical SPA',
        responsibility: 'Dedicated Patient Vault, Doctor Split-Screen Workspace, Caretaker Medication Tracker & SOS dispatch UI.',
        tech: 'React 18, TypeScript, Vite, Tailwind CSS',
      },
      {
        name: 'Express 4 Security Gateway',
        responsibility: 'JWT HS256 auth, PBKDF2, Helmet, rate limiting, time-bound Consent Engine, and AES-256-GCM envelope cryptography.',
        tech: 'Node.js, Express 4, TypeScript, Swagger',
      },
      {
        name: 'FastAPI AI & OCR Service',
        responsibility: 'Local PaddleOCR binarization/extraction + Groq Llama 3.3 70B clinical entity parsing and conversational Q&A.',
        tech: 'Python 3.12, FastAPI, PaddleOCR, PyMuPDF, Groq SDK',
      },
      {
        name: 'Dual-Source Persistence',
        responsibility: 'Primary Docker PostgreSQL 16 ACID store with transparent encrypted local JSON failover.',
        tech: 'PostgreSQL 16, Docker, File Store Fallback',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Express.js',
      'TypeScript',
      'React 18',
      'PaddleOCR',
      'Groq Llama 3.3 70B',
      'PostgreSQL 16',
      'AES-256-GCM',
      'Docker',
    ],
    aiImplementation:
      'Local PaddleOCR runs image binarization and text extraction without sending raw images to third-party OCR clouds; Groq Llama 3.3 70B converts noisy text into structured clinical summaries and powers the consent-grounded Doctor AI assistant.',
    apiIntegrations: [
      'Groq Cloud API (Llama 3.3 70B)',
      'Browser Geolocation API (SOS)',
      'Swagger / OpenAPI (/api-docs)',
    ],
    contributions: [
      'Built role-based access control for Patients, Doctors, and Caretakers using JWT authentication and time-bound, consent-based record access.',
      'Implemented the PaddleOCR + Groq summarization pipeline and two-step verification workflow.',
      'Secured stored records in PostgreSQL with AES-256 envelope encryption and containerized the stack with Docker.',
    ],
    challenges: [
      'Preventing plaintext PHI leakage at rest by scrubbing `ocr_text` and anonymizing `original_filename` post-approval.',
      'Maintaining zero-downtime persistence when the containerized PostgreSQL instance restarts via dual-tier JSON failover.',
      'Designing unguessable 32-byte Emergency QR tokens stored only as SHA-256 hashes with real-time LAN sync.',
    ],
    verifiedOutcomes: [
      'Documented 32/32 Vitest regression test suites passing (124/124 tests) across auth, consent, encryption, SOS, and caretaker flows.',
    ],
    githubUrl: 'https://github.com/Krithi-162/HealthBridge1/tree/app',
    blueprintNodes: [
      { id: 'ui', label: 'Patient / Doctor / Caretaker UI', sublabel: 'React 18 + Vite SPA', layer: 'input', tech: 'TypeScript' },
      { id: 'gw', label: 'Express 4 API Gateway', sublabel: 'JWT RBAC · Consent Engine · AES-256-GCM', layer: 'gateway', tech: 'Port :4000' },
      { id: 'ocr', label: 'FastAPI AI Microservice', sublabel: 'PaddleOCR + Groq Llama 3.3 70B', layer: 'engine', tech: 'Port :8000' },
      { id: 'pg', label: 'PostgreSQL 16 (Docker)', sublabel: 'Ciphertext + Audit Logs', layer: 'storage', tech: 'Port :5434' },
      { id: 'fb', label: 'Encrypted JSON Failover', sublabel: 'Zero-Downtime Local Backup', layer: 'output', tech: 'AES-GCM' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'gw', label: 'REST + JWT' },
      { from: 'gw', to: 'ocr', label: 'Multipart Scan' },
      { from: 'gw', to: 'pg', label: 'Envelope Cipher' },
      { from: 'gw', to: 'fb', label: 'Auto Failover' },
    ],
  },
  {
    id: 'multi-agent-os',
    title: 'Multi-Agent Workflow OS',
    tagline: 'DAG Parallel Wave Orchestrator & Cascading 6-Provider LLM Router',
    role: 'System Architect & Backend AI Engineer',
    category: 'AI & Multi-Agent',
    visualTreatment: 'architecture',
    featured: true,
    shortDescription:
      'Compiles natural-language goals into dependency-aware DAGs, executes independent agent tasks in parallel topological waves, routes across 6+ LLM providers with 429/403 failover, and streams live telemetry via SSE.',
    overview:
      'Built for Anvil 2026 (Problem 03 — Omium Sponsored Track), Multi-Agent Workflow OS turns a single prompt or webhook trigger into a verified multi-agent execution plan. A Planner Agent decomposes goals into typed subtasks, Kahn’s topological sort groups independent tasks into parallel waves, and a cascading LLM router executes each wave with causal Omium tracing.',
    problem:
      'Single-threaded AI agents stall sequentially, crash on single-provider rate limits (`429`/`403`), and give developers zero visibility into intermediate reasoning or tool hops.',
    solution:
      'Architected a FastAPI + Next.js 14 observability platform featuring Kahn’s topological wave scheduler (`asyncio.gather`), a prioritized multi-provider fallback router, unidirectional SSE live streaming, Neon PostgreSQL persistence, and Omium causal span linking.',
    workflowSteps: [
      'User submits a goal via Next.js UI or triggers a workflow externally via webhook ingress.',
      'Planner Agent emits strict JSON subtasks with explicit `depends_on` edges (with 3-attempt JSON repair).',
      'Execution Engine builds topological waves using Kahn’s algorithm and detects circular dependencies.',
      'All tasks in the active wave fan out concurrently via `asyncio.gather()` with specialized agent prompts.',
      'LLM Router selects the highest-priority healthy provider per task type and cascades automatically on 429/403/empty failures.',
      'Every wave and task event streams over SSE to Zustand-subscribed ReactFlow nodes while Omium records parent-child traces.',
    ],
    components: [
      {
        name: 'Planner Agent (`planner.py`)',
        responsibility: 'Decomposes prompts into 3–20 typed subtasks (`research`, `coding`, `ui`, `testing`, `deployment`) with dependency edges.',
        tech: 'FastAPI, Asyncpg, JSON Repair Loop',
      },
      {
        name: 'Wave Execution Engine (`executor.py`)',
        responsibility: 'Runs Kahn’s topological sort and executes each dependency wave concurrently via `asyncio.gather`.',
        tech: 'Python asyncio, Omium Trace Decorators',
      },
      {
        name: 'Cascading LLM Router (`llm_router.py`)',
        responsibility: 'Routes across Groq, NVIDIA, Google Gemini, OpenAI, Anthropic, and OpenRouter with DB model registry lookup.',
        tech: 'httpx AsyncClient, PostgreSQL Model Registry',
      },
      {
        name: 'Live DAG Dashboard',
        responsibility: 'Renders live ReactFlow task graphs, wave logs, analytics, and final merged Markdown/JSON outputs.',
        tech: 'Next.js, ReactFlow, Zustand, SSE, Framer Motion',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'ReactFlow',
      'Zustand',
      'PostgreSQL (Neon)',
      'SSE',
      'Omium SDK',
      'Groq / Gemini / NVIDIA',
    ],
    aiImplementation:
      'Specialized agent system prompts per task domain (`research`, `coding`, `ui`, `testing`, `deployment`, `analysis`) paired with dynamic provider priority tables (`TASK_PRIORITY`) and automatic multi-provider cascading fallback.',
    apiIntegrations: [
      'Groq Cloud API',
      'NVIDIA NIM API',
      'Google Gemini REST API',
      'OpenRouter, OpenAI & Anthropic APIs',
      'Omium AI Distributed Tracing SDK',
    ],
    contributions: [
      'Implemented the FastAPI orchestration backend, Kahn’s topological wave scheduler, and cascading 6-provider LLM router.',
      'Built SSE streaming endpoints, webhook ingress, Neon PostgreSQL persistence, and Omium causal trace instrumentation.',
      'Connected the live ReactFlow DAG observability dashboard with per-node state subscriptions.',
    ],
    challenges: [
      'Preventing full-tree UI re-renders during high-frequency SSE bursts by isolating node state slices in Zustand.',
      'Recovering cleanly from malformed LLM planner JSON via automated retry prompting before graph execution.',
      'Supporting seamless provider failover across incompatible REST schemas (Gemini `generateContent` vs. Anthropic vs. OpenAI-compatible endpoints).',
    ],
    verifiedOutcomes: [
      'Official Anvil 2026 Problem 03 (Omium Sponsored Track) submission with verified end-to-end causal trace architecture.',
    ],
    githubUrl: 'https://github.com/Davanahs/Multi-agent',
    blueprintNodes: [
      { id: 'ui', label: 'Next.js + ReactFlow UI', sublabel: 'Zustand Slices · Live DAG Canvas', layer: 'input', tech: 'SSE Client' },
      { id: 'plan', label: 'Planner Agent', sublabel: 'Prompt → Subtask DAG + JSON Repair', layer: 'gateway', tech: 'FastAPI' },
      { id: 'wave', label: 'Wave Executor', sublabel: 'Kahn Topological Sort + asyncio.gather', layer: 'engine', tech: 'Parallel Waves' },
      { id: 'route', label: 'Cascading LLM Router', sublabel: 'Groq → NVIDIA → Gemini → OpenRouter', layer: 'router', tech: '429/403 Fallback' },
      { id: 'obs', label: 'Neon PostgreSQL + Omium', sublabel: 'State Persistence & Causal Spans', layer: 'storage', tech: 'Observability' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'plan', label: 'Prompt / Webhook' },
      { from: 'plan', to: 'wave', label: 'Task Graph' },
      { from: 'wave', to: 'route', label: 'Concurrent Fan-Out' },
      { from: 'route', to: 'obs', label: 'Trace + Persist' },
      { from: 'wave', to: 'ui', label: 'SSE Events' },
    ],
  },
  {
    id: 'clipforge',
    title: 'ClipForge',
    tagline: 'Autonomous Multi-Studio YouTube Shorts Repurposing & Publishing Pipeline',
    role: 'Backend & AI Pipeline Developer (Team of Two)',
    category: 'Video & Audio AI',
    visualTreatment: 'pipeline',
    featured: true,
    shortDescription:
      'Team-built autonomous video repurposing platform with 4 Creative Studios (Normal, Gaming Dual-ROI, Podcast Smart Director, Upload Studio), Whisper + LLM viral scoring, MediaPipe face tracking, and multi-channel YouTube publishing.',
    overview:
      'ClipForge ingests YouTube links, streams, podcasts, gameplay, and local uploads; transcribes and scores viral segments using Whisper + Groq/OpenRouter LLMs; tracks speakers with MediaPipe; renders 1080×1920 vertical Shorts with channel-specific outros in FFmpeg; and enforces safe multi-destination YouTube publishing.',
    problem:
      'Turning long-form streams and podcasts into vertical Shorts across multiple YouTube channels requires tedious downloading, speaker cropping, captioning, outro concatenation, and strict upload rate governance.',
    solution:
      'Built a distributed Next.js 16 + FastAPI + Celery + Redis + PostgreSQL platform featuring 4 specialized studios, RFC-7233 resumable uploads, a 5-pipeline concurrency gate, Redis distributed cadence locks (120s per channel), and strict `privacy="private"` publishing defaults.',
    workflowSteps: [
      'User submits a YouTube URL or resumable RFC-7233 chunked upload across one of 4 Creative Studios.',
      'FastAPI validates media via FFprobe and checks the 5-slot active pipeline concurrency gate (FIFO queuing 6th+ jobs).',
      'Celery workers extract audio, run Whisper word-level transcription, and score viral moments via Groq/OpenRouter LLMs.',
      'MediaPipe face/pose tracking computes 9:16 crop trajectories (or Dual-ROI gaming PiP / Podcast A+B split).',
      'FFmpeg renders 1080×1920 MP4s with `-sn` caption hygiene and concatenates destination-specific channel outros.',
      'YouTube Publisher acquires a distributed Redis lock enforcing a 120s per-channel cadence and uploads safely as `private`.',
    ],
    components: [
      {
        name: 'Next.js 16 Studio Suite',
        responsibility: '4 specialized UIs: Normal Clipping, Gaming Dual-ROI Canvas, Podcast Smart Director, and RFC-7233 Upload Studio.',
        tech: 'Next.js 16, React 19, TypeScript, Tailwind v4',
      },
      {
        name: 'FastAPI & Alembic Backend',
        responsibility: 'REST & WebSocket/SSE APIs for studio jobs, channel management, and storage reservation accounting.',
        tech: 'Python 3.12, FastAPI, SQLAlchemy 2.0, Alembic',
      },
      {
        name: 'Celery + Redis Worker Pipeline',
        responsibility: 'Async media processing, stale-job recovery Beat scheduler, and atomic Redis publishing cadence locks.',
        tech: 'Celery 5.4, Redis 5, PostgreSQL 15',
      },
      {
        name: 'CV & FFmpeg Rendering Engine',
        responsibility: 'MediaPipe speaker tracking, dynamic framing, audio loudnorm, and multi-destination outro concatenation.',
        tech: 'FFmpeg, OpenCV, MediaPipe, Whisper, yt-dlp',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Next.js 16',
      'React 19',
      'PostgreSQL 15',
      'Celery',
      'Redis',
      'FFmpeg',
      'MediaPipe',
      'Docker',
      'YouTube API',
      'Groq / OpenRouter',
    ],
    aiImplementation:
      'Whisper word-level STT feeds Groq and OpenRouter LLMs for viral hook scoring and caption generation, paired with MediaPipe facial tracking for continuous 9:16 speaker framing and dynamic podcast cuts.',
    apiIntegrations: [
      'YouTube Data API v3 (OAuth 2.0 Multi-Channel)',
      'Groq Cloud & OpenRouter LLMs',
      'yt-dlp Media Ingestion',
    ],
    contributions: [
      'Developed FastAPI backend workflows and PostgreSQL database integration running in Docker.',
      'Integrated Groq and OpenRouter LLMs for automated caption and viral moment generation.',
      'Built reusable caption engine modules (from `Davanahs/caption`) for downstream integration.',
    ],
    challenges: [
      'Eliminating SQLite database locks under concurrent Celery workers by migrating to PostgreSQL with async/sync pools.',
      'Replacing blocking `time.sleep()` cadence waits with non-blocking Redis distributed locks (`nx=True`) and `self.retry(countdown=...)`.',
      'Enforcing mid-flight channel locking and `privacy="private"` invariants across multi-target batch publishing.',
    ],
    verifiedOutcomes: [
      'Team-verified closure report documenting 433/433 unique automated tests passing across backend pytest and frontend node suites.',
    ],
    githubUrl: 'https://github.com/Chinmaygouda/AutomationPipeline',
    blueprintNodes: [
      { id: 'st', label: '4 Creative Studios UI', sublabel: 'Normal · Gaming · Podcast · Upload', layer: 'input', tech: 'Next.js 16' },
      { id: 'api', label: 'FastAPI + Concurrency Gate', sublabel: 'RFC-7233 Intake · Max 5 Active Jobs', layer: 'gateway', tech: 'PostgreSQL 15' },
      { id: 'wk', label: 'Celery + Redis Workers', sublabel: 'Whisper STT + Groq/OpenRouter + MediaPipe', layer: 'engine', tech: 'Async Queue' },
      { id: 'ff', label: 'FFmpeg 9:16 Renderer', sublabel: 'Reframe + -sn Hygiene + Channel Outros', layer: 'router', tech: '1080×1920 MP4' },
      { id: 'yt', label: 'YouTube OAuth Publisher', sublabel: 'Redis 120s Cadence Lock · Private Default', layer: 'output', tech: 'Multi-Channel' },
    ],
    blueprintEdges: [
      { from: 'st', to: 'api', label: 'Upload / URL' },
      { from: 'api', to: 'wk', label: 'FIFO Dispatch' },
      { from: 'wk', to: 'ff', label: 'EDL + Crop Coords' },
      { from: 'ff', to: 'yt', label: 'Target Variants' },
    ],
  },
  {
    id: 'aura-video-studio',
    title: 'Aura AI Creative Video Studio',
    tagline: 'Prompt-Driven Scrapbook & Glassmorphic Short-Form Video DAW',
    role: 'Creator & Full-Stack AI Engineer',
    category: 'Video & Audio AI',
    visualTreatment: 'pipeline',
    featured: true,
    shortDescription:
      'Autonomous creative video studio turning raw talking-head footage and assets into Pinterest-inspired scrapbook reels and glassmorphic compositions with -14.0 LUFS broadcast audio mastering.',
    overview:
      'Aura combines an interactive three-panel web DAW workspace (`localhost:5050`) and headless CLI with a resilient 3-tier AI Creative Director and direct FFmpeg multi-layer filtergraph renderer—editing and exporting a 48-second Full HD reel in under 30 seconds.',
    problem:
      'Manual timeline editors require hours of keyframing for retention hooks, scrapbook Polaroid overlays, sound effect hits, and broadcast loudness normalization.',
    solution:
      'Designed an autonomous Edit Decision List (EDL) pipeline powered by Groq Whisper timestamps, a 3-stage AI Director fallback chain (Gemini -> OpenRouter -> Local Semantic Director), and unified FFmpeg ASS + filtergraph compositing.',
    workflowSteps: [
      'Ingest raw video (`9:16`, `16:9`, or `1:1`) plus user photos, logos, and audio resources via FastAPI.',
      'Extract 16kHz WAV audio, run FFprobe metadata/pause detection, and transcribe word-level timestamps via Groq Whisper (~4.8s for 48s audio).',
      'AI Creative Director generates a validated Pydantic V2 EDL applying the 2-second visual retention rule.',
      'Direct FFmpeg filtergraph composites ASS animated typography, subject outlines, SFX transients, and `-14.0 LUFS` loudnorm mastering.',
    ],
    components: [
      {
        name: 'Three-Panel Web DAW UI',
        responsibility: 'Resource manager, synchronized multi-track timeline (`Captions`, `Scrapbook`, `SFX`, `Music`), and Web Audio SFX auditioning.',
        tech: 'HTML5, CSS3 Glassmorphism, Vanilla ES6+, Web Audio API',
      },
      {
        name: '3-Tier AI Creative Director',
        responsibility: 'Resilient cascading prompt director: Google Gemini -> OpenRouter -> offline Local Dynamic Semantic Director.',
        tech: 'Python 3.12, Pydantic V2, Gemini, OpenRouter',
      },
      {
        name: 'Direct FFmpeg Render Engine',
        responsibility: 'Single-pass libx264/AAC filtergraph with ASS vector overlays, `amix` ducking, and GPU acceleration detection.',
        tech: 'FFmpeg 6+, OpenCV, faster-whisper',
      },
    ],
    technologies: [
      'Python 3.12',
      'FastAPI',
      'FFmpeg',
      'Groq Whisper',
      'Google Gemini',
      'OpenRouter',
      'OpenCV',
      'Vanilla ES6+',
      'Web Audio API',
      'Docker',
    ],
    aiImplementation:
      'Groq `whisper-large-v3-turbo` provides word-level timestamps (with `faster-whisper` local fallback); a 3-stage LLM chain compiles natural-language style prompts into strict Pydantic EDL schemas.',
    apiIntegrations: [
      'Groq Whisper Cloud API',
      'Google Generative AI (Gemini 2.0 / 1.5 Flash)',
      'OpenRouter LLM API',
    ],
    contributions: [
      'Built the entire end-to-end FastAPI backend, headless CLI, Pydantic EDL validator, 3-tier AI provider chain, FFmpeg filtergraph renderer, and interactive DAW interface.',
    ],
    challenges: [
      'Guaranteeing 100% offline resilience when cloud LLM quotas expire via a deterministic Local Dynamic Semantic Director.',
      'Enforcing strict per-project timeline isolation so switching footage wipes previous graphics and audio tracks cleanly.',
    ],
    verifiedOutcomes: [
      'Documented sub-30s end-to-end processing/render benchmark for 48s Full HD video with `-14.0 LUFS` / `-1.0 dBTP` audio mastering.',
    ],
    githubUrl: 'https://github.com/Davanahs/Vedio_Editing',
    screenshotUrl: '/images/projects/aura-studio.png',
    screenshotCaption: 'Aura / ClipForge Web Studio reference workstation layout',
    blueprintNodes: [
      { id: 'daw', label: 'Three-Panel Web DAW', sublabel: 'Resources · Preview · Prompt Director', layer: 'input', tech: 'Web Audio API' },
      { id: 'ana', label: 'Ingestion & Whisper STT', sublabel: 'FFprobe + Pause Detect + Word Timestamps', layer: 'gateway', tech: 'Groq Whisper' },
      { id: 'dir', label: '3-Tier AI Director', sublabel: 'Gemini → OpenRouter → Local Semantic', layer: 'router', tech: 'Pydantic EDL' },
      { id: 'ren', label: 'Direct FFmpeg Filtergraph', sublabel: 'ASS Overlays · -14 LUFS · amix SFX', layer: 'engine', tech: 'libx264 / AAC' },
      { id: 'out', label: 'Multi-Aspect Export', sublabel: '9:16 · 16:9 · 1:1 1080p MP4', layer: 'output', tech: '60+ FPS' },
    ],
    blueprintEdges: [
      { from: 'daw', to: 'ana', label: 'Footage + Prompt' },
      { from: 'ana', to: 'dir', label: 'Word Transcript' },
      { from: 'dir', to: 'ren', label: 'Validated EDL' },
      { from: 'ren', to: 'out', label: 'Single-Pass Render' },
    ],
  },
  {
    id: 'traveloop',
    title: 'Traveloop',
    tagline: 'AI Digital Travel Concierge, Budget Engine & Journey Journal',
    role: 'AI & Full-Stack Collaborator',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    shortDescription:
      'Inference-driven travel planning platform generating personalized day-wise itineraries, smart budget allocations, weather-aware packing checklists, and shareable digital journey journals.',
    overview:
      'Traveloop replaces scattered travel tabs and spreadsheets with a unified FastAPI + Next.js 14 platform powered by Google Gemini 2.5 Flash. Users enter destination, duration, budget, and preferences to receive structured schedules, interactive Leaflet maps, expense tracking, and public shareable trip links.',
    problem:
      'Planning multi-stop travel requires switching across blogs, budget sheets, maps, and packing checklists—producing fragmented plans with zero dynamic cost validation.',
    solution:
      'Built an inference-driven FastAPI + SQLAlchemy backend paired with a Next.js 14 + Tailwind + Framer Motion frontend that runs context analysis, Gemini 2.5 Flash itinerary/budget synthesis, strict schema validation, and public itinerary cloning.',
    workflowSteps: [
      'Traveler provides destination, dates, duration, budget, and travel preferences.',
      'Context Analysis Layer evaluates constraints and travel style.',
      'Gemini 2.5 Flash generates day-wise schedules, local recommendations, cost breakdowns, and packing checklists.',
      'Validation layer verifies structured JSON schemas before persisting via SQLAlchemy.',
      'Travelers manage multi-stop routes on Leaflet.js, log actual vs. estimated expenses, record journal memories, and publish shareable trip tokens.',
    ],
    components: [
      {
        name: 'Next.js 14 Travel Studio',
        responsibility: 'Multi-stop planner, pure SVG expense analytics, Leaflet.js interactive maps, and Framer Motion transitions.',
        tech: 'Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Leaflet.js',
      },
      {
        name: 'FastAPI Concierge Backend',
        responsibility: 'Modular routers (`auth`, `trips`, `stops`, `expenses`, `checklist`, `journal`, `public`) with JWT & bcrypt security.',
        tech: 'Python, FastAPI, SQLAlchemy, Uvicorn, JWT',
      },
      {
        name: 'Gemini 2.5 Flash Engine',
        responsibility: 'Real-time itinerary synthesis, cost estimation, and climate-adapted packing list generation.',
        tech: 'Google Gemini 2.5 Flash',
      },
    ],
    technologies: [
      'Next.js 14',
      'TypeScript',
      'FastAPI',
      'Google Gemini 2.5 Flash',
      'SQLAlchemy',
      'Tailwind CSS',
      'Framer Motion',
      'Leaflet.js',
      'JWT',
    ],
    aiImplementation:
      'Uses structured Gemini 2.5 Flash inference with a dedicated validation layer to generate geographically logical activity sequences, budget splits, and destination-specific packing checklists.',
    apiIntegrations: ['Google Gemini 2.5 Flash API', 'Leaflet.js Map Tiles'],
    contributions: [
      'Collaborated on the AI travel itinerary generation workflow (destination, dates, duration, and preferences), FastAPI endpoints, and frontend experience.',
    ],
    challenges: [
      'Ensuring LLM-generated itineraries conform strictly to frontend day/stop/budget JSON schemas without UI breakage.',
      'Supporting one-click public itinerary sharing and cloning across authenticated and guest traveler sessions.',
    ],
    githubUrl: 'https://github.com/Chinmaygouda/odoo',
    blueprintNodes: [
      { id: 'in', label: 'Trip Constraints UI', sublabel: 'Next.js 14 · Leaflet.js · Framer Motion', layer: 'input', tech: 'TypeScript' },
      { id: 'ctx', label: 'Context & Auth Router', sublabel: 'FastAPI + JWT/bcrypt + 7 Domain Routers', layer: 'gateway', tech: 'FastAPI' },
      { id: 'gem', label: 'Gemini 2.5 Flash Engine', sublabel: 'Itinerary · Budget · Packing Synthesis', layer: 'engine', tech: 'LLM Inference' },
      { id: 'val', label: 'Schema Validator & ORM', sublabel: 'Structured JSON Check + SQLAlchemy', layer: 'storage', tech: 'SQLite / PG' },
      { id: 'pub', label: 'Journey Journal & Public Share', sublabel: 'Cloneable Share Tokens + SVG Analytics', layer: 'output', tech: 'Public Routes' },
    ],
    blueprintEdges: [
      { from: 'in', to: 'ctx', label: 'Trip Params' },
      { from: 'ctx', to: 'gem', label: 'Prompt Context' },
      { from: 'gem', to: 'val', label: 'Structured JSON' },
      { from: 'val', to: 'pub', label: 'Trips & Journals' },
    ],
  },
  {
    id: 'onground-ai',
    title: 'On-Ground.ai Call Centre',
    tagline: 'Lead Triage Workstation with Groq Voice AI Agent ("Avani") & Twilio Bridge',
    role: 'Full-Stack & Voice AI Engineer',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    shortDescription:
      'Sales call centre and callback triage platform featuring a 3-tier priority dashboard, live in-browser Groq (`qwen/qwen3.8-27b`) conversational voice AI, and serverless Twilio PSTN call bridging.',
    overview:
      'Built as an engineering hiring assignment (and deployed live on Netlify), On-Ground.ai manages missed calls, scheduled follow-ups, and live customer conversations. It combines an in-browser Web Speech + Groq voice agent ("Avani") with complete serverless Twilio TwiML telephony routes.',
    problem:
      'High-velocity retail sales teams miss inbound callbacks and lack real-time context during follow-up calls, while live PSTN testing is blocked without carrier whitelisting.',
    solution:
      'Delivered a strict 3-tier triage UI (`Missed Calls` -> `Scheduled Follow-ups` -> `Completed`) paired with dynamic context-aware voice conversations via Groq and sanitized serverless `/api` routes for both browser speech and Twilio TwiML.',
    workflowSteps: [
      'Sales rep selects a lead from the 3-tier priority triage dashboard or Test Call Studio.',
      'Browser captures spoken customer responses via Web Speech Recognition (`en-IN`).',
      'Serverless `/api/ai-chat` sanitizes lead inputs against prompt injection and queries Groq `qwen/qwen3.8-27b` with rolling conversation context.',
      'Avani responds in under 40 spoken words via `en-IN` SpeechSynthesis (or Twilio `Polly.Aditi` in cellular TwiML mode).',
      'On call end, duration, line-by-line transcript, and keyword buying signals (EMI, warranty, trial) are saved to the lead record.',
    ],
    components: [
      {
        name: 'Triage Dashboard & Recharts KPIs',
        responsibility: 'Priority callback queues, calendar view, outcome modals, and Vitest-verified phone/DB helpers.',
        tech: 'React 18, Vite 5, React Router, Recharts, Vitest',
      },
      {
        name: 'Voice AI Serverless API',
        responsibility: 'Input sanitization, prompt-injection stripping, and Groq `qwen/qwen3.8-27b` conversational turns.',
        tech: 'Node Serverless Functions, Groq Cloud API',
      },
      {
        name: 'Twilio Carrier Bridge Routes',
        responsibility: 'Outbound agent-to-customer dialing (`/api/call`, `/api/connect-customer`) and PSTN gatherer (`/api/ai-call`, `/api/ai-voice`).',
        tech: 'Twilio TwiML, E.164 Phone Utils',
      },
    ],
    technologies: [
      'React 18',
      'Vite',
      'Recharts',
      'Groq Cloud (qwen3.8-27b)',
      'Web Speech API',
      'Twilio TwiML',
      'Vitest',
      'Netlify',
    ],
    aiImplementation:
      'Injects lead name, product of interest, and inquiry context into a spoken-cadence Groq system prompt (`< 40 words` per turn, zero markdown) and extracts buying signals into call transcripts.',
    apiIntegrations: [
      'Groq Chat Completions API',
      'Web Speech API (`SpeechRecognition` & `SpeechSynthesis`)',
      'Twilio Programmable Voice & TwiML',
    ],
    contributions: [
      'Designed and built the complete React 18 triage workstation, Groq voice AI serverless handlers, Twilio TwiML architecture, input sanitization, and Netlify deployment.',
    ],
    challenges: [
      'Preventing prompt injection and header tampering from user-editable lead fields via strict `sanitizeInput` filtering.',
      'Ensuring zero-setup evaluator demos in the browser without requiring evaluators to provision paid Indian DLT/Twilio carrier accounts.',
    ],
    verifiedOutcomes: [
      'Deployed live on Netlify (`https://on-grounai.netlify.app/`) with automated Vitest unit validation.',
    ],
    githubUrl: 'https://github.com/Davanahs/On-Ground.ai',
    liveUrl: 'https://on-grounai.netlify.app/',
    blueprintNodes: [
      { id: 'ui', label: '3-Tier Triage UI & Mic', sublabel: 'React 18 · Recharts · Web Speech (en-IN)', layer: 'input', tech: 'Browser' },
      { id: 'san', label: 'Input Sanitizer & API', sublabel: '/api/ai-chat · Prompt Injection Guard', layer: 'gateway', tech: 'Serverless' },
      { id: 'groq', label: 'Groq Voice AI ("Avani")', sublabel: 'qwen/qwen3.8-27b · <40-Word Spoken Replies', layer: 'engine', tech: 'Groq Cloud' },
      { id: 'tw', label: 'Twilio TwiML Bridge', sublabel: '/api/call · /api/ai-voice · Polly.Aditi', layer: 'router', tech: 'PSTN Ready' },
      { id: 'log', label: 'Transcript & Signal Store', sublabel: 'Duration + EMI/Warranty Buying Signals', layer: 'output', tech: 'Lead Record' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'san', label: 'Speech + Context' },
      { from: 'san', to: 'groq', label: 'Rolling Window' },
      { from: 'groq', to: 'ui', label: 'Spoken Audio' },
      { from: 'san', to: 'tw', label: 'Carrier Mode' },
      { from: 'ui', to: 'log', label: 'Save Call' },
    ],
  },
  {
    id: 'caption-engine',
    title: 'AI Caption Generator',
    tagline: 'Lightning Comic Canvas Engine & Multi-Phase Speech-to-Caption Pipeline',
    role: 'Creator & Engine Developer',
    category: 'Video & Audio AI',
    visualTreatment: 'pipeline',
    shortDescription:
      'Modular caption generation and visual styling engine turning scripts and audio into normalized, pause-segmented blocks rendered on a custom HTML5 Canvas player and reused inside ClipForge.',
    overview:
      'Built as a standalone caption engine MVP with a multi-phase roadmap, this project pairs a Node/Express backend and Python audio analysis benchmarking suite with a custom Canvas renderer featuring the "Lightning Comic" visual style (-6° skewed badges, double strokes, active word scale bounce).',
    problem:
      'Basic subtitle generators produce static, poorly timed lines without word-level emphasis, visual contrast, or reusable unified JSON schemas for downstream video pipelines.',
    solution:
      'Implemented a modular text normalizer, rule-based phrase segmenter, custom Canvas renderer (`renderer.js`), interactive scrubber/inline block editor, and Python audio analysis tools exporting unified JSON and PNG frame snapshots.',
    workflowSteps: [
      'User pastes script text or supplies audio input with configurable Max Words Per Block (2–6) and WPM.',
      '`normalizer.js` trims and normalizes text while preserving wording.',
      '`segmenter.js` chunks phrases into the Unified Caption JSON Schema (`blocks` + `words` timings).',
      '`renderer.js` renders skewed Lightning Comic badges with double strokes and active word spring scaling on HTML5 Canvas.',
      'Users edit/split blocks inline and export Unified Caption JSON or PNG frames for ClipForge.',
    ],
    components: [
      {
        name: 'Express API Server',
        responsibility: 'Serves health checks, static dashboard host, and phase test harnesses on port 5000.',
        tech: 'Node.js, Express',
      },
      {
        name: 'Normalizer & Segmenter Engine',
        responsibility: 'Cleans input text and segments word-timed blocks into Unified Caption JSON.',
        tech: 'Modular ES6 JavaScript',
      },
      {
        name: 'Lightning Comic Canvas Renderer',
        responsibility: 'Draws skewed badges, double-stroke outlines, active word highlights, and timeline playback.',
        tech: 'HTML5 Canvas, CSS Glassmorphism',
      },
      {
        name: 'Python Audio Analysis Suite',
        responsibility: 'Benchmarks real speech segmentation and audio timing extraction.',
        tech: 'Python, Audio Analysis CLI',
      },
    ],
    technologies: ['JavaScript', 'Node.js', 'Express', 'HTML5 Canvas', 'Python', 'Groq / OpenRouter'],
    aiImplementation:
      'Designed around word-level speech timing extraction and LLM-assisted caption variations/director metadata (reused in ClipForge).',
    apiIntegrations: ['Groq Whisper / LLM APIs', 'Gemini API (optional filler cleanup)'],
    contributions: [
      'Built the standalone Express server, text normalizer/segmenter, Lightning Comic canvas renderer, and Python audio benchmarking scripts.',
    ],
    challenges: [
      'Keeping canvas word-wrapping, active-word scale bounce, and playback scrubbing synchronized in real time.',
      'Designing a clean Unified Caption JSON schema reusable across both the standalone MVP and ClipForge.',
    ],
    githubUrl: 'https://github.com/Davanahs/caption',
    blueprintNodes: [
      { id: 'in', label: 'Script / Audio Input', sublabel: 'WPM + Max Words Per Block Controls', layer: 'input', tech: 'Web UI' },
      { id: 'seg', label: 'Normalizer & Segmenter', sublabel: 'Text Cleanup + Phrase Chunking', layer: 'gateway', tech: 'JS Engine' },
      { id: 'aud', label: 'Python Audio Analyzer', sublabel: 'Speech Timing & Benchmarks', layer: 'engine', tech: 'Python' },
      { id: 'can', label: 'Lightning Comic Canvas', sublabel: '-6° Skew · Double Stroke · Word Pop', layer: 'router', tech: 'HTML5 Canvas' },
      { id: 'exp', label: 'Unified JSON / PNG Export', sublabel: 'Reused in ClipForge Pipeline', layer: 'output', tech: 'Schema v2' },
    ],
    blueprintEdges: [
      { from: 'in', to: 'seg', label: 'Raw Text' },
      { from: 'in', to: 'aud', label: 'Audio Track' },
      { from: 'seg', to: 'can', label: 'Caption Blocks' },
      { from: 'aud', to: 'can', label: 'Word Timings' },
      { from: 'can', to: 'exp', label: 'Export' },
    ],
  },
  {
    id: 'civiclens',
    title: 'CivicLens',
    tagline: 'Two-Way AI Civic Policy Simplifier & Anonymous Issue Triage Platform',
    role: 'Frontend & Gemini AI Developer',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    shortDescription:
      'Hackathon civic platform using Gemini 3 Flash to simplify complex policies (Simple, ELI15, Pros/Cons), verify photo-backed issue reports under anonymous aliases, and ground locations with Google Maps.',
    overview:
      'CivicLens bridges citizens and administrators without compromising citizen privacy. Citizens read plain-language policy breakdowns, attach photos and GPS locations to report civic issues under randomized aliases, and administrators track priority-scored issues and verify resolution proofs.',
    problem:
      'Government policy documents are impenetrable to everyday citizens, and people hesitate to report local infrastructure issues if their real identity is publicly exposed.',
    solution:
      'Built dual Citizen and Government portals in React 19 + TypeScript + Recharts powered by structured Gemini 3 Flash JSON schemas and Gemini 2.5 Flash Google Maps grounding.',
    workflowSteps: [
      'Citizens view policies and switch dynamically between Simple, ELI15, and Pros/Cons AI summaries.',
      'Issue reports capture description, optional image, and coordinates reverse-geocoded via Gemini 2.5 Flash `googleMaps` grounding.',
      'Gemini 3 Flash verifies whether the uploaded image matches the reported issue and assigns category & urgency.',
      'Submissions display under randomized public aliases while feeding priority analytics in the Government Dashboard.',
    ],
    components: [
      {
        name: 'Citizen Portal & Policy Pulse',
        responsibility: 'Policy simplifier, anonymous issue form, reactions, and mobile navigation.',
        tech: 'React 19, TypeScript, Tailwind CSS',
      },
      {
        name: 'Gemini AI & Maps Grounding Service',
        responsibility: 'Policy simplification, structured JSON issue/proof verification, and coordinate-to-neighborhood reverse geocoding.',
        tech: '@google/genai (Gemini 3 Flash & 2.5 Flash)',
      },
      {
        name: 'Government Analytics Dashboard',
        responsibility: 'Priority-scored issue triage, resolution proof verification, and Recharts visualizations.',
        tech: 'Recharts, Lucide Icons',
      },
    ],
    technologies: ['React 19', 'TypeScript', 'Google Gemini API', 'Maps Grounding', 'Recharts', 'Vite'],
    aiImplementation:
      'Uses `@google/genai` `responseSchema` for deterministic JSON issue categorization/verification alongside Gemini 2.5 Flash `tools: [{ googleMaps: {} }]` for coordinate reverse geocoding.',
    apiIntegrations: ['Google Gemini 3 Flash', 'Google Gemini 2.5 Flash + Maps Grounding'],
    contributions: [
      'Implemented the React 19 Citizen & Government dashboards and Gemini policy/issue/geocoding service layer.',
    ],
    challenges: [
      'Parsing Maps-grounded coordinates cleanly via regex extraction since Gemini prohibits `responseSchema` alongside the `googleMaps` tool.',
    ],
    githubUrl: 'https://github.com/Davanahs/CivicLens',
    blueprintNodes: [
      { id: 'cit', label: 'Citizen Portal', sublabel: 'Policy Reader · Alias Issue Reporter', layer: 'input', tech: 'React 19' },
      { id: 'geo', label: 'Maps Grounding Service', sublabel: 'Lat/Lng → State/District/Area', layer: 'gateway', tech: 'Gemini 2.5' },
      { id: 'ver', label: 'Multimodal Issue Analyzer', sublabel: 'Image + Text Verification JSON', layer: 'engine', tech: 'Gemini 3 Flash' },
      { id: 'gov', label: 'Government AI Dashboard', sublabel: 'Priority Scoring & Proof Check', layer: 'output', tech: 'Recharts' },
    ],
    blueprintEdges: [
      { from: 'cit', to: 'geo', label: 'Coordinates' },
      { from: 'cit', to: 'ver', label: 'Issue + Photo' },
      { from: 'geo', to: 'gov', label: 'Location Meta' },
      { from: 'ver', to: 'gov', label: 'Verified Priority' },
    ],
  },
  {
    id: 'hackathonhero',
    title: 'HackathonHero',
    tagline: '5-Step Gemini AI Copilot for 24–48 Hour Hackathon Execution',
    role: 'Creator & Frontend AI Engineer',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    shortDescription:
      'AI hackathon copilot guiding teams from rough ideas to structured 24/48-hour role roadmaps, context-aware Mentor AI chat, code snippets, and pitch outlines.',
    overview:
      'HackathonHero solves hackathon scope creep and mid-sprint blockers. Users move through a 5-stage React 19 workspace backed by Gemini 3 Flash/Pro structured JSON schemas and client-side API key + daily quota protection.',
    problem:
      'Beginners and small hackathon teams lose critical hours deciding what to scope for a 24-hour MVP, dividing team tasks, and debugging architectural blockers.',
    solution:
      'Created an end-to-end React 19 + Gemini workspace featuring Idea Studio, Team Tactics, hour-by-hour Roadmaps, context-aware Mentor AI, Code Gen, and a Beginner’s Genesis Guide.',
    workflowSteps: [
      'User enters interests, favorite stack, and problem frustrations in Idea Studio.',
      'Gemini generates 3 scoped 24-hour MVP plans with structured JSON schemas (`thinkingBudget: 0` for rapid ideation).',
      'Team Planner maps role responsibilities and generates an hour-by-hour execution roadmap.',
      'Mentor AI provides context-aware debugging and shippable snippet generation throughout the sprint.',
    ],
    components: [
      {
        name: '5-Step Sprint Workspace',
        responsibility: 'Views for Landing, IdeaStage, TeamPlanning, Roadmap, and Dashboard.',
        tech: 'React 19, TypeScript, Tailwind CSS',
      },
      {
        name: 'Gemini Structured Service & Quota Guard',
        responsibility: 'Handles custom vs. shared API keys with daily localStorage rate protection (20 req/day).',
        tech: '@google/genai (Gemini 3 Flash / Pro)',
      },
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Google Gemini API', 'Vite'],
    aiImplementation:
      'Enforces strict `Type.OBJECT`/`Type.ARRAY` response schemas across idea generation, MVP refinement, and phased roadmap synthesis.',
    apiIntegrations: ['Google Gemini 3 Flash & Pro APIs'],
    contributions: [
      'Designed and built the 5-step React 19 interface, Gemini structured prompt pipelines, and shared-key rate limiter.',
    ],
    challenges: [
      'Constraining LLM ideation strictly to shippable 24-hour MVPs rather than over-engineered multi-month specs.',
    ],
    githubUrl: 'https://github.com/Davanahs/HackathonHero',
    screenshotUrl: '/images/projects/hackathonhero.png',
    screenshotCaption: 'HackathonHero interactive roadmap & AI mentorship interface',
    blueprintNodes: [
      { id: 'idea', label: 'Idea & Team Studio', sublabel: 'Interests · Stack · Squad Size', layer: 'input', tech: 'React 19' },
      { id: 'guard', label: 'Key & Quota Guard', sublabel: 'Custom Key or 20/Day Shared Limit', layer: 'gateway', tech: 'Client Guard' },
      { id: 'gem', label: 'Gemini 3 Flash / Pro', sublabel: 'Structured JSON MVP & Roadmap Schemas', layer: 'engine', tech: '@google/genai' },
      { id: 'dash', label: 'Roadmap + Mentor AI', sublabel: '24/48h Timeline & Code Snippets', layer: 'output', tech: 'Interactive UI' },
    ],
    blueprintEdges: [
      { from: 'idea', to: 'guard', label: 'Request' },
      { from: 'guard', to: 'gem', label: 'Authorized Call' },
      { from: 'gem', to: 'dash', label: 'Typed Roadmap' },
    ],
  },
  {
    id: 'openenv-cleanup',
    title: 'OpenEnv Spreadsheet Cleanup',
    tagline: 'Agentic RL Evaluation Environment & Live WebSocket Observability Suite',
    role: 'AI Systems & Environment Developer',
    category: 'Computer Vision & RL',
    visualTreatment: 'pipeline',
    shortDescription:
      'OpenEnv-compatible reinforcement learning and agent evaluation harness for cleaning messy CSV datasets, featuring Pandas quality scoring, approval gates, and a real-time WebSocket React dashboard.',
    overview:
      'Built to benchmark both LLM-powered and heuristic data-cleaning agents on easy, medium, hard, and custom uploaded CSV datasets. Exposes standard `reset()`, `step()`, and `state()` endpoints over FastAPI with live WebSocket log streaming.',
    problem:
      'Evaluating whether an AI agent reliably cleans missing values, duplicates, and inconsistent formatting without destructive mistakes requires deterministic grading and human-in-the-loop checkpoints.',
    solution:
      'Built `SpreadsheetCleanupEnv` in Python/Pandas with baseline issue detection, deterministic approval checks, an automated quality grader, and a React + Zustand live log observer.',
    workflowSteps: [
      'Select a benchmark task (`easy`, `medium`, `hard`) or upload a custom CSV.',
      'Environment computes baseline missing, duplicate, and inconsistent cell counts (injecting synthetic dirt if a dataset is already clean).',
      'LLM Agent or Heuristic Agent proposes cleaning actions through `POST /step`.',
      'High-impact actions trigger human approval gates while Pandas grader scores quality improvements and broadcasts live logs via WebSocket.',
    ],
    components: [
      {
        name: 'SpreadsheetCleanupEnv (`env.py`)',
        responsibility: 'Implements `reset()`, `step()`, `state()`, issue counting, and approval enforcement.',
        tech: 'Python, Pandas, OpenEnv Core',
      },
      {
        name: 'FastAPI & WebSocket Server (`app.py`)',
        responsibility: 'Serves HTTP environment APIs, CSV uploads, and broadcasts live WebSocket step logs.',
        tech: 'FastAPI, Uvicorn, WebSockets, Pydantic',
      },
      {
        name: 'React Observability Dashboard',
        responsibility: 'Three-panel workspace showing dataset preview, live WebSocket logs, and evaluation results modal.',
        tech: 'React, TypeScript, Vite, Zustand',
      },
    ],
    technologies: ['Python', 'FastAPI', 'OpenEnv Core', 'Pandas', 'WebSockets', 'React', 'TypeScript', 'Docker'],
    aiImplementation:
      'Dynamically selects `LLMAgent` when OpenAI/HF credentials exist or falls back cleanly to a deterministic `HeuristicAgent` for reproducible offline grading.',
    apiIntegrations: ['OpenEnv Core HTTP Contract', 'OpenAI / HF Inference Compatible Endpoints'],
    contributions: [
      'Built the OpenEnv RL environment engine, automated Pandas data-quality grader, FastAPI WebSocket bridge, and React inspection dashboard.',
    ],
    challenges: [
      'Ensuring deterministic grading across custom CSV uploads—solved by injecting reproducible baseline issues when clean datasets are uploaded.',
    ],
    githubUrl: 'https://github.com/Davanahs/openenv-spreadsheet-cleanup',
    screenshotUrl: '/images/projects/openenv-logs.png',
    screenshotCaption: 'OpenEnv live WebSocket execution & grading logs',
    blueprintNodes: [
      { id: 'csv', label: 'CSV / Task Reset', sublabel: 'Easy · Medium · Hard · Custom Upload', layer: 'input', tech: 'Pandas' },
      { id: 'env', label: 'OpenEnv Loop Engine', sublabel: 'reset() · step() · state() + Approval Gate', layer: 'engine', tech: 'openenv-core' },
      { id: 'agt', label: 'LLM / Heuristic Agent', sublabel: 'Credential-Aware Agent Switcher', layer: 'router', tech: 'inference.py' },
      { id: 'ws', label: 'FastAPI + WebSocket', sublabel: 'Live Logs & Quality Score Grader', layer: 'output', tech: 'React UI' },
    ],
    blueprintEdges: [
      { from: 'csv', to: 'env', label: 'Baseline Issues' },
      { from: 'env', to: 'agt', label: 'Observation' },
      { from: 'agt', to: 'env', label: 'Action' },
      { from: 'env', to: 'ws', label: 'Step + Score' },
    ],
  },
  {
    id: 'finnexpense',
    title: 'FinnExpense',
    tagline: 'Cross-Platform Angular 20 & Ionic 8 Fintech Expense Tracker with Capacitor Android',
    role: 'App Collaborator',
    category: 'Full-Stack & Mobile',
    visualTreatment: 'interface',
    shortDescription:
      'Cross-platform PWA and Android expense tracker featuring Angular 20 standalone architecture, Ionic 8 UI, Capacitor MLKit barcode scanning, custom `UpiPlugin.java`, and Chart.js cashflow analytics.',
    overview:
      'FinnExpense pairs a sleek dark-mode mobile-first UX with Angular 20 standalone components, Ionic 8, and Capacitor 8 native Android integration. Users onboard fixed monthly costs, log daily transactions, and visualize spending trends with Chart.js.',
    problem:
      'Users need a fast, low-friction mobile expense logger that calculates live remaining salary/budget immediately without waiting for heavy cloud sync.',
    solution:
      'Built on Angular 20 standalone pages (`/splash`, `/onboarding`, `/tabs/dashboard`, `/tabs/analytics`, `/add-transaction`) backed by Ionic Storage, Chart.js, Anime.js animations, and Capacitor Android native plugins.',
    workflowSteps: [
      'User completes onboarding by entering monthly salary and fixed recurring bills.',
      'Dashboard computes real-time balance and recent cashflow cards.',
      'Transactions are logged via quick entry or Capacitor native bridges (`UpiPlugin.java`, MLKit barcode scanning).',
      'Analytics tab renders interactive multi-dataset Chart.js graphs and horizontal category bars.',
    ],
    components: [
      {
        name: 'Angular 20 Standalone UI',
        responsibility: 'Modular standalone pages with Anime.js micro-interactions and Ionic 8 components.',
        tech: 'Angular 20, Ionic 8, TypeScript, Anime.js',
      },
      {
        name: 'Capacitor Android Native Layer',
        responsibility: 'Compiles PWA to Android with MLKit barcode scanning and custom `UpiPlugin.java`.',
        tech: 'Capacitor 8, Java (Android)',
      },
      {
        name: 'Analytics & Storage',
        responsibility: 'Local persistent expense ledger with Chart.js cashflow visualizations.',
        tech: 'Chart.js 4, Ionic Storage',
      },
    ],
    technologies: ['Angular 20', 'Ionic 8', 'Capacitor 8', 'TypeScript', 'Chart.js', 'Anime.js', 'Android Java'],
    apiIntegrations: ['Capacitor MLKit Barcode Scanner', 'Custom Android `UpiPlugin.java`'],
    contributions: [
      'Collaborated on the expense tracking workflows where users enter salary, log daily spending, and inspect real-time balance/analytics updates.',
    ],
    challenges: [
      'Bridging modern Angular 20 standalone routing seamlessly with native Android Capacitor plugins.',
    ],
    githubUrl: 'https://github.com/Chinmaygouda/expense_tracker',
    blueprintNodes: [
      { id: 'ui', label: 'Angular 20 + Ionic 8', sublabel: 'Standalone Pages · Anime.js Motion', layer: 'input', tech: 'PWA / Mobile' },
      { id: 'cap', label: 'Capacitor 8 Native Bridge', sublabel: 'MLKit Barcode · UpiPlugin.java', layer: 'gateway', tech: 'Android' },
      { id: 'st', label: 'Ionic Storage Ledger', sublabel: 'Salary · Fixed Costs · Transactions', layer: 'storage', tech: 'Local DB' },
      { id: 'ch', label: 'Chart.js Analytics', sublabel: 'Cashflow Graphs & Category Bars', layer: 'output', tech: 'Dashboard' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'st', label: 'Log Expense' },
      { from: 'cap', to: 'ui', label: 'Native Intent' },
      { from: 'st', to: 'ch', label: 'Live Totals' },
    ],
  },
  {
    id: 'visionsheet',
    title: 'VisionSheet',
    tagline: 'Gemini 1.5 Flash Image-to-Excel Converter with Flask Proxy & Rate Limiter',
    role: 'Cloud-Wrapped AI Deployment (Forked Repo)',
    category: 'AI & Multi-Agent',
    visualTreatment: 'pipeline',
    shortDescription:
      'Turns photos of handwritten notes, receipts, and tables into formatted Excel spreadsheets via a Flask Gemini 1.5 Flash proxy with IP rate limiting (5 req/day).',
    overview:
      'VisionSheet converts messy tabular photographs into structured JSON and downloadable styled `.xlsx` workbooks. Forked and deployed to Vercel (`https://visionsheet.vercel.app`) with a Flask backend proxy protecting the `GOOGLE_API_KEY`.',
    problem:
      'Calling vision models directly from browser clients leaks API keys and exposes endpoints to unlimited quota abuse.',
    solution:
      'Routes image uploads through a Flask `/convert` proxy that auto-selects Gemini Flash, enforces a 5 requests/day/IP limiter, and returns clean tabular JSON for Excel export.',
    workflowSteps: [
      'User uploads one or more table/receipt images in the React/TypeScript frontend.',
      'Flask `/convert` checks per-IP daily quota (5/day) before forwarding image bytes.',
      'Gemini 1.5 Flash extracts `headers`, `rows`, and a 1-sentence summary in strict JSON.',
      'Frontend merges or appends tables into styled Excel output.',
    ],
    components: [
      {
        name: 'Flask AI Proxy (`app.py`)',
        responsibility: 'IP rate limiting, PIL image loading, Gemini Flash auto-selection, and static SPA serving.',
        tech: 'Python, Flask, Pillow, google-generativeai',
      },
      {
        name: 'React/TS Vision Frontend',
        responsibility: 'Batch upload UI, smart table merging, and Excel export.',
        tech: 'React, TypeScript, Vite, Tailwind CSS',
      },
    ],
    technologies: ['Python', 'Flask', 'React', 'TypeScript', 'Gemini 1.5 Flash', 'Docker', 'Vercel'],
    aiImplementation:
      'Prompts Gemini 1.5 Flash with strict JSON schema instructions preserving empty cells (`""`) for accurate Excel alignment.',
    apiIntegrations: ['Google Gemini 1.5 Flash API'],
    contributions: [
      'Maintained forked cloud-wrapped deployment configuration (`Dockerfile`, `gunicorn.conf.py`, Vercel frontend).',
    ],
    challenges: [
      'Preventing API key exposure and abuse on public demos via server-side Flask proxying and IP quota enforcement.',
    ],
    githubUrl: 'https://github.com/Davanahs/VisionSheet',
    liveUrl: 'https://visionsheet.vercel.app',
    screenshotUrl: '/images/projects/visionsheet.png',
    screenshotCaption: 'VisionSheet UI preview',
    blueprintNodes: [
      { id: 'fe', label: 'React / TS Frontend', sublabel: 'Multi-Image Upload & Excel Export', layer: 'input', tech: 'Vercel' },
      { id: 'fl', label: 'Flask Proxy + Limiter', sublabel: '/convert · 5 Req/Day/IP Guard', layer: 'gateway', tech: 'Python Flask' },
      { id: 'ai', label: 'Gemini 1.5 Flash', sublabel: 'Multimodal Table JSON Extraction', layer: 'engine', tech: 'Vision LLM' },
      { id: 'xl', label: 'Styled .XLSX Output', sublabel: 'Vertical/Horizontal Table Merge', layer: 'output', tech: 'Excel' },
    ],
    blueprintEdges: [
      { from: 'fe', to: 'fl', label: 'Multipart Image' },
      { from: 'fl', to: 'ai', label: 'Vision Prompt' },
      { from: 'ai', to: 'xl', label: 'Headers + Rows' },
    ],
  },
  {
    id: 'pothole-detection',
    title: 'Pothole Detection Benchmark',
    tagline: 'Empirical YOLOv12 (5 Variants) vs. ResNet50 Computer Vision Evaluation',
    role: 'ML & Computer Vision Researcher',
    category: 'Computer Vision & RL',
    visualTreatment: 'pipeline',
    shortDescription:
      'Trained and benchmarked five YOLOv12 model variants against an independently trained ResNet50 baseline on Roboflow-prepared Kaggle road-damage datasets (identifying YOLOv12-L as top performer).',
    overview:
      'A comparative computer vision study documented across all engineering resumes: preparing Kaggle road pothole datasets in Roboflow, training five architectural scales of YOLOv12, and evaluating detection performance against an independent ResNet50 model.',
    problem:
      'Selecting an object detection backbone for road-surface hazard detection requires empirical benchmarking across model sizes rather than assuming the largest or default architecture wins.',
    solution:
      'Standardized dataset preparation in Roboflow, ran controlled training across 5 YOLOv12 variants in Google Colab, trained ResNet50 independently for comparison, and identified YOLOv12-L as the highest-performing variant.',
    workflowSteps: [
      'Curate and annotate Kaggle pothole imagery using Roboflow preprocessing pipelines.',
      'Train and evaluate five distinct YOLOv12 model scale variants under matched dataset splits.',
      'Train ResNet50 independently as a non-YOLO comparative baseline.',
      'Compare detection accuracy and performance across all variants, confirming YOLOv12-L as best.',
    ],
    components: [
      {
        name: 'Roboflow Dataset Pipeline',
        responsibility: 'Bounding-box formatting, augmentation, and Kaggle dataset preparation.',
        tech: 'Roboflow, Kaggle',
      },
      {
        name: 'YOLOv12 5-Variant Benchmark',
        responsibility: 'Multi-scale training & evaluation identifying YOLOv12-L as top performer.',
        tech: 'YOLOv12, Google Colab',
      },
      {
        name: 'ResNet50 Comparative Baseline',
        responsibility: 'Independent training and cross-architecture evaluation.',
        tech: 'ResNet50, Computer Vision',
      },
    ],
    technologies: ['Python', 'YOLOv12', 'ResNet50', 'Roboflow', 'Kaggle', 'Google Colab', 'Computer Vision'],
    aiImplementation:
      'Systematic multi-variant object detection benchmarking (YOLOv12 family vs. ResNet50) on curated road-hazard imagery.',
    apiIntegrations: ['Roboflow Dataset Exports', 'Kaggle Datasets'],
    contributions: [
      'Prepared the Roboflow-annotated Kaggle datasets, trained and evaluated all five YOLOv12 variants, trained ResNet50 independently, and benchmarked results.',
    ],
    challenges: [
      'Ensuring fair dataset preparation and evaluation parity when comparing single-stage YOLO detectors with ResNet50.',
    ],
    verifiedOutcomes: [
      'Empirically identified YOLOv12-L as the best-performing variant across the five evaluated YOLOv12 scales.',
    ],
    note: 'Colab / Kaggle research project from resume (no public GitHub repository attached).',
    blueprintNodes: [
      { id: 'ds', label: 'Kaggle + Roboflow Data', sublabel: 'Annotated Road Pothole Splits', layer: 'input', tech: 'Roboflow' },
      { id: 'y12', label: '5× YOLOv12 Variants', sublabel: 'Multi-Scale Detector Training', layer: 'engine', tech: 'Colab GPU' },
      { id: 'res', label: 'ResNet50 Baseline', sublabel: 'Independent Comparative Training', layer: 'router', tech: 'CNN' },
      { id: 'ev', label: 'Comparative Evaluation', sublabel: 'YOLOv12-L Identified as Best', layer: 'output', tech: 'Benchmark' },
    ],
    blueprintEdges: [
      { from: 'ds', to: 'y12', label: 'Train Splits' },
      { from: 'ds', to: 'res', label: 'Train Splits' },
      { from: 'y12', to: 'ev', label: 'Metrics' },
      { from: 'res', to: 'ev', label: 'Baseline' },
    ],
  },
];
