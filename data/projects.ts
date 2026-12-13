export type ProjectLink = { label: string; href: string };

export type CoverKind = "screenshot" | "frame";

export type ProjectCover = {
  src: string;
  alt: string;
  kind: CoverKind;
  provenance: string;
};

export type ProjectCategory =
  | "Retrieval & RAG"
  | "AI agents"
  | "Applied AI"
  | "Computer vision"
  | "Machine learning"
  | "Systems & Performance"
  | "Healthcare Operations";

export type Project = {
  slug: string;
  number: string;
  title: string;
  blurb: string;
  category: ProjectCategory;
  tags: string[];
  featured: boolean;
  repo: string;
  /** Overrides github.com/Anish0104/<repo> when the repo lives elsewhere. */
  repoUrl?: string;
  branch: string;
  demo?: string;
  summary: string;
  details: string[];
  stack: string[];
  links: ProjectLink[];
  cover?: ProjectCover;
  award?: string;
  tagline?: string;
  role?: string;
  team?: string[];
  problem?: string;
  challenge?: string;
  decisions?: string[];
  results?: string[];
};

export type HackathonEntry = {
  name: string;
  event: string;
  award?: string;
  href: string;
};

export const projectCategories: ProjectCategory[] = [
  "AI agents",
  "Retrieval & RAG",
  "Healthcare Operations",
  "Machine learning",
  "Applied AI",
  "Computer vision",
  "Systems & Performance",
];

const OWNER = "Anish0104";

export const projects: Project[] = [
  {
    slug: "agent-evaluation-platform",
    number: "01",
    title: "Agent Evaluation Platform",
    blurb:
      "Evaluates AI agents in a simulated customer-support environment with tool-call tracing plus outcome and trajectory evaluators.",
    category: "AI agents",
    tags: ["Python", "PostgreSQL", "Docker", "Ollama"],
    featured: true,
    repo: "agent_evaluation_platform",
    branch: "main",
    role: "Built the simulated support environment, tool gateway, telemetry tracing, evaluators, and agent comparison harness.",
    summary:
      "Runs AI agents against controlled customer-support scenarios, logs model and tool calls through an audited gateway, and scores task outcome alongside tool-call trajectories.",
    details: [
      "Compares 2 scripted agents (ScriptedRefundAgent and SkipReturnInspectionAgent) across six customer-support refund and access-control scenarios, plus an Ollama qwen3:4b support agent.",
      "Routes every tool invocation through a ToolGateway with schema validation, permission checks, PII redaction, and execution budgets.",
      "Scores runs using outcome invariants and trajectory evaluators (order lookup, return inspection ordering, approval handling, and access-denial stops).",
      "Persists runs, traces, and benchmarks in PostgreSQL with SQLAlchemy and Alembic migrations, packaged with Docker and FastAPI.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "Ollama",
      "pytest",
    ],
    links: [],
  },
  {
    slug: "margin",
    number: "02",
    title: "Margin",
    blurb:
      "Rutgers policy assistant that answers only with cited passages and declines when the docs don't cover a question.",
    category: "Retrieval & RAG",
    tags: ["FastAPI", "Ollama", "sentence-transformers"],
    featured: true,
    repo: "campus-knowledge-assistant",
    branch: "main",
    demo: "https://campus-knowledge-assistant-dza6.onrender.com",
    summary:
      "Answers questions about Rutgers using public university documents. The language model selects a retrieved source sentence ID rather than authoring prose, and Python returns the exact source passage with its citation.",
    details: [
      "Two-stage retrieval (MiniLM bi-encoder + cross-encoder reranker) raised Hit@1 from 77.5% to 90.0%, with 0.95 MRR@7, across 40 answerable queries in a 60-question benchmark.",
      "37/40 answers judged supported through AI-assisted review; 16/20 unsupported questions correctly declined.",
      "100% citation validity on the local Ollama baseline.",
      "FastAPI backend with 87 tests.",
    ],
    stack: [
      "FastAPI",
      "Ollama",
      "sentence-transformers",
      "cross-encoder",
      "pytest",
      "Docker",
    ],
    links: [],
  },
  {
    slug: "cerevia",
    number: "03",
    title: "Cerevia",
    blurb:
      "Teleneurology command center that forecasts physician coverage gaps 90+ minutes ahead. 1st place, Sevaro track, Rutgers Health Hack 2026.",
    category: "Healthcare Operations",
    tags: ["Next.js", "Flutter", "FastAPI", "ElevenLabs"],
    featured: true,
    repo: "Health-Hack",
    repoUrl: "https://github.com/RishiiShah/Health-Hack",
    branch: "main",
    award: "1st Place, Sevaro Track, Rutgers Health Hack 2026",
    tagline: "Catch physician coverage gaps before they reach a stroke patient.",
    role: "Built the operations logic: event replay, availability state, surge forecasting and the 8-rule doctor eligibility check.",
    team: [
      "Anish Shirodkar",
      "Rishabh Shah",
      "Joy Shah",
      "Chandan Bhopi",
      "Hitanshu Oza",
      "Krish Gopani",
    ],
    summary:
      "Teleneurology coverage command center that reconstructs physician and consult state from raw telemetry events, forecasts coverage gaps 90+ minutes ahead, and runs an 8-rule off-shift offer loop with clinical-lead approval.",
    problem:
      "Sevaro's neurologists cover hospitals remotely by phone and video, where stroke consults require rapid response. When a surge hits near shift changes, coordinators must manually identify which off-duty doctor is eligible and coordinate outreach.",
    challenge:
      "Detect current issues and coverage gaps across the next 90 minutes, recommend fixes backed by auditable rules, and require a person to approve every off-duty offer while absorbing live judge event updates.",
    details: [
      "Replays ~1,160 raw telemetry events in chronological order, deduplicating calls and preserving wait times.",
      "Determines who is actually free by combining call, video, camera, and desktop heartbeat signals.",
      "Forecasts surges against each hospital's p90 baseline 90+ minutes ahead to project coverage gaps through upcoming shift ends.",
      "Runs an 8-rule off-shift eligibility check with clinical-lead approval before sending any shift offer.",
    ],
    decisions: [
      "Deterministic, auditable rules: every recommendation traces back to raw event data and the 8-rule eligibility check.",
      "Human approval in the loop: coordinators propose actions and a clinical lead approves every escalation or off-shift doctor offer.",
    ],
    results: [
      "Matched the 6:20pm reference snapshot: 8 active doctors and 18 open consults.",
      "Flagged 4 stroke consults past their critical time thresholds.",
      "Detected the Suncrest surge (5 consults in an hour vs. 1 baseline) ahead of two 19:00 shift ends.",
      "Identified the 1 eligible off-duty physician out of 6 candidates passing all 8 rules.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Flutter",
      "ElevenLabs",
      "PostgreSQL",
    ],
    links: [],
  },
  {
    slug: "semantic-search",
    number: "04",
    title: "Semantic Search",
    blurb: "Two-stage information retrieval and cross-encoder reranking.",
    category: "Retrieval & RAG",
    tags: ["Qdrant", "FastAPI", "sentence-transformers"],
    featured: true,
    repo: "semantic-search",
    branch: "main",
    summary:
      "A two-stage retrieval pipeline: a bi-encoder pulls top candidates from a vector index, then a cross-encoder reranker scores query-passage pairs jointly before returning the top results.",
    details: [
      "Two-stage retrieval (bi-encoder MiniLM-L6 for recall, cross-encoder reranker for precision) over 100K MS MARCO passages.",
      "Reported NDCG@10 of 0.692 on 34 MS MARCO validation queries: 143% above BM25 and 12% above the bi-encoder alone.",
      "Evaluation harness measuring NDCG@10, MRR@10, and Recall@100 across BM25, dense retrieval, and reranking.",
      "FastAPI and Qdrant service with Apple Silicon MPS acceleration, containerized with Docker.",
    ],
    stack: [
      "sentence-transformers",
      "Qdrant",
      "cross-encoder",
      "FastAPI",
      "BM25",
      "MS MARCO",
      "Docker",
    ],
    links: [],
  },
  {
    slug: "oxyflame",
    number: "05",
    title: "Oxyflame",
    blurb:
      "Mission-aware fire-science dashboard over NASA combustion data built for the Flame in Freefall challenge.",
    category: "Applied AI",
    tags: ["Cloudflare Workers", "Vectorize", "Gemini API", "React"],
    featured: false,
    repo: "SpaceApps",
    branch: "main",
    demo: "https://oxyflame.oxyflame.workers.dev",
    award: "Best Use of Science, NASA Space Apps Challenge 2026 (NYC)",
    role: "Built the AI pipeline: retrieval, Gemini answer drafting with citation validation, Cloudflare Worker, and web interface (team of 3).",
    summary:
      "Helps habitat planners and researchers explore 25 curated NASA combustion investigations and 12 verified experimental runs across 7 crew environments, showing where partial-gravity data ends.",
    details: [
      "Pairs a deterministic TypeScript rules engine (Atlas ranking and Referee variable-isolation checks) with a Cloudflare Worker API.",
      "Indexes NASA combustion records using Workers AI (@cf/baai/bge-m3) and Cloudflare Vectorize as semantic fallback behind keyword search.",
      "Drafts Ask answers with Gemini using only retrieved ID-tagged records, checking every number against cited sources and falling back to template answers on validation failure.",
      "Served via Cloudflare Workers, KV answer cache, Pages mobile PWA, and a signature-checked SMS/WhatsApp webhook.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Cloudflare Workers AI",
      "Cloudflare Vectorize",
      "Gemini API",
    ],
    links: [],
  },
  {
    slug: "prism",
    number: "06",
    title: "Prism",
    blurb:
      "Multi-camera claim verification using Gemini perception probabilities and two managed review agents.",
    category: "AI agents",
    tags: ["Next.js", "TypeScript", "Gemini API", "Vitest"],
    featured: false,
    repo: "GoogleDeepmind",
    branch: "main",
    demo: "https://google-deepmind-sooty.vercel.app",
    role: "Built both managed agents (Investigator and Skeptic) and set up the repository.",
    summary:
      "Gemini 4 NYC hackathon project where multiple synced phone cameras record an event and each claim in a spoken account is labeled Supported, Contradicted by visible evidence, or Insufficient footage.",
    details: [
      "Evaluates half-second per-camera slices against object lists and yes/no perception probabilities from Gemini.",
      "Applies fixed TypeScript verdict rules to turn per-camera evidence into Supported, Contradicted, or Insufficient footage labels.",
      "Implemented the Investigator managed agent to select extra clips for undecided claims and the Skeptic agent to search for footage that would downgrade a decided label.",
      "Includes a Next.js live board, mobile camera capture flow, labeling tool, and Vitest test suite.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Gemini API",
      "Vitest",
    ],
    links: [],
  },
  {
    slug: "aci-regime-shifts",
    number: "07",
    title: "Adaptive Conformal Prediction under Regime Shifts",
    blurb:
      "Measures how fast Adaptive Conformal Inference recovers coverage after abrupt and gradual shifts, and at what interval-width cost.",
    category: "Machine learning",
    tags: ["PyTorch", "LSTM", "Conformal Prediction", "Chronos"],
    featured: false,
    repo: "Aci-regime-shifts",
    branch: "main",
    role: "Project lead; implemented the models, conformal methods and evaluation metrics.",
    summary:
      "Benchmarks online Adaptive Conformal Inference (ACI) against split conformal baselines under mean and variance regime shifts on synthetic and energy load time series.",
    details: [
      "Compares LSTM, GRU, and fixed-window MLP forecasters paired with Split Conformal, ACI, and post-shift oracle references.",
      "Includes Conformalized Quantile Regression (CQR) and zero-shot forecasts cached from Amazon Chronos-T5 Small.",
      "Evaluates abrupt and gradual shifts across synthetic AR(1), UCI Electricity, and ENTSO-E load datasets.",
      "Measures rolling coverage, trough recovery time, prediction-interval width, and miscoverage streaks across multiple random seeds.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "NumPy",
      "pandas",
      "Conformal Prediction",
      "LSTM",
      "Chronos",
    ],
    links: [],
  },
  {
    slug: "tracking-through-occlusion",
    number: "08",
    title: "Tracking Through Occlusion",
    blurb:
      "Tracking moving objects behind barriers using recurrent spiking neural networks.",
    category: "Machine learning",
    tags: ["PyTorch", "snnTorch", "OpenCV", "pytest"],
    featured: false,
    repo: "Tracking-Through-Occlusion",
    branch: "main",
    role: "Built the recurrent SNN model, training script, state-reset ablation, and spike counting.",
    summary:
      "Compares a recurrent leaky integrate-and-fire spiking neural network (SNN) against a CNN-GRU, Kalman filter tracker, and last-position baseline on videos with full object occlusion.",
    details: [
      "Evaluated on 1,000 generated 40-frame videos with hidden durations of 0 to 12 frames (12-frame occlusion held out from training).",
      "Maintains object position through occlusion via recurrent membrane state: 2.07 +/- 0.31 px hidden-frame error vs. 11.30 +/- 0.30 px when internal state is reset at occlusion onset.",
      "Intact SNN fails to re-lock on 0.7% of videos after reappearance compared to 43% when state is reset, and beats last-position error on hidden frames by 4.3 px.",
      "Overall mean error is 2.40 +/- 0.13 px across 3 seeds, trading visible-frame precision (2.51 px vs. 0.10 px Kalman) while testing internal memory persistence.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "snnTorch",
      "NumPy",
      "OpenCV",
      "pytest",
    ],
    links: [],
    cover: {
      src: "/images/projects/tracking-through-occlusion.gif",
      kind: "screenshot",
      alt: "Animated comparison of recurrent spiking neural network tracking a moving disk across full occlusion.",
      provenance: "Copied from Tracking-Through-Occlusion docs/tracking_longest.gif.",
    },
  },
  {
    slug: "vouch",
    number: "09",
    title: "Vouch",
    blurb: "Scoped authorization and credential delegation for AI agents.",
    category: "AI agents",
    tags: ["Auth0 Token Vault", "Groq / LLaMA 3.3 70B", "Express"],
    featured: false,
    repo: "vouch",
    branch: "main",
    demo: "https://vouch-q017.onrender.com/",
    summary:
      "A control plane between AI agents and external APIs: an agent acts on GitHub and Linear through policy-checked delegations and Auth0 Token Vault without ever holding raw OAuth tokens.",
    details: [
      "Policy-as-code in .vouch.yml evaluates per-action allow, deny, and human step-up approval rules before executing actions.",
      "Issues Auth0 M2M identities and executes GitHub and Linear operations through Token Vault connected accounts.",
      "Includes a Groq / LLaMA 3.3 70B agent CLI/SDK and a React + Vite dashboard with live audit streams and step-up approvals.",
      "Deployed to Render with an Express API serving the dashboard and runtime configuration.",
    ],
    stack: [
      "Auth0 Token Vault",
      "Groq / LLaMA 3.3 70B",
      "React",
      "Vite",
      "Express",
      "Node.js",
      "Render",
    ],
    links: [],
  },
  {
    slug: "skillgap",
    number: "10",
    title: "SkillGap",
    blurb: "Résumé and job skill analysis with grounded interview practice.",
    category: "Applied AI",
    tags: ["Next.js", "Supabase", "Gemini 2.5 Flash"],
    featured: false,
    repo: "SkillGap",
    branch: "main",
    summary:
      "Parses PDF résumés, compares them against target job descriptions to identify skill gaps, generates learning roadmaps, and runs a mock interview chat grounded in the candidate's résumé.",
    details: [
      "Extracts structured skills and experience from uploaded PDF résumés using pdf.js and Gemini 2.5 Flash.",
      "Computes job-match scores and surfaces missing skills with tailored step-by-step learning paths.",
      "Runs an interactive mock interview simulator that asks questions anchored to the candidate's résumé and returns feedback.",
      "Persists profiles, résumés, applications, and interview sessions in Supabase PostgreSQL with Row Level Security.",
    ],
    stack: [
      "Next.js",
      "React",
      "Supabase",
      "PostgreSQL",
      "Gemini 2.5 Flash",
      "Tailwind CSS",
    ],
    links: [],
  },
  {
    slug: "vtrack",
    number: "11",
    title: "VTrack",
    blurb: "Computer vision for traffic detection, tracking, and speed estimation.",
    category: "Computer vision",
    tags: ["YOLOv8", "ByteTrack", "FastAPI", "React Three Fiber"],
    featured: false,
    repo: "Vtrack-Traffic_Analysis_System",
    branch: "main",
    demo: "https://vtrack-traffic-analysis-system.vercel.app",
    summary:
      "Traffic video analytics combining multi-class vehicle detection and frame-to-frame tracking with camera calibration, heatmaps, and an interactive 3D web dashboard.",
    details: [
      "Detects cars, trucks, buses, and motorcycles using YOLOv8s and tracks vehicle identities across frames with ByteTrack.",
      "Estimates speeds from user-set pixels-per-meter calibration, plots traffic heatmaps, and counts crossings on directional virtual lines.",
      "Runs a Dockerized FastAPI and OpenCV inference backend on Hugging Face Spaces with metadata and storage in Supabase.",
      "Renders analytics, calibration tools, and 3D scene visualizations in a React, Vite, and React Three Fiber frontend on Vercel.",
    ],
    stack: [
      "YOLOv8",
      "ByteTrack",
      "OpenCV",
      "Ultralytics",
      "FastAPI",
      "React",
      "Vite",
      "React Three Fiber",
      "Supabase",
      "Docker",
    ],
    links: [],
    cover: {
      src: "/images/projects/vtrack.png",
      kind: "frame",
      alt: "Traffic intersection output frame showing YOLOv8 bounding boxes, ByteTrack vehicle IDs, and estimated speeds.",
      provenance: "Captured from assets/projects/vtrack-source.png.",
    },
  },
  {
    slug: "redirectiq",
    number: "12",
    title: "RedirectIQ",
    blurb: "Standardized backend framework and reverse proxy benchmark.",
    category: "Systems & Performance",
    tags: ["Express", "Flask", "wrk", "Locust", "Docker"],
    featured: false,
    repo: "RedirectIQ-WebFrameworksComparison",
    branch: "main",
    summary:
      "Runs an identical URL shortener and analytics API across Node/Express, Python/Flask with Gunicorn, Nginx, and Apache proxies to compare throughput, tail latency, and error behavior under load.",
    details: [
      "Implements identical authentication, SQLite link storage, password-protected redirects, and A/B split endpoints across all four backend setups.",
      "Runs sustained concurrency sweeps from 1 to 500 virtual users with wrk, ab, and Locust across throughput, p50/p99 latency, and non-success rates.",
      "On the saved benchmark run, Node/Express reached 6,991 req/s peak throughput with 0% errors and 29.4 ms p99 latency at 100 concurrent users, compared to 543 req/s for Flask.",
      "Includes a React + Vite results dashboard visualizing scaling curves, summary metrics, and per-framework trade-offs.",
    ],
    stack: [
      "Node.js",
      "Express",
      "Flask",
      "Nginx",
      "Apache",
      "SQLite",
      "wrk",
      "Locust",
      "Docker",
      "React",
      "Vite",
    ],
    links: [],
  },
  {
    slug: "sunspot-transformer",
    number: "13",
    title: "Sunspot Transformer",
    blurb: "A GPT-style decoder in PyTorch for monthly sunspot forecasting.",
    category: "Machine learning",
    tags: ["PyTorch", "Transformers", "Time series"],
    featured: false,
    repo: "sunspot-transformer",
    branch: "main",
    summary:
      "A transformer decoder written from scratch in PyTorch, with no pre-trained models and no transformer libraries, trained autoregressively on 275 years of solar observations.",
    details: [
      "Given the last 128 months of sunspot activity, predicts the next month’s count autoregressively.",
      "100,161 parameters: 64-dim embeddings, 4 attention heads, 2 layers, 256-dim feedforward, causal masking with residuals and LayerNorm.",
      "Mean Absolute Error of 16.4 sunspots on a held-out validation set spanning 1973–2026, on a 0–398 scale.",
      "Ablations over attention heads and regularization on 3,329 monthly observations from SILSO (Royal Observatory of Belgium).",
    ],
    stack: ["PyTorch", "NumPy", "Google Colab", "SILSO dataset"],
    links: [
      {
        label: "Data source: SILSO",
        href: "https://www.sidc.be/SILSO/monthlyssnplot",
      },
    ],
  },
];

export const hackathons: HackathonEntry[] = [
  {
    name: "Celia",
    event: "Agentic Finance Hack by tokens& (NYC, Dec 2026)",
    href: "https://github.com/Anish0104/celia",
  },
  {
    name: "Breakframe",
    event: "Madison Avenue Media & Advertising Hackathon (NYC, Dec 2026)",
    href: "https://github.com/navneet404axl/breakframe",
  },
  {
    name: "Cerevia",
    event: "Sevaro Track, Rutgers Health Hack 2026",
    award: "1st Place",
    href: "https://github.com/RishiiShah/Health-Hack",
  },
  {
    name: "Oxyflame",
    event: "NASA Space Apps Challenge 2026 (NYC)",
    award: "Best Use of Science",
    href: "https://github.com/Anish0104/SpaceApps",
  },
  {
    name: "Prism",
    event: "Gemini 4 NYC Hackathon",
    href: "https://github.com/Anish0104/GoogleDeepmind",
  },
];

const COVER_PREFIX: Record<CoverKind, string> = {
  screenshot: "Screenshot.",
  frame: "Frame from the project's own output.",
};

export function coverAlt(cover: ProjectCover) {
  const prefix = COVER_PREFIX[cover.kind];
  return cover.alt.startsWith(prefix) ? cover.alt : `${prefix} ${cover.alt}`;
}

export function githubOwnerAndRepo(project: Project): { owner: string; repo: string } {
  if (project.repoUrl) {
    try {
      const parsed = new URL(project.repoUrl);
      const parts = parsed.pathname.replace(/^\/+|\/+$/g, "").split("/");
      if (parts.length >= 2) {
        return { owner: parts[0], repo: parts[1] };
      }
    } catch {
      // Fall back to default owner/repo if malformed.
    }
  }
  return { owner: OWNER, repo: project.repo };
}

export function githubUrl(project: Project) {
  return project.repoUrl ?? `https://github.com/${OWNER}/${project.repo}`;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
