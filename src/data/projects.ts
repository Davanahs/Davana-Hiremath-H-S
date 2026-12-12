import { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // SIX PRIMARY PROJECTS
  // =========================================================================
  {
    id: 'healthbridge',
    title: 'HealthBridge',
    tagline: 'AI Medical Record Management Platform with OCR & Consent Control',
    role: 'Backend & AI Pipeline Contributor',
    category: 'Healthcare & Security',
    visualTreatment: 'architecture',
    featured: true,
    priority: 'primary',
    shortDescription:
      'Collaborative medical record platform with role-based access for patients, doctors, and caretakers, PaddleOCR + Groq record summarization, AES-256 encryption in PostgreSQL, and Docker setup.',
    overview:
      'HealthBridge helps patients organize prescriptions and medical reports and share them safely with doctors and caretakers. Uploaded scans are processed using PaddleOCR and Groq LLM summarization, verified by the patient, and stored encrypted in PostgreSQL.',
    problem:
      'Physical prescriptions and medical reports are often scattered across clinics, making it difficult for patients, doctors, and caretakers to view accurate summaries while keeping sensitive medical records protected.',
    solution:
      'The team built a React frontend connected to an Express API gateway and a Python FastAPI + PaddleOCR + Groq microservice, backed by PostgreSQL in Docker with encrypted record storage and fallback persistence.',
    workflowSteps: [
      'Patient uploads a prescription or medical document (image or PDF) from the React interface.',
      'The Express API gateway forwards the uploaded file to the FastAPI AI/OCR service.',
      'PaddleOCR extracts text from the document and the Groq API formats raw text into structured clinical summaries.',
      'The patient reviews and confirms the extracted details before saving.',
      'Records are stored in PostgreSQL with AES-256 encryption rather than plaintext.',
      'Doctors and caretakers access shared records using JWT authentication and time-bound, consent-based permissions.',
    ],
    components: [
      {
        name: 'React + TypeScript Frontend',
        responsibility: 'Separate views for patients, doctors, and caretakers to upload documents, grant consent, and read summaries.',
        tech: 'React, TypeScript, Vite, Tailwind CSS',
      },
      {
        name: 'Express API Gateway',
        responsibility: 'Handles JWT authentication, role-based access control, time-bound consent checks, and AES-256 record encryption.',
        tech: 'Node.js, Express, TypeScript',
      },
      {
        name: 'FastAPI OCR & LLM Service',
        responsibility: 'Runs PaddleOCR text extraction and uses the Groq API for formatting and medical record summarization.',
        tech: 'Python, FastAPI, PaddleOCR, Groq API',
      },
      {
        name: 'PostgreSQL Database (Docker)',
        responsibility: 'Stores user roles, consent grants, audit logs, and encrypted medical records.',
        tech: 'PostgreSQL, Docker',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'Next.js / Vite',
      'PostgreSQL (Neon / Docker)',
      'PaddleOCR',
      'Groq API',
      'JWT',
      'AES-256 Encryption',
      'Docker',
    ],
    aiImplementation:
      'Uses PaddleOCR to extract text from uploaded medical documents and the Groq API to structure and summarize clinical details for easier review.',
    apiIntegrations: [
      'Groq API (Summarization & Entity Formatting)',
      'Swagger / OpenAPI Documentation',
    ],
    contributions: [
      'Built role-based access control for patients, doctors, and caretakers using JWT authentication with time-bound, consent-based record access.',
      'Implemented the OCR pipeline where PaddleOCR extracts text from uploaded records and the Groq API formats and generates summaries.',
      'Stored records in PostgreSQL with AES-256 encryption and containerized the application with Docker.',
    ],
    challenges: [
      'Coordinating two-step patient confirmation before persisting OCR-extracted data.',
      'Ensuring sensitive record text is encrypted in storage and only decrypted for authorized, non-expired consent grants.',
    ],
    githubUrl: 'https://github.com/Krithi-162/HealthBridge1/tree/app',
    blueprintNodes: [
      { id: 'ui', label: 'Patient / Doctor / Caretaker UI', sublabel: 'React + TypeScript Interface', layer: 'input', tech: 'Frontend' },
      { id: 'gw', label: 'Express API Gateway', sublabel: 'JWT Auth · Consent Rules · AES-256', layer: 'gateway', tech: 'RBAC' },
      { id: 'ocr', label: 'FastAPI AI Service', sublabel: 'PaddleOCR + Groq Summarization', layer: 'engine', tech: 'Python' },
      { id: 'pg', label: 'PostgreSQL (Docker)', sublabel: 'Encrypted Medical Records & Consents', layer: 'storage', tech: 'Database' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'gw', label: 'REST + JWT' },
      { from: 'gw', to: 'ocr', label: 'Document Scan' },
      { from: 'gw', to: 'pg', label: 'Encrypted Save' },
    ],
  },
  {
    id: 'multi-agent-os',
    title: 'Multi-Agent Workflow OS',
    tagline: 'Anvil 2026 Hackathon Project: DAG Task Scheduling & Multi-Provider LLM Routing',
    role: 'Hackathon Team Developer (Anvil 2026)',
    category: 'AI & Multi-Agent',
    visualTreatment: 'architecture',
    featured: false,
    priority: 'secondary',
    shortDescription:
      'Built for the Anvil 2026 hackathon (Omium Sponsored Track), decomposing prompts into dependency-aware task graphs, running independent subtasks in parallel, routing across LLM providers with fallback, and streaming SSE progress.',
    overview:
      'Developed during the Anvil 2026 hackathon, Multi-Agent Workflow OS breaks a user prompt into subtasks with dependencies, schedules independent tasks in parallel using DAG-based execution, routes calls across multiple LLM providers with automatic fallback, and streams live status updates to a ReactFlow dashboard.',
    problem:
      'Relying on a single LLM provider causes failures when rate limits or outages occur, while single-threaded agent chains run slowly and hide intermediate steps.',
    solution:
      'Built a FastAPI backend with a planner agent, DAG-based task scheduling and parallel execution, a multi-provider LLM router (Groq, NVIDIA, Gemini, OpenRouter, OpenAI, Anthropic), Neon PostgreSQL storage, SSE streaming, and a Next.js + ReactFlow UI.',
    workflowSteps: [
      'User submits a prompt through the Next.js dashboard (or triggers a workflow via webhook).',
      'The Planner Agent breaks the request into subtasks with dependency links (`depends_on`).',
      'The execution engine uses DAG-based task scheduling and parallel execution to run independent tasks concurrently.',
      'The LLM Router selects a provider per task and falls back to another provider if a request fails or hits rate limits.',
      'Server-Sent Events (SSE) stream live task states (`planning`, `running`, `completed`, `failed`) to the ReactFlow graph.',
      'The Result Merger combines subtask outputs into a final response while saving workflow history in Neon PostgreSQL.',
    ],
    components: [
      {
        name: 'Planner Agent (`planner.py`)',
        responsibility: 'Converts a prompt into structured subtasks with dependency lists and retries malformed JSON responses.',
        tech: 'FastAPI, Asyncpg, JSON Parsing',
      },
      {
        name: 'DAG Execution Engine (`executor.py`)',
        responsibility: 'Performs DAG-based task scheduling and parallel execution via Python asyncio.',
        tech: 'Python asyncio, Omium Tracing',
      },
      {
        name: 'Cascading LLM Router (`llm_router.py`)',
        responsibility: 'Exposes multiple LLM providers behind one interface with task-aware routing and automatic fallback.',
        tech: 'httpx AsyncClient, Groq, Gemini, NVIDIA, OpenRouter',
      },
      {
        name: 'Next.js + ReactFlow Dashboard',
        responsibility: 'Displays live workflow graphs, execution logs, and final results over SSE.',
        tech: 'Next.js, TypeScript, ReactFlow, Zustand',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'ReactFlow',
      'PostgreSQL (Neon)',
      'SSE',
      'Groq',
      'Gemini',
      'OpenRouter',
      'NVIDIA',
    ],
    aiImplementation:
      'Routes requests across multiple LLM providers based on task type and query needs, with automatic provider fallback and parallel subtask execution.',
    apiIntegrations: [
      'Groq API',
      'Google Gemini API',
      'NVIDIA & OpenRouter APIs',
      'Omium Tracing SDK',
    ],
    contributions: [
      'Worked on the FastAPI routing and backend orchestration logic connecting multiple LLM providers behind a unified interface.',
      'Implemented automatic fallback across providers so workflows continue when one provider fails or hits rate limits.',
      'Collaborated on the hackathon build including Neon PostgreSQL persistence, SSE streaming, and Omium trace integration.',
    ],
    challenges: [
      'Handling inconsistent response formats across different LLM provider APIs behind one unified interface.',
      'Recovering cleanly when the planner returns invalid JSON before starting task execution.',
    ],
    note: 'Hackathon project built for Anvil 2026 (Problem 03 — Omium Sponsored Track).',
    githubUrl: 'https://github.com/Davanahs/Multi-agent',
    blueprintNodes: [
      { id: 'ui', label: 'Next.js + ReactFlow UI', sublabel: 'Prompt Input & Live DAG Graph', layer: 'input', tech: 'SSE Client' },
      { id: 'plan', label: 'Planner Agent', sublabel: 'Prompt → Subtasks + Dependencies', layer: 'gateway', tech: 'FastAPI' },
      { id: 'wave', label: 'DAG Task Scheduler', sublabel: 'Dependency-Aware Parallel Execution', layer: 'engine', tech: 'asyncio' },
      { id: 'route', label: 'Multi-AI LLM Router', sublabel: 'Provider Selection + Auto Fallback', layer: 'router', tech: 'Multi-LLM' },
      { id: 'obs', label: 'Neon PostgreSQL + Omium', sublabel: 'History & Step Tracing', layer: 'storage', tech: 'Database' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'plan', label: 'Goal Prompt' },
      { from: 'plan', to: 'wave', label: 'Task DAG' },
      { from: 'wave', to: 'route', label: 'Parallel Calls' },
      { from: 'route', to: 'obs', label: 'Logs + Output' },
      { from: 'wave', to: 'ui', label: 'SSE Stream' },
    ],
  },
  {
    id: 'clipforge',
    title: 'ClipForge',
    tagline: 'YouTube Clip Automation Tool (Team of Two)',
    role: 'Backend & Caption Pipeline Developer (Team of Two)',
    category: 'Video & Audio AI',
    visualTreatment: 'pipeline',
    featured: true,
    priority: 'primary',
    shortDescription:
      'Team-of-two application where users paste a YouTube URL to generate short vertical clips, add LLM-generated captions, and publish to a connected YouTube channel.',
    overview:
      'ClipForge is an automated short-form video repurposing tool built in a team of two. It takes long-form video sources, extracts and reframes vertical clips, generates captions using LLMs, and automates publishing workflows to connected YouTube channels.',
    problem:
      'Manually downloading long videos, finding engaging segments, cropping vertical frames, writing captions, and uploading Shorts takes hours of repetitive editing.',
    solution:
      'Built a Next.js + FastAPI + Celery + Redis + PostgreSQL pipeline with FFmpeg video processing, Whisper transcription, Groq/OpenRouter caption generation, and YouTube API integration.',
    workflowSteps: [
      'User pastes a YouTube URL or uploads source video into the studio interface.',
      'Backend downloads/validates the video and queues processing tasks in Celery + Redis.',
      'Whisper extracts speech timestamps while LLMs (Groq / OpenRouter) assist with segment scoring and captions.',
      'FFmpeg renders vertical 9:16 clips and combines channel branding/outros.',
      'Approved clips can be published to the user’s connected YouTube channel via OAuth.',
    ],
    components: [
      {
        name: 'FastAPI Backend & Database',
        responsibility: 'API endpoints for videos, clips, jobs, and channels backed by PostgreSQL in Docker.',
        tech: 'Python, FastAPI, SQLAlchemy, PostgreSQL, Docker',
      },
      {
        name: 'Groq & OpenRouter Caption Workflow',
        responsibility: 'Generates and formats captions for short clips (reusing caption logic from AI Caption Generator).',
        tech: 'Groq, OpenRouter, Whisper',
      },
      {
        name: 'Worker Queue & Video Processing',
        responsibility: 'Background Celery + Redis task execution, FFmpeg rendering, and YouTube API publishing.',
        tech: 'Celery, Redis, FFmpeg, YouTube Data API',
      },
      {
        name: 'Next.js Studio Interface',
        responsibility: 'Multi-studio dashboard for clipping, gaming layouts, podcasts, uploads, and publishing.',
        tech: 'Next.js, React, TypeScript, Tailwind CSS',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'Next.js',
      'React',
      'Celery',
      'Redis',
      'FFmpeg',
      'Groq',
      'OpenRouter',
      'YouTube API',
    ],
    aiImplementation:
      'Combines Whisper speech-to-text with Groq and OpenRouter LLMs to generate captions and identify highlight segments.',
    apiIntegrations: [
      'YouTube Data API (OAuth)',
      'Groq & OpenRouter LLM APIs',
    ],
    contributions: [
      'Developed the FastAPI backend and connected Groq and OpenRouter LLMs for generating clip captions.',
      'Set up and used a PostgreSQL database running in Docker for storing application data.',
      'Reused caption generation ideas from the standalone AI Caption Generator project.',
    ],
    challenges: [
      'Coordinating background video processing jobs cleanly between FastAPI, Celery workers, and PostgreSQL in Docker.',
      'Ensuring generated clips and captions stay aligned with YouTube upload requirements.',
    ],
    githubUrl: 'https://github.com/Chinmaygouda/AutomationPipeline',
    blueprintNodes: [
      { id: 'st', label: 'Next.js Studio UI', sublabel: 'YouTube URL / Video Upload', layer: 'input', tech: 'Next.js' },
      { id: 'api', label: 'FastAPI Backend', sublabel: 'Job Routes & PostgreSQL (Docker)', layer: 'gateway', tech: 'FastAPI' },
      { id: 'wk', label: 'Celery + Redis Workers', sublabel: 'Whisper + Groq/OpenRouter Captions', layer: 'engine', tech: 'Async Queue' },
      { id: 'ff', label: 'FFmpeg Renderer', sublabel: 'Vertical Clip Formatting', layer: 'router', tech: 'FFmpeg' },
      { id: 'yt', label: 'YouTube API Publisher', sublabel: 'Connected Channel Upload', layer: 'output', tech: 'YouTube OAuth' },
    ],
    blueprintEdges: [
      { from: 'st', to: 'api', label: 'Video URL' },
      { from: 'api', to: 'wk', label: 'Dispatch Task' },
      { from: 'wk', to: 'ff', label: 'Clip & Captions' },
      { from: 'ff', to: 'yt', label: 'Publish' },
    ],
  },
  {
    id: 'traveloop',
    title: 'Traveloop — AI Travel Planner',
    tagline: 'AI Travel Planner & Journey Journal (In Development · Odoo Hackathon Origin)',
    role: 'Independent Project Developer (Odoo Hackathon Origin)',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    featured: true,
    priority: 'primary',
    shortDescription:
      'AI-powered travel planning platform originating in an Odoo hackathon context and worked on independently to generate personalized itineraries from destination, dates, duration, budget, and preferences. Still under development with future improvements planned.',
    overview:
      'Traveloop is an AI-assisted travel planning and journey journal application. Originally started in an Odoo hackathon context, I have also worked on it independently and plan to continue developing and improving its itinerary, budgeting, and travel journal capabilities.',
    problem:
      'Organizing a multi-day trip usually means bouncing between scattered travel notes, budget estimates, maps, and packing checklists.',
    solution:
      'Built with a Next.js frontend and FastAPI backend using Google Gemini 2.5 Flash to generate day-wise itineraries, budget allocations, packing checklists, and structured trip records stored via SQLAlchemy.',
    workflowSteps: [
      'User enters destination, travel dates, duration, budget, and preferences.',
      'FastAPI backend forwards the trip context to Google Gemini 2.5 Flash.',
      'Generated day-wise itinerary, budget split, and packing list are validated as structured JSON.',
      'Trips and stops are saved via SQLAlchemy for itinerary viewing, map display, expense logging, and future journal features.',
    ],
    components: [
      {
        name: 'Next.js Frontend',
        responsibility: 'Trip planning interface, Leaflet map views, expense tracking, and journey journal UI.',
        tech: 'Next.js, TypeScript, Tailwind CSS, Framer Motion, Leaflet.js',
      },
      {
        name: 'FastAPI Backend',
        responsibility: 'Handles authentication, trips, stops, expenses, checklists, journals, and public share routes.',
        tech: 'Python, FastAPI, SQLAlchemy, JWT',
      },
      {
        name: 'Gemini AI Integration',
        responsibility: 'Generates personalized itineraries, estimated costs, and packing checklists.',
        tech: 'Google Gemini 2.5 Flash',
      },
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'FastAPI',
      'Google Gemini',
      'SQLAlchemy',
      'Tailwind CSS',
      'Framer Motion',
      'Leaflet.js',
    ],
    aiImplementation:
      'Uses Google Gemini 2.5 Flash to generate personalized day-by-day schedules, cost estimates, and destination-aware packing lists.',
    apiIntegrations: ['Google Gemini API', 'Leaflet.js Maps'],
    contributions: [
      'Independently developed and worked on Traveloop’s AI itinerary generation workflow from destination, dates, duration, and preferences.',
      'Worked on connecting the FastAPI backend and frontend trip-planning experience, with plans to continue developing and improving Traveloop.',
    ],
    challenges: [
      'Keeping AI-generated itinerary JSON consistent so day schedules and stop details render cleanly in the UI.',
      'Balancing active development of planned digital travel journal and map features while keeping core itinerary generation working cleanly.',
    ],
    note: 'Originated in an Odoo hackathon context; still under active development with future improvements planned.',
    githubUrl: 'https://github.com/Chinmaygouda/odoo',
    blueprintNodes: [
      { id: 'in', label: 'Trip Preferences UI', sublabel: 'Destination · Dates · Budget', layer: 'input', tech: 'Next.js' },
      { id: 'ctx', label: 'FastAPI Routers', sublabel: 'Auth · Trips · Stops · Journal', layer: 'gateway', tech: 'FastAPI' },
      { id: 'gem', label: 'Gemini 2.5 Flash', sublabel: 'Itinerary & Packing Synthesis', layer: 'engine', tech: 'Gemini API' },
      { id: 'val', label: 'SQLAlchemy Storage', sublabel: 'Trips, Expenses & Share Links', layer: 'output', tech: 'Database' },
    ],
    blueprintEdges: [
      { from: 'in', to: 'ctx', label: 'Trip Inputs' },
      { from: 'ctx', to: 'gem', label: 'Prompt Context' },
      { from: 'gem', to: 'val', label: 'Structured Plan' },
    ],
  },
  {
    id: 'aura-video-studio',
    title: 'Aura AI Creative Video Studio',
    tagline: 'Prompt-Driven Short-Form Video Editing Workspace with FFmpeg & Whisper',
    role: 'Project Creator & Developer',
    category: 'Video & Audio AI',
    visualTreatment: 'pipeline',
    featured: true,
    priority: 'primary',
    shortDescription:
      'Prompt-based video editing tool using FastAPI, Groq Whisper transcription, Gemini/OpenRouter AI cue planning, and FFmpeg rendering for multi-aspect short-form reels.',
    overview:
      'Aura explores how natural-language prompts and uploaded assets (photos, audio, logos) can be combined with automated speech transcription and FFmpeg filtergraphs to generate stylized short-form videos.',
    problem:
      'Editing short-form videos with captions, overlays, sound effects, and different aspect ratios (`9:16`, `16:9`, `1:1`) manually in desktop editors takes significant time.',
    solution:
      'Built a FastAPI server, CLI tool, and browser workspace that transcribes spoken footage with Groq Whisper, generates an Edit Decision List (EDL) via Gemini/OpenRouter (with local fallback), and renders final MP4s using FFmpeg.',
    workflowSteps: [
      'Upload raw video footage and optional photos, audio tracks, or logos in the web workspace.',
      'Extract audio and transcribe word-level timestamps using Groq Whisper (with local Whisper fallback).',
      'AI Director generates a Pydantic-validated Edit Decision List (EDL) from the prompt and transcript.',
      'FFmpeg renders the edited video with ASS subtitles, overlays, sound effects, and loudness normalization.',
    ],
    components: [
      {
        name: 'Browser Studio Workspace',
        responsibility: 'Three-panel web interface for managing assets, previewing edits, and scrubbing timeline tracks.',
        tech: 'HTML5, CSS3, JavaScript, Web Audio API',
      },
      {
        name: 'AI Director Pipeline',
        responsibility: 'Generates structured EDL cues using Gemini, OpenRouter, or a local keyword fallback.',
        tech: 'Python, FastAPI, Pydantic, Gemini, OpenRouter',
      },
      {
        name: 'FFmpeg Render Pipeline',
        responsibility: 'Applies aspect-ratio framing, ASS subtitle overlays, and stereo audio mixing.',
        tech: 'FFmpeg, OpenCV, Groq Whisper',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'FFmpeg',
      'Groq Whisper',
      'Google Gemini',
      'OpenRouter',
      'OpenCV',
      'JavaScript',
      'Docker',
    ],
    aiImplementation:
      'Uses Groq Whisper for word-level transcription and Gemini/OpenRouter LLMs (with a local semantic fallback) to convert prompts into structured edit timelines.',
    apiIntegrations: [
      'Groq Whisper API',
      'Google Gemini API',
      'OpenRouter API',
    ],
    contributions: [
      'Built the FastAPI backend, EDL workflow, provider integration chain, FFmpeg rendering scripts, and web studio interface.',
    ],
    challenges: [
      'Keeping per-video assets and timeline state cleanly isolated when switching projects.',
      'Providing a local fallback path when external LLM API keys are unavailable or rate-limited.',
    ],
    githubUrl: 'https://github.com/Davanahs/Vedio_Editing',
    screenshotUrl: '/images/projects/aura-studio.png',
    screenshotCaption: 'Aura AI Creative Video Studio web workspace',
    blueprintNodes: [
      { id: 'daw', label: 'Web Studio Workspace', sublabel: 'Assets · Preview · Prompt Bar', layer: 'input', tech: 'Web UI' },
      { id: 'ana', label: 'Audio & Whisper STT', sublabel: 'Word Timestamps Extraction', layer: 'gateway', tech: 'Groq Whisper' },
      { id: 'dir', label: 'AI Director Chain', sublabel: 'Gemini → OpenRouter → Local Fallback', layer: 'router', tech: 'Pydantic EDL' },
      { id: 'ren', label: 'FFmpeg Renderer', sublabel: 'ASS Subtitles · Audio Mix · Export', layer: 'output', tech: 'FFmpeg' },
    ],
    blueprintEdges: [
      { from: 'daw', to: 'ana', label: 'Video + Prompt' },
      { from: 'ana', to: 'dir', label: 'Transcript' },
      { from: 'dir', to: 'ren', label: 'Edit List' },
    ],
  },
  {
    id: 'caption-engine',
    title: 'AI Caption Generator',
    tagline: 'Text, Audio & Video Caption Generation, Scaling & Canvas Styling Tool',
    role: 'Creator & Developer',
    category: 'Video & Audio AI',
    visualTreatment: 'pipeline',
    featured: false,
    priority: 'primary',
    inProgressFeature:
      'Upcoming capability: Behind-the-person caption positioning (distinguishing the person from the background) is currently under development.',
    shortDescription:
      'An AI-powered caption generation and styling tool supporting text, audio and video inputs. It allows users to generate and segment captions, customize their size and presentation, and preview animated word highlighting. A person-aware caption positioning feature is currently under development.',
    overview:
      'Built as a standalone caption generator and visual styling tool (with ideas later reused in ClipForge), this application accepts raw script text, audio files, or video uploads. It transcribes speech using Groq Whisper (with FFmpeg audio extraction for video), segments blocks, lets users adjust caption scale (0.5x–2.0x) and style presets, previews animated word highlighting on HTML5 Canvas, and exports JSON/PNG frames.',
    problem:
      'Standard subtitle tools generate static text without adjustable visual styling, word-level animation previews, or customizable caption layout controls.',
    solution:
      'Built a Node/Express backend with FFmpeg audio extraction and Groq Whisper transcription, paired with modular JavaScript text normalization/segmentation, HTML5 Canvas rendering, style presets, and export tools.',
    workflowSteps: [
      'User chooses Text Input, Audio Upload (MP3/WAV/M4A/OGG), or Video Upload (MP4/MOV/WEBM/MKV).',
      'For video uploads, the Express backend extracts a 16kHz mono WAV track via FFmpeg; Groq Whisper transcribes audio with word-level timestamps.',
      'JavaScript normalizer and segmenter split words into timed caption blocks (`Max Words Per Block` 2–6 and WPM controls).',
      'Users customize style presets, caption scale (`0.5x–2.0x`), safe zones, and inline block text on an interactive HTML5 Canvas preview with animated word highlighting.',
      'Users can export structured caption JSON or PNG frame snapshots (and an experimental behind-the-person depth positioning mode is currently in progress).',
    ],
    components: [
      {
        name: 'Express Backend & FFmpeg Audio Extractor',
        responsibility: 'Handles audio/video uploads (`multer`), extracts WAV audio from video via FFmpeg, and calls Groq Whisper STT.',
        tech: 'Node.js, Express, Multer, FFmpeg, Groq SDK',
      },
      {
        name: 'Text Normalizer & Segmenter',
        responsibility: 'Normalizes script/transcript text and chunks phrases into timed JSON caption blocks.',
        tech: 'JavaScript',
      },
      {
        name: 'HTML5 Canvas Caption Renderer',
        responsibility: 'Renders stylized captions with animated word highlighting, adjustable scale (`0.5x–2.0x`), and aspect-ratio switching.',
        tech: 'HTML5 Canvas, CSS, JavaScript',
      },
      {
        name: 'Behind-the-Person Positioning (In Progress)',
        responsibility: 'Experimental depth-layer toggle (`@mediapipe/selfie_segmentation` canvas layer) currently under development to position captions behind a subject.',
        tech: 'In Progress · MediaPipe Selfie Segmentation',
      },
    ],
    technologies: [
      'JavaScript',
      'Node.js',
      'Express',
      'HTML5 Canvas',
      'FFmpeg',
      'Groq Whisper',
      'Python',
    ],
    aiImplementation:
      'Uses Groq Whisper (`groq-sdk`) for speech-to-text transcription on audio and video inputs, alongside optional LLM proofreading/director endpoints and an in-progress person-aware caption depth experiment.',
    apiIntegrations: ['Groq Whisper API', 'FFmpeg CLI (Audio Extraction)'],
    contributions: [
      'Built the Express backend endpoints for text segmentation, audio transcription, and FFmpeg-based video audio extraction.',
      'Implemented customizable caption display, element scaling (`0.5x–2.0x`), animated word highlighting on HTML5 Canvas, inline block editing, and JSON/PNG export.',
      'Currently developing an in-progress feature to distinguish the person from the background so captions can appear behind the subject.',
    ],
    challenges: [
      'Keeping canvas word-level highlighting, scaling controls, and audio/video playback scrubbers synchronized smoothly.',
      'Handling background/subject separation cleanly for the in-progress behind-the-person caption positioning feature.',
    ],
    githubUrl: 'https://github.com/Davanahs/caption',
    blueprintNodes: [
      { id: 'in', label: 'Text / Audio / Video Input', sublabel: 'Script · MP3/WAV · MP4/MOV Upload', layer: 'input', tech: 'Web UI' },
      { id: 'ex', label: 'Express + FFmpeg + Groq', sublabel: 'Audio Extraction & Whisper STT', layer: 'gateway', tech: 'Node / FFmpeg' },
      { id: 'seg', label: 'Normalizer & Segmenter', sublabel: 'Timed Blocks & Inline Editor', layer: 'engine', tech: 'JavaScript' },
      { id: 'can', label: 'Canvas Renderer + Scale', sublabel: 'Word Highlighting · Style Presets · Behind-Person (In Progress)', layer: 'router', tech: 'HTML5 Canvas' },
      { id: 'exp', label: 'JSON / PNG / Video Export', sublabel: 'Session JSON & Frame Export', layer: 'output', tech: 'Export' },
    ],
    blueprintEdges: [
      { from: 'in', to: 'ex', label: 'Audio / Video' },
      { from: 'in', to: 'seg', label: 'Script Text' },
      { from: 'ex', to: 'seg', label: 'Timestamps' },
      { from: 'seg', to: 'can', label: 'Blocks + Scale' },
      { from: 'can', to: 'exp', label: 'Export' },
    ],
  },

  // =========================================================================
  // SECONDARY PROJECTS, STUDIES & HACKATHON PROTOTYPES
  // =========================================================================
  {
    id: 'onground-ai',
    title: 'On-Ground.ai Call Centre',
    tagline: 'Hiring Assignment: Sales Callback Triage & Browser Voice AI Prototype',
    role: 'Assignment Developer',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    priority: 'secondary',
    shortDescription:
      'React sales triage dashboard built for an engineering hiring assignment, featuring browser speech recognition, a Groq conversational voice agent ("Avani"), and Twilio call route templates.',
    overview:
      'Developed as an engineering assignment and deployed on Netlify, On-Ground.ai organizes missed callbacks and follow-ups while letting evaluators test an interactive browser voice assistant powered by Groq.',
    problem:
      'Demonstrating a responsive sales callback triage workflow and conversational voice AI in a browser demo without requiring evaluators to configure paid telecom carrier accounts.',
    solution:
      'Built a React 18 + Recharts triage UI backed by Web Speech API + Groq serverless chat endpoints and structured Twilio TwiML API routes.',
    workflowSteps: [
      'Agent opens a lead card from Missed Calls or Scheduled Follow-ups.',
      'Browser SpeechRecognition captures user voice input and sends sanitized context to `/api/ai-chat`.',
      'Groq (`qwen/qwen3.8-27b`) generates short spoken responses played back via SpeechSynthesis.',
      'Call transcript and detected keyword signals are logged in local app state.',
    ],
    components: [
      {
        name: 'Triage Dashboard',
        responsibility: 'Callback queues, calendar view, outcome logging, and Recharts metrics.',
        tech: 'React 18, Vite, Recharts, Vitest',
      },
      {
        name: 'Groq Voice & Twilio Serverless Routes',
        responsibility: 'Input-sanitized `/api/ai-chat` handler and Twilio TwiML route templates.',
        tech: 'JavaScript Serverless APIs, Groq API, Twilio TwiML',
      },
    ],
    technologies: ['React 18', 'Vite', 'Recharts', 'Groq API', 'Web Speech API', 'Twilio TwiML', 'Netlify'],
    aiImplementation:
      'Context-aware conversational prompts sent to Groq with input sanitization and short spoken-sentence formatting.',
    apiIntegrations: ['Groq Chat Completions API', 'Web Speech API', 'Twilio Programmable Voice (Code Routes)'],
    contributions: [
      'Implemented the React triage UI, Groq voice chat handlers, input sanitization, Vitest helper checks, and Netlify deployment.',
    ],
    challenges: [
      'Sanitizing user-editable lead fields before building LLM prompts and keeping spoken responses concise.',
    ],
    githubUrl: 'https://github.com/Davanahs/On-Ground.ai',
    liveUrl: 'https://on-grounai.netlify.app/',
    blueprintNodes: [
      { id: 'ui', label: 'Triage Dashboard & Mic', sublabel: 'React 18 · Web Speech API', layer: 'input', tech: 'Browser' },
      { id: 'san', label: 'Sanitized API Route', sublabel: '/api/ai-chat Input Guard', layer: 'gateway', tech: 'Serverless' },
      { id: 'groq', label: 'Groq Conversational AI', sublabel: 'qwen/qwen3.8-27b Replies', layer: 'engine', tech: 'Groq API' },
      { id: 'log', label: 'Transcript Logger', sublabel: 'Call Duration & Signals', layer: 'output', tech: 'Local State' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'san', label: 'Speech Text' },
      { from: 'san', to: 'groq', label: 'Prompt' },
      { from: 'groq', to: 'ui', label: 'Voice Reply' },
      { from: 'ui', to: 'log', label: 'Save Notes' },
    ],
  },
  {
    id: 'pothole-detection',
    title: 'Pothole Detection — YOLOv12 & ResNet50 Comparison',
    tagline: 'Computer Vision Model Evaluation Study',
    role: 'ML & Computer Vision Student Researcher',
    category: 'Computer Vision & RL',
    visualTreatment: 'pipeline',
    priority: 'secondary',
    shortDescription:
      'Evaluated five YOLOv12 variants on Roboflow-prepared Kaggle datasets (finding YOLOv12-L performed best among tested variants) and compared them against an independently trained ResNet50 model.',
    overview:
      'A comparative computer vision study from academic and self-directed ML exploration, testing multiple YOLOv12 scales alongside ResNet50 on road pothole imagery.',
    problem:
      'Understanding how different YOLOv12 model sizes perform relative to a ResNet50 baseline on annotated road pothole datasets.',
    solution:
      'Prepared Kaggle pothole datasets in Roboflow, evaluated five YOLOv12 variants, trained ResNet50 independently, and compared results.',
    workflowSteps: [
      'Prepare and format Kaggle pothole datasets using Roboflow.',
      'Train and evaluate five YOLOv12 variants in Google Colab.',
      'Train ResNet50 independently on the task for comparison.',
      'Compare evaluation results and identify YOLOv12-L as the strongest tested YOLO variant.',
    ],
    components: [
      {
        name: 'Dataset Preparation',
        responsibility: 'Preparing Kaggle pothole datasets through Roboflow.',
        tech: 'Kaggle, Roboflow',
      },
      {
        name: 'YOLOv12 & ResNet50 Evaluation',
        responsibility: 'Comparing five YOLOv12 variants against ResNet50.',
        tech: 'YOLOv12, ResNet50, Google Colab',
      },
    ],
    technologies: ['Python', 'YOLOv12', 'ResNet50', 'Roboflow', 'Kaggle', 'Google Colab'],
    aiImplementation:
      'Evaluated five YOLOv12 variants and compared detection performance against ResNet50.',
    apiIntegrations: ['Roboflow Dataset Exports', 'Kaggle Datasets'],
    contributions: [
      'Evaluated five YOLOv12 variants on Roboflow-prepared Kaggle datasets and trained ResNet50 independently for comparison.',
    ],
    challenges: [
      'Comparing model behavior consistently across multiple YOLOv12 variants and ResNet50.',
    ],
    note: 'Documented in resume (no public GitHub repository linked).',
    blueprintNodes: [
      { id: 'ds', label: 'Kaggle + Roboflow Data', sublabel: 'Prepared Pothole Datasets', layer: 'input', tech: 'Roboflow' },
      { id: 'y12', label: '5× YOLOv12 Variants', sublabel: 'Variant Evaluation', layer: 'engine', tech: 'Colab' },
      { id: 'res', label: 'ResNet50 Model', sublabel: 'Independent Training', layer: 'router', tech: 'CNN' },
      { id: 'ev', label: 'Comparison Summary', sublabel: 'YOLOv12-L Best Tested Variant', layer: 'output', tech: 'Results' },
    ],
    blueprintEdges: [
      { from: 'ds', to: 'y12', label: 'Dataset' },
      { from: 'ds', to: 'res', label: 'Dataset' },
      { from: 'y12', to: 'ev', label: 'Compare' },
      { from: 'res', to: 'ev', label: 'Compare' },
    ],
  },
  {
    id: 'civiclens',
    title: 'CivicLens',
    tagline: 'Hackathon-Oriented AI Civic Policy & Feedback Prototype',
    role: 'Frontend & Gemini Integration Developer',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    priority: 'secondary',
    shortDescription:
      'Hackathon-oriented prototype using Google Gemini to simplify policy text (Simple, ELI15, Pros/Cons), collect alias-based citizen feedback, and match issue locations.',
    overview:
      'CivicLens explores how Generative AI can make public policies easier to read while giving citizens an alias-protected way to submit feedback and civic issue reports.',
    problem:
      'Policy documents are often difficult for citizens to understand, and people may hesitate to submit local issue feedback publicly.',
    solution:
      'Built a React 19 + Recharts prototype using `@google/genai` for policy simplification, image/text issue verification, and coordinate-based location lookup.',
    workflowSteps: [
      'User selects a policy and chooses Simple, ELI15, or Pros/Cons mode.',
      'Gemini 3 Flash summarizes or analyzes the policy text.',
      'Users submit feedback or issue reports displayed under randomized aliases.',
      'Admin view visualizes reported issues and checks resolution notes.',
    ],
    components: [
      {
        name: 'Citizen & Admin Views',
        responsibility: 'Policy reader, feedback form, and dashboard charts.',
        tech: 'React 19, TypeScript, Recharts',
      },
      {
        name: 'Gemini Service (`geminiService.ts`)',
        responsibility: 'Policy simplification, JSON issue checks, and Maps-grounded reverse geocoding.',
        tech: '@google/genai (Gemini 3 Flash & 2.5 Flash)',
      },
    ],
    technologies: ['React 19', 'TypeScript', 'Google Gemini API', 'Recharts', 'Vite'],
    aiImplementation:
      'Uses structured JSON schemas in Gemini for issue categorization alongside Maps grounding for location lookup.',
    apiIntegrations: ['Google Gemini API'],
    contributions: [
      'Implemented React UI pages and Gemini service functions for policy summaries and issue analysis.',
    ],
    challenges: [
      'Extracting structured location fields when using Gemini Maps grounding without JSON response schemas.',
    ],
    note: 'Hackathon-oriented prototype repository.',
    githubUrl: 'https://github.com/Davanahs/CivicLens',
    blueprintNodes: [
      { id: 'cit', label: 'Citizen Interface', sublabel: 'Policy Reader & Alias Feedback', layer: 'input', tech: 'React 19' },
      { id: 'gem', label: 'Gemini Service', sublabel: 'Simplification & Issue Checks', layer: 'engine', tech: '@google/genai' },
      { id: 'gov', label: 'Dashboard View', sublabel: 'Issue Summaries & Charts', layer: 'output', tech: 'Recharts' },
    ],
    blueprintEdges: [
      { from: 'cit', to: 'gem', label: 'Policy / Report' },
      { from: 'gem', to: 'gov', label: 'Summary' },
    ],
  },
  {
    id: 'openenv-cleanup',
    title: 'OpenEnv Spreadsheet Cleanup',
    tagline: 'Experimental RL Spreadsheet Cleaning Environment & Log Viewer',
    role: 'Prototype Developer',
    category: 'Computer Vision & RL',
    visualTreatment: 'pipeline',
    priority: 'secondary',
    shortDescription:
      'Experimental OpenEnv-compatible environment for testing heuristic or LLM agents on CSV data cleanup with FastAPI WebSockets and a React log viewer.',
    overview:
      'An evaluation prototype exposing `reset()`, `step()`, and `state()` endpoints over FastAPI to test how agents clean missing values, duplicate rows, and inconsistent cells in CSV files.',
    problem:
      'Testing automated spreadsheet cleanup steps safely with visible logs and approval checks.',
    solution:
      'Built a Python/Pandas environment using `openenv-core`, a heuristic fallback agent, and a React + WebSocket dashboard.',
    workflowSteps: [
      'Load a sample CSV task or custom CSV dataset.',
      'Environment counts baseline missing, duplicate, and inconsistent cells.',
      'Agent executes cleanup actions step by step through `POST /step`.',
      'WebSocket logs stream action status and quality scores to the React dashboard.',
    ],
    components: [
      {
        name: 'Spreadsheet Environment (`env.py`)',
        responsibility: 'Tracks dataset state, step count, and approval flags.',
        tech: 'Python, Pandas, openenv-core',
      },
      {
        name: 'FastAPI + React Log Viewer',
        responsibility: 'Serves environment endpoints and streams step logs over WebSockets.',
        tech: 'FastAPI, WebSockets, React, TypeScript',
      },
    ],
    technologies: ['Python', 'FastAPI', 'OpenEnv Core', 'Pandas', 'WebSockets', 'React', 'Docker'],
    aiImplementation:
      'Supports optional LLM inference when configured, falling back to a heuristic rule-based agent.',
    apiIntegrations: ['OpenEnv Core HTTP Interface'],
    contributions: [
      'Built the FastAPI environment wrapper, Pandas cleanup checks, and React log observer.',
    ],
    challenges: [
      'Keeping step-by-step dataset transformations observable over WebSockets.',
    ],
    note: 'Experimental agentic evaluation prototype.',
    githubUrl: 'https://github.com/Davanahs/openenv-spreadsheet-cleanup',
    screenshotUrl: '/images/projects/openenv-logs.png',
    screenshotCaption: 'OpenEnv WebSocket logs view',
    blueprintNodes: [
      { id: 'csv', label: 'CSV Input', sublabel: 'Sample or Uploaded CSV', layer: 'input', tech: 'Pandas' },
      { id: 'env', label: 'OpenEnv Loop', sublabel: 'reset() · step() · state()', layer: 'engine', tech: 'openenv-core' },
      { id: 'ws', label: 'FastAPI + WebSocket UI', sublabel: 'Live Action Logs & Score', layer: 'output', tech: 'React' },
    ],
    blueprintEdges: [
      { from: 'csv', to: 'env', label: 'Load Data' },
      { from: 'env', to: 'ws', label: 'Logs & Metrics' },
    ],
  },
  {
    id: 'hackathonhero',
    title: 'HackathonHero',
    tagline: 'Gemini AI Hackathon Planning Assistant Prototype',
    role: 'Prototype Creator',
    category: 'AI & Multi-Agent',
    visualTreatment: 'interface',
    priority: 'secondary',
    shortDescription:
      'React + Gemini prototype helping hackathon beginners brainstorm scoped MVP ideas, divide team roles, build 24/48-hour roadmaps, and draft pitch outlines.',
    overview:
      'A 5-step hackathon planning assistant built with React 19 and `@google/genai` to help participants turn rough ideas into structured sprint roadmaps.',
    problem:
      'First-time hackathon participants often struggle to scope an achievable 24-hour MVP and organize team tasks quickly.',
    solution:
      'Created an interactive workspace with Idea Studio, Team Tactics, Roadmap generation, and a Mentor chat helper backed by Gemini structured JSON schemas.',
    workflowSteps: [
      'User enters interests, tech preferences, and problem ideas.',
      'Gemini returns structured MVP options and role suggestions.',
      'Roadmap generator breaks the sprint into time-boxed phases.',
    ],
    components: [
      {
        name: '5-Step React Workspace',
        responsibility: 'Views for Idea Studio, Team Planning, Roadmap, and Mentor Chat.',
        tech: 'React 19, TypeScript, Tailwind CSS',
      },
      {
        name: 'Gemini Structured Prompt Service',
        responsibility: 'Generates typed JSON roadmaps with client-side daily usage limits.',
        tech: '@google/genai',
      },
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Google Gemini API', 'Vite'],
    aiImplementation:
      'Uses structured JSON schemas with Google Gemini to produce MVP plans and sprint roadmaps.',
    apiIntegrations: ['Google Gemini API'],
    contributions: [
      'Created the React 19 UI views, Gemini prompt service, and basic client-side quota guard.',
    ],
    challenges: [
      'Prompting Gemini to keep MVP feature suggestions realistic for a 24–48 hour hackathon.',
    ],
    githubUrl: 'https://github.com/Davanahs/HackathonHero',
    screenshotUrl: '/images/projects/hackathonhero.png',
    screenshotCaption: 'HackathonHero planning interface',
    blueprintNodes: [
      { id: 'idea', label: 'Idea & Team Inputs', sublabel: 'React 19 Views', layer: 'input', tech: 'Frontend' },
      { id: 'gem', label: 'Gemini JSON Service', sublabel: 'MVP & Roadmap Schemas', layer: 'engine', tech: '@google/genai' },
      { id: 'dash', label: 'Sprint Roadmap UI', sublabel: 'Phases & Mentor Chat', layer: 'output', tech: 'React' },
    ],
    blueprintEdges: [
      { from: 'idea', to: 'gem', label: 'Inputs' },
      { from: 'gem', to: 'dash', label: 'Roadmap JSON' },
    ],
  },
  {
    id: 'finnexpense',
    title: 'Expense Tracker (FinnExpense)',
    tagline: 'Individual Net2Next Internship Application Built with Angular 20, Ionic 8 & Capacitor',
    role: 'Individual Developer (Net2Next Internship)',
    category: 'Full-Stack & Mobile',
    visualTreatment: 'interface',
    priority: 'secondary',
    shortDescription:
      'Expense Tracker application developed independently during the Net2Next Technologies internship, built with Angular 20 standalone components, Ionic 8, Ionic Storage, Chart.js analytics, Anime.js, and Capacitor Android integration.',
    overview:
      'Developed as an individual project during the Net2Next Technologies internship (separate from the mentored team Buildathon). Users enter monthly salary and fixed costs, log daily expenses, and inspect spending breakdowns with Chart.js.',
    problem:
      'Recording daily spending and monitoring remaining monthly budget quickly in a mobile-friendly interface.',
    solution:
      'Built using Angular 20 standalone components with Signals (`ExpenseStateService`), Ionic 8 UI components, local persistence via `@ionic/storage-angular`, Chart.js doughnut visualizations, Anime.js animations, and Capacitor 8 Android plugins.',
    workflowSteps: [
      'User enters monthly salary and fixed monthly expenses during onboarding.',
      'Daily income and expense transactions are logged and managed in Angular Signals state.',
      'Transactions persist locally using Ionic Storage (`@ionic/storage-angular`).',
      'Analytics page renders category breakdowns via Chart.js.',
    ],
    components: [
      {
        name: 'Angular 20 + Ionic 8 Standalone Pages',
        responsibility: 'Splash, Login/Signup, Onboarding, Dashboard, Add Transaction, History, Analytics, and Profile screens.',
        tech: 'Angular 20, Ionic 8, TypeScript, Anime.js',
      },
      {
        name: 'State & Local Storage Services',
        responsibility: 'Signal-based `ExpenseStateService` backed by `@ionic/storage-angular` and simulated RxJS service.',
        tech: 'Angular Signals, Ionic Storage, RxJS',
      },
      {
        name: 'Charts & Capacitor Android Layer',
        responsibility: 'Chart.js category doughnut analytics and Capacitor 8 Android build (`UpiPlugin.java`, MLKit barcode scanner).',
        tech: 'Chart.js, Capacitor 8, Android (Java)',
      },
    ],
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
    apiIntegrations: ['Ionic Storage (Local Persistence)', 'Capacitor 8 Android Plugins'],
    contributions: [
      'Independently designed and developed the Expense Tracker application during the Net2Next Technologies internship (separate from the team Buildathon).',
    ],
    challenges: [
      'Keeping monthly budget, balance signals, and persisted offline transactions synchronized across pages.',
    ],
    note: 'Individual project developed during the Net2Next Technologies internship.',
    githubUrl: 'https://github.com/Chinmaygouda/expense_tracker',
    blueprintNodes: [
      { id: 'ui', label: 'Angular 20 + Ionic 8 UI', sublabel: 'Onboarding · Dashboard · Add Expense', layer: 'input', tech: 'TypeScript' },
      { id: 'st', label: 'Signals & Ionic Storage', sublabel: 'Balance Signals + Local DB', layer: 'storage', tech: 'State' },
      { id: 'ch', label: 'Chart.js & Capacitor', sublabel: 'Category Analytics & Android Build', layer: 'output', tech: 'Chart.js' },
    ],
    blueprintEdges: [
      { from: 'ui', to: 'st', label: 'Save Expense' },
      { from: 'st', to: 'ch', label: 'Render Charts' },
    ],
  },
  {
    id: 'visionsheet',
    title: 'VisionSheet',
    tagline: 'Forked Image-to-Excel Tool Using Gemini 1.5 Flash',
    role: 'Fork / Cloud Deployment Exploration',
    category: 'AI & Multi-Agent',
    visualTreatment: 'pipeline',
    priority: 'secondary',
    shortDescription:
      'Forked React + Flask project converting photos of tables and handwritten notes into Excel spreadsheets using Gemini 1.5 Flash via a rate-limited backend proxy.',
    overview:
      'Forked repository exploring how to wrap a Gemini 1.5 Flash vision extraction workflow behind a Python Flask backend proxy with per-IP daily limits and deploy the frontend to Vercel.',
    problem:
      'Calling Gemini vision endpoints directly from browser code would expose API keys publicly.',
    solution:
      'Routes image uploads through a Flask `/convert` backend proxy with a 5 requests/day/IP limit before returning tabular JSON for Excel export.',
    workflowSteps: [
      'User uploads a table or receipt image in the React frontend.',
      'Flask `/convert` verifies daily per-IP limit and calls Gemini 1.5 Flash.',
      'Extracted headers and rows are returned as JSON for Excel export.',
    ],
    components: [
      {
        name: 'Flask Vision Proxy (`app.py`)',
        responsibility: 'IP rate limiting and Gemini 1.5 Flash API proxying.',
        tech: 'Python, Flask, Gemini 1.5 Flash',
      },
      {
        name: 'React Frontend',
        responsibility: 'Image upload and spreadsheet download UI.',
        tech: 'React, TypeScript, Tailwind CSS',
      },
    ],
    technologies: ['Python', 'Flask', 'React', 'TypeScript', 'Gemini 1.5 Flash', 'Vercel'],
    aiImplementation:
      'Uses Gemini 1.5 Flash to extract structured tabular JSON (`headers`, `rows`) from uploaded images.',
    apiIntegrations: ['Google Gemini 1.5 Flash API'],
    contributions: [
      'Forked repository (`Davanahs/VisionSheet`) used to explore Flask API proxying and Vercel deployment (`visionsheet.vercel.app`).',
    ],
    challenges: [
      'Protecting API keys behind a server-side Flask proxy with simple rate limiting.',
    ],
    note: 'Forked repository (`Davanahs/VisionSheet`).',
    githubUrl: 'https://github.com/Davanahs/VisionSheet',
    liveUrl: 'https://visionsheet.vercel.app',
    screenshotUrl: '/images/projects/visionsheet.png',
    screenshotCaption: 'VisionSheet interface preview',
    blueprintNodes: [
      { id: 'fe', label: 'React Frontend', sublabel: 'Image Upload UI', layer: 'input', tech: 'Vercel' },
      { id: 'fl', label: 'Flask Proxy', sublabel: '/convert + Rate Limiter', layer: 'gateway', tech: 'Flask' },
      { id: 'ai', label: 'Gemini 1.5 Flash', sublabel: 'Table Extraction JSON', layer: 'output', tech: 'Vision API' },
    ],
    blueprintEdges: [
      { from: 'fe', to: 'fl', label: 'Upload' },
      { from: 'fl', to: 'ai', label: 'Extract' },
    ],
  },
];
