/**
 * Single source of truth for the site's content.
 * Every project claim below was verified against the public repositories at
 * github.com/victoriaabah120-cloud and the deployed applications.
 */

export const site = {
  name: 'Victoria Abah',
  title: 'AI Engineer | Python Developer',
  titleFull: 'AI Engineer | Python Developer | AI-Powered Application Development',
  location: 'Benue State, Nigeria',
  github: 'https://github.com/victoriaabah120-cloud',
  linkedin: 'https://www.linkedin.com/in/victoriaabah-dev/',
  email: 'victoriaabah120@gmail.com',
  intro:
    'I build AI-powered applications and practical software solutions — Python and FastAPI services on the backend, React interfaces on the front, and large language models wired in where they genuinely help people get work done.',
} as const

/**
 * Hero portrait: Victoria's photo, cut into a circle with a soft cyan ring light
 * and a transparent background, so it sits directly on the page background.
 * Replace public/assets/profile.webp (alpha) and profile.jpg (same image flattened on the
 * page colour) with another 1:1 cut-out.
 */
export const portrait = {
  webp: '/assets/profile.webp',
  jpg: '/assets/profile.jpg',
  alt: 'Portrait of Victoria Abah inside a glowing cyan ring',
  width: 1000,
  height: 1000,
} as const

export type Project = {
  slug: string
  name: string
  tagline: string
  summary: string
  description: string
  highlights: string[]
  tech: string[]
  status: 'Live' | 'Completed'
  statusNote: string
  repo: string
  live?: string
  visual: 'screenshot' | 'terminal'
  image?: { webp: string; jpg: string; alt: string }
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'pathsync',
    name: 'PathSync',
    tagline: 'AI-powered career development platform',
    summary:
      'A learning and career platform where an AI coach, generated lessons and a school results compiler share one FastAPI backend and one Supabase database.',
    description:
      'PathSync helps people discover what they are good at, learn the skills that follow, and track their progress. I built the whole stack: a FastAPI API with JWT-scoped access to Supabase, a React and Tailwind frontend with light and dark themes, and AI features for career assessment, lesson generation, quizzes and coaching. The same codebase also carries a School Result Compiler for secondary schools, with class and subject setup, score entry, compilation, approval and publishing.',
    highlights: [
      'Multi-tenant school module with per-school data isolation enforced through Supabase row-level security',
      'AI coach and lesson generator on Groq, with server-side answer keys and Markdown plus KaTeX rendering',
      'Course certification issued only after every lesson is complete and a final assessment is passed',
      'Deterministic results engine for totals, grades, positions and class statistics, covered by tests',
    ],
    tech: ['Python', 'FastAPI', 'React', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Groq'],
    status: 'Live',
    statusNote: 'Deployed and in active development',
    repo: 'https://github.com/victoriaabah120-cloud/PathSync',
    live: 'https://pathsync-frontend-ddee.onrender.com',
    visual: 'screenshot',
    image: {
      webp: '/assets/projects/pathsync.webp',
      jpg: '/assets/projects/pathsync.jpg',
      alt: 'PathSync welcome page with the headline “Empowering Education Through Smarter Technology” and its product cards.',
    },
    featured: true,
  },
  {
    slug: 'vicora-ai',
    name: 'VICORA AI',
    tagline: 'An AI assistant with memory and integrations',
    summary:
      'A conversational assistant with persistent history, document analysis, image generation, web search and a plugin layer for connected accounts.',
    description:
      'VICORA AI is a full assistant rather than a chat box: multiple conversations stored in Supabase, long-term memory per user, document upload and server-side text extraction, voice input, web search, and image generation. A plugin layer lets the assistant act on a user\u2019s connected accounts, with GitHub and Telegram implemented behind one provider interface. Every plugin failure falls back to a plain completion, so an integration problem can never break a conversation.',
    highlights: [
      'FastAPI backend with Supabase auth, row-level security and private per-user document storage',
      'Plugin registry with encrypted token storage, OAuth and bot-link providers behind one interface',
      'Document intake for PDF and DOCX with server-side extraction and export',
      'Installable PWA frontend in vanilla JavaScript, with an admin console for user management',
    ],
    tech: ['Python', 'FastAPI', 'Supabase', 'PostgreSQL', 'Groq', 'JavaScript', 'Render'],
    status: 'Live',
    statusNote: 'Deployed; GitHub and Telegram plugins live, more planned',
    repo: 'https://github.com/victoriaabah120-cloud/vic-chatbot',
    live: 'https://vic-chatbot-frontend.onrender.com',
    visual: 'screenshot',
    image: {
      webp: '/assets/projects/vicora.webp',
      jpg: '/assets/projects/vicora.jpg',
      alt: 'VICORA AI landing page with the headline “A Brighter Way to Think and Learn”.',
    },
  },
  {
    slug: 'campusflow-zenith',
    name: 'CampusFlow Zenith',
    tagline: 'Campus helpdesk and ticketing system',
    summary:
      'A Python helpdesk for recording, prioritising, assigning and tracking campus technical-support tickets, built on the standard library alone.',
    description:
      'CampusFlow turns incoming support requests into a managed queue. Each ticket carries a category, an urgency and a number of affected users, and the priority is calculated deterministically from those two inputs rather than chosen by hand. Staff are assigned, tickets move through open, in progress and resolved with explicit reopening, and reports summarise the collection by status and priority. Data is validated on the way in and out and written to JSON with atomic replacement so a failed save can never truncate the file.',
    highlights: [
      'Deterministic priority scoring from urgency and the number of affected users',
      'Validated JSON persistence using atomic file replacement, with no third-party dependencies',
      'Workflow rules for assignment, status transitions and reopening, enforced before any mutation',
      'Module boundaries and full unittest coverage across tickets, workflow, storage and reports',
    ],
    tech: ['Python', 'unittest', 'JSON persistence', 'CLI design'],
    status: 'Completed',
    statusNote: 'Completed team assignment; command-line application, no hosted demo',
    repo: 'https://github.com/victoriaabah120-cloud/campusflow-Zenith',
    visual: 'terminal',
  },
]

export const skillGroups = [
  {
    label: 'Programming',
    index: '01',
    items: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'Backend',
    index: '02',
    items: ['FastAPI', 'REST APIs', 'Pydantic', 'Uvicorn'],
  },
  {
    label: 'Frontend',
    index: '03',
    items: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    label: 'AI Engineering',
    index: '04',
    items: [
      'LLM integration',
      'RAG',
      'Document processing',
      'Embeddings',
      'Similarity search',
    ],
  },
  {
    label: 'Database & Tools',
    index: '05',
    items: ['PostgreSQL', 'Supabase', 'Git', 'GitHub', 'Render'],
  },
] as const

export const capabilities = [
  'Backend applications in Python and FastAPI',
  'REST API design and integration',
  'Frontend applications in React and JavaScript',
  'Supabase and PostgreSQL data modelling',
  'Large language model integration',
  'Retrieval-augmented generation',
  'Practical, AI-powered products',
] as const

export const experience = [
  {
    period: '2026',
    role: 'Full-stack and AI engineering — PathSync',
    summary:
      'Designed and built both halves of a production career platform: a FastAPI service with modular routers, Pydantic schemas and Supabase access, and a React, Vite and Tailwind frontend with routing, theming and accessible components.',
    points: [
      'Multi-tenant school module with row-level security and backend-enforced permissions',
      'LLM features for assessment, lesson generation, quizzes and coaching, with JSON-mode responses and server-side answer keys',
      'Tested results engine and end-to-end verification against the deployed application',
    ],
    stack: ['FastAPI', 'React', 'Supabase', 'Groq'],
  },
  {
    period: '2026',
    role: 'AI product engineering — VICORA AI',
    summary:
      'Built a complete assistant product: authentication, persistent conversations, long-term memory, document processing and a plugin architecture that lets the assistant act on connected accounts.',
    points: [
      'Provider registry with encrypted token storage and two connection styles behind one interface',
      'Server-side document extraction for PDF and DOCX, with exports back to the user',
      'Graceful degradation so a failed tool call falls back to a plain completion',
    ],
    stack: ['FastAPI', 'Supabase', 'Groq', 'JavaScript'],
  },
  {
    period: '2026',
    role: 'Applied AI fundamentals',
    summary:
      'Built a retrieval-augmented generation pipeline from first principles rather than a framework: PDF loading, overlapping text chunking, embeddings, cosine-similarity retrieval and grounded answering.',
    points: [
      'Document ingestion and chunking with overlap to preserve context across boundaries',
      'Vector storage and similarity search over embedded chunks',
      'Grounded answers restricted to the supplied documents',
    ],
    stack: ['Python', 'RAG', 'Embeddings'],
  },
  {
    period: '2026',
    role: 'Backend fundamentals and collaboration — CampusFlow',
    summary:
      'Delivered a helpdesk application as a two-engineer assignment, owning assignment, status transitions, the unresolved queue and reporting, with tests across every module.',
    points: [
      'Clean module boundaries between validation, workflow, storage and reporting',
      'Defensive persistence with atomic writes and validation on load',
      'Peer-reviewed delivery with documented design decisions',
    ],
    stack: ['Python', 'unittest', 'CLI design'],
  },
] as const

export const development = {
  programme: 'Learn2Earn NG',
  role: 'Fellow',
  summary:
    'A structured software engineering fellowship covering advanced Python, backend design, AI application development and collaborative delivery. Work is assessed through solo and paired assignments, code review and documented design decisions.',
  points: [
    'Advanced Python solo assessment, completed as part of the programme',
    'Paired engineering assignment delivered with a fellow engineer and partner review',
    'Documented design decisions and an AI learning log kept alongside the code',
  ],
} as const

export const education = {
  institution: 'The Livingstone Academy',
  qualification: 'Secondary School Education',
  completion: '2026',
  examinations: ['WAEC', 'NECO'],
  summary:
    'I completed my secondary school education at The Livingstone Academy in 2026 and sat both the WAEC and NECO examinations. School ran alongside the programming I was teaching myself, and the applications on this site were built in that same period: study in the day, working software at night.',
} as const

export const navItems = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const
