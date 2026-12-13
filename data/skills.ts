import type { SupportingDocument } from "./documents";

export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
  /** Projects verified against data/projects.ts that use skills in this group. */
  usedIn?: { slug: string; title: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "C", "Go"],
  },
  {
    id: "machine-learning",
    label: "ML & deep learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face Transformers",
      "sentence-transformers",
      "scikit-learn",
      "XGBoost",
      "NumPy",
      "pandas",
      "LSTM / BiLSTM",
      "attention and transformers",
      "fine-tuning",
      "PPO",
      "DQN",
      "Stable-Baselines3",
      "Gymnasium",
      "conformal prediction",
      "spiking neural networks",
    ],
    usedIn: [
      {
        slug: "aci-regime-shifts",
        title: "Adaptive Conformal Prediction under Regime Shifts",
      },
      { slug: "tracking-through-occlusion", title: "Tracking Through Occlusion" },
      { slug: "sunspot-transformer", title: "Sunspot Transformer" },
    ],
  },
  {
    id: "llms-rag-agents",
    label: "LLMs, RAG & agents",
    items: [
      "RAG",
      "LangChain",
      "LLM tool calling",
      "agent evaluation",
      "prompt engineering",
      "Groq / LLaMA",
      "Ollama",
      "Gemini API",
      "OpenAI SDK",
      "OpenEnv",
      "Cloudflare Workers AI",
      "Hugging Face",
    ],
    usedIn: [
      { slug: "agent-evaluation-platform", title: "Agent Evaluation Platform" },
      { slug: "margin", title: "Margin" },
      { slug: "oxyflame", title: "Oxyflame" },
      { slug: "prism", title: "Prism" },
      { slug: "vouch", title: "Vouch" },
    ],
  },
  {
    id: "retrieval",
    label: "Retrieval & vector search",
    items: [
      "Qdrant",
      "ChromaDB",
      "Cloudflare Vectorize",
      "BM25",
      "cross-encoder reranking",
      "NDCG / MRR evaluation",
    ],
    usedIn: [
      { slug: "semantic-search", title: "Semantic Search" },
      { slug: "margin", title: "Margin" },
      { slug: "oxyflame", title: "Oxyflame" },
    ],
  },
  {
    id: "vision",
    label: "Computer vision",
    items: [
      "YOLOv8",
      "ByteTrack",
      "OpenCV",
      "Ultralytics",
      "Object detection",
      "Multi-object tracking",
    ],
    usedIn: [
      { slug: "vtrack", title: "VTrack" },
      { slug: "tracking-through-occlusion", title: "Tracking Through Occlusion" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      "FastAPI",
      "Flask",
      "Express",
      "Node.js",
      "Socket.IO",
      "REST APIs",
      "JWT / Auth0",
    ],
    usedIn: [
      { slug: "agent-evaluation-platform", title: "Agent Evaluation Platform" },
      { slug: "margin", title: "Margin" },
      { slug: "cerevia", title: "Cerevia" },
      { slug: "vouch", title: "Vouch" },
      { slug: "redirectiq", title: "RedirectIQ" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Streamlit",
      "Gradio",
      "Chart.js",
      "React Three Fiber",
      "shadcn/ui",
      "HTML5",
      "CSS3",
    ],
    usedIn: [
      { slug: "cerevia", title: "Cerevia" },
      { slug: "oxyflame", title: "Oxyflame" },
      { slug: "prism", title: "Prism" },
      { slug: "skillgap", title: "SkillGap" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: [
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "MySQL",
      "Supabase",
      "Supabase (PostgreSQL + RLS)",
      "MongoDB",
      "SQLite",
      "Firebase",
    ],
    usedIn: [
      { slug: "agent-evaluation-platform", title: "Agent Evaluation Platform" },
      { slug: "cerevia", title: "Cerevia" },
      { slug: "skillgap", title: "SkillGap" },
      { slug: "vtrack", title: "VTrack" },
      { slug: "redirectiq", title: "RedirectIQ" },
    ],
  },
  {
    id: "infrastructure",
    label: "Cloud, infra & MLOps",
    items: [
      "Docker",
      "GitHub Actions",
      "Linux",
      "Slurm (A100/L40S GPUs)",
      "Cloudflare Workers",
      "Render",
      "Vercel",
      "Hugging Face Spaces",
      "Weights & Biases",
      "Git",
      "AWS",
      "GCP",
      "Anaconda",
      "Model deployment",
      "Inference optimization",
    ],
    usedIn: [
      { slug: "agent-evaluation-platform", title: "Agent Evaluation Platform" },
      { slug: "semantic-search", title: "Semantic Search" },
      { slug: "oxyflame", title: "Oxyflame" },
      { slug: "vouch", title: "Vouch" },
      { slug: "vtrack", title: "VTrack" },
    ],
  },
  {
    id: "data-automation",
    label: "Data & automation tools",
    items: ["Tableau", "n8n", "Zapier", "Databricks"],
  },
  {
    id: "testing",
    label: "Testing",
    items: ["pytest", "Vitest", "Locust", "wrk"],
    usedIn: [
      { slug: "agent-evaluation-platform", title: "Agent Evaluation Platform" },
      { slug: "margin", title: "Margin" },
      { slug: "prism", title: "Prism" },
      { slug: "redirectiq", title: "RedirectIQ" },
    ],
  },
  {
    id: "scraping",
    label: "Scraping & automation",
    items: ["Playwright", "BeautifulSoup"],
  },
  {
    id: "hardware",
    label: "Hardware & IoT",
    items: ["ESP8266", "MQTT", "ESP32", "Raspberry Pi", "Arduino", "Sensors"],
  },
];

export type CourseworkGroup = { label: string; courses: string[] };

export type EducationEntry = {
  institution: string;
  credential: string;
  dates: string;
  detail?: string;
  note?: string;
  coursework?: CourseworkGroup[];
};

export const education: EducationEntry[] = [
  {
    institution: "Rutgers University, New Brunswick",
    credential: "MS Computer Science, AI & ML Track",
    dates: "September 2025 to Present",
    detail: "GPA 3.75 / 4",
    coursework: [
      {
        label: "Currently taking",
        courses: [
          "Machine Learning",
          "Brain Inspired Computing",
          "Software Engineering I",
        ],
      },
      {
        label: "Previously taken",
        courses: [
          "Introduction to Artificial Intelligence",
          "Massive Data Mining",
          "Operating System Design",
          "Database Systems for Data Science",
          "Internet Services",
          "Topics in Computers in Biomedicine",
        ],
      },
    ],
  },
  {
    institution:
      "Thakur College of Engineering & Technology, University of Mumbai",
    credential: "B.Tech, Internet of Things",
    dates: "December 2021 to May 2025",
    detail: "CGPA 9.50 / 10",
    note: "Ranked 2nd in the batch",
    coursework: [
      {
        label: "Coursework",
        courses: [
          "Artificial Intelligence",
          "Machine Learning",
          "Deep Learning",
          "Reinforcement Learning",
          "Foundation for Data Science",
          "Social Network Analysis",
          "Data Structures",
          "Database Management Systems",
          "Operating Systems",
          "Data Communication and Computer Networks",
          "Cryptography and Network Security",
          "Cloud Computing",
          "Microprocessor and Computer Organization",
          "Introduction to IoT and Sensor Technology",
          "IoT Networking and Protocols",
        ],
      },
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  description: string;
  skills: string[];
  credentialId?: string;
  source: "credential" | "website" | "linkedin-export" | "resume";
  documents: SupportingDocument[];
};

export const certifications: Certification[] = [
  {
    name: "Databricks Fundamentals Accreditation",
    issuer: "Databricks Academy",
    date: "Dec 2026",
    source: "credential",
    description:
      "Introductory accreditation covering Databricks workspace fundamentals, lakehouse concepts, and data workflows.",
    skills: ["Databricks", "Lakehouse"],
    documents: [],
  },
  {
    name: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic Education, via Skilljar",
    date: "11 March 2026",
    source: "credential",
    description:
      "Advanced Model Context Protocol concepts including multi-server orchestration, resource management, and AI tool integrations.",
    skills: ["MCP", "Multi-server orchestration", "AI tool integration"],
    documents: [
      {
        label: "Verify credential",
        href: "https://verify.skilljar.com/c/e2fnw8e3rqzj",
        kind: "link",
      },
    ],
  },
  {
    name: "Introduction to Agent Skills",
    issuer: "Anthropic Education, via Skilljar",
    date: "5 March 2026",
    source: "credential",
    description:
      "Foundational training on building and deploying agent skills, covering prompt engineering, tool use, and agentic workflows.",
    skills: ["Agent design", "Tool use", "Agentic workflows"],
    documents: [
      {
        label: "Verify credential",
        href: "https://verify.skilljar.com/c/6eoywixe3fv3",
        kind: "link",
      },
    ],
  },
  {
    name: "Fundamentals of LLMs, The LLM Course",
    issuer: "Hugging Face",
    date: "12 March 2026",
    source: "website",
    description:
      "The Fundamentals of LLMs module of The LLM Course, covering transformer architectures, tokenization, and LLM training.",
    skills: ["Transformers", "Tokenization", "LLM training"],
    documents: [],
  },
  {
    name: "AI Agents Fundamentals",
    issuer: "Hugging Face",
    source: "resume",
    description: "Hugging Face course covering AI agent workflows and tool use.",
    skills: ["AI agents", "Tool use"],
    documents: [],
  },
  {
    name: "AWS Educate: Getting Started with Compute",
    issuer: "Amazon Web Services",
    source: "website",
    description:
      "AWS Educate training badge covering cloud compute services including EC2, Lambda, and container deployments.",
    skills: ["EC2", "Lambda", "Cloud compute"],
    documents: [
      {
        label: "Verify credential",
        href: "https://www.credly.com/badges/31cbadf2-2174-4dd5-aace-7a44580e5997/linked_in_profile",
        kind: "link",
      },
    ],
  },
  {
    name: "Introduction to Generative AI Studio (Google Cloud course)",
    issuer: "Simplilearn",
    date: "April 2024",
    credentialId: "5051552",
    source: "linkedin-export",
    description:
      "Course-completion certificate for the Google Cloud Introduction to Generative AI Studio curriculum.",
    skills: ["Generative AI", "Google Cloud"],
    documents: [],
  },
  {
    name: "AI & Machine Learning with Azure (Codeless) workshop",
    issuer: "Thakur College of Engineering & Technology",
    date: "February 2023",
    source: "linkedin-export",
    description:
      "Departmental workshop on building AI and machine learning workflows on Azure.",
    skills: ["Azure", "No-code ML"],
    documents: [],
  },
];
