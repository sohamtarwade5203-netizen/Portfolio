export interface ProjectEntry {
  id: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  coverImage: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: ProjectEntry[] = [
  {
    id: 'warroomx',
    title: 'WarRoomX: AI-Powered Election Operations Platform',
    role: 'FULL-STACK DEVELOPER',
    year: '2026',
    summary:
      'Multi-tenant SaaS election operations platform with 4-tier RBAC, real-time Socket.io war room operations, offline-first PWA sync, and Gemini AI analytics.',
    highlights: [
      'Architected a multi-tenant SaaS platform with 4-tier RBAC, JWT auth, rate limiting, automated subscription expiry, atomic AI token metering, and white-label party branding across dedicated portals.',
      'Engineered real-time war room operations with Socket.io alerts, geo-fenced booth check-ins, interactive Leaflet heatmaps, bulk CSV/Excel booth & electoral roll imports, and one-click PDF/Excel reporting.',
      'Built an offline-first PWA with auto-sync queueing, multilingual UI (EN/HI/MR), Panna Pramukh & family-cluster voter tracking, WhatsApp/print digital voter slips, Form 17C counting verification, and Gemini AI risk/turnout analytics.',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.io',
      'Gemini AI',
      'Leaflet',
    ],
    coverImage: '/images/warroomx-cover.jpg',
  },
  {
    id: 'rakshakmitra',
    title: 'RakshakMitra – Armed Forces Family Support Platform',
    role: 'FULL-STACK DEVELOPER',
    year: '2026',
    summary:
      'Multi-role MERN + TypeScript support platform connecting Defense Families with verified volunteers and professionals using geospatial + semantic matching and real-time SOS workflows.',
    highlights: [
      'Architected a multi-role MERN + TypeScript platform with JWT/RBAC portals for Defense Families, Volunteers, Professionals, Sponsors, and Admins, featuring real-time Socket.io chat, notifications, and SOS emergency escalation.',
      'Engineered a two-stage matching engine combining MongoDB 2dsphere geospatial filtering with local sentence embeddings (all-MiniLM-L6-v2) and cosine-similarity trade disambiguation to rank relevant helpers.',
      'Built multilingual UI support (i18next across 7 Indian languages), Web Speech API voice-to-text request normalization, and a Family Support Coordinator that decomposes multi-need requests into reviewable drafts.',
      'Implemented doorstep arrival/completion visit OTPs, saved trusted helpers, proposal fee quoting, and document verification workflows backed by MongoDB and BullMQ/Redis-ready job queues.',
    ],
    stack: ['MERN', 'TypeScript', 'Socket.io', 'Redis', 'Transformers.js'],
    coverImage: '/images/rakshakmitra-cover.jpg',
  },
  {
    id: 'hr-policy-rag',
    title: 'HR Policy RAG Assistant',
    role: 'AI & FULL-STACK DEVELOPER',
    year: '2026',
    summary:
      'AI-powered HR policy assistant using hybrid RAG retrieval (dense vector search, BM25, RRF, and reranking) with grounded, citation-backed responses.',
    highlights: [
      'Developed an AI-powered HR policy assistant using RAG to answer employee queries from policy documents with source citations.',
      'Implemented hybrid retrieval using dense vector search, BM25, Reciprocal Rank Fusion (RRF), and reranking for relevant document retrieval.',
      'Integrated JWT authentication, role-based access control, document versioning, conversation memory, and grounded response generation to reduce hallucinations.',
    ],
    stack: ['React.js', 'FastAPI', 'Python', 'Gemini AI', 'ChromaDB'],
    coverImage: '/images/hr-rag-cover.jpg',
  },
];
