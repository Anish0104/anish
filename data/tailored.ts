/**
 * Tailored views for applications: anishshirodkar.me/for/<slug>.
 *
 * Each one reorders the same real projects and skills for one role. Nothing
 * here adds a claim the rest of the site does not make. These pages are not
 * linked from the navigation and are marked noindex.
 */

export type Tailored = {
  slug: string;
  company: string;
  role: string;
  /** One or two sentences on why this work fits the role. Facts only. */
  pitch: string;
  projects: string[];
  skills: string[];
  /** Experience entries to show, by slug, in order. */
  experience: string[];
  showResearch?: boolean;
};

export const tailored: Tailored[] = [
  {
    slug: "nvidia",
    company: "NVIDIA",
    role: "Applied AI Engineer, New College Grad 2027",
    pitch:
      "I fine-tune transformers on GPUs and evaluate them carefully: a multi-stage Slurm workflow for BEHRT on A100 and L40S GPUs, a retrieval system with a measured +143% over BM25, and an agent evaluation harness that grades the steps, not just the outcome.",
    projects: ["agent-evaluation-platform", "semantic-search", "margin", "prism"],
    skills: ["machine-learning", "infrastructure", "llms-rag-agents", "languages"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
    showResearch: true,
  },
  {
    slug: "qualcomm",
    company: "Qualcomm",
    role: "Machine Learning Engineer, College Graduate",
    pitch:
      "My ML work runs from training to measurement: BEHRT fine-tuning on GPUs with a 0.004 validation-to-test gap, recurrent spiking networks for tracking through occlusion, and conformal prediction under distribution shift.",
    projects: ["semantic-search", "tracking-through-occlusion", "aci-regime-shifts", "vtrack"],
    skills: ["machine-learning", "vision", "languages", "infrastructure"],
    experience: ["oarc-rutgers", "miarc-rutgers", "imd"],
    showResearch: true,
  },
  {
    slug: "anthropic",
    company: "Anthropic",
    role: "Research Engineer / Scientist, Finetuning",
    pitch:
      "I care about whether a model's output can be trusted: Margin only answers with quoted evidence and declines otherwise, my agent harness catches agents that reach the right outcome the wrong way, and my clinical model work started by finding a label leak.",
    projects: ["agent-evaluation-platform", "margin", "aci-regime-shifts", "prism"],
    skills: ["machine-learning", "llms-rag-agents", "infrastructure", "languages"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
    showResearch: true,
  },
  {
    slug: "openai",
    company: "OpenAI",
    role: "Software Engineer, Applied Emerging Talent",
    pitch:
      "I build applied AI products end to end and measure them: a cited campus assistant, an agent evaluation harness, and hackathon products that won 1st place at Rutgers Health Hack and Best Use of Science at NASA Space Apps.",
    projects: ["agent-evaluation-platform", "margin", "cerevia", "oxyflame"],
    skills: ["llms-rag-agents", "backend", "frontend", "languages"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
  },
  {
    slug: "amazon",
    company: "Amazon",
    role: "Software Development Engineer, New Grad",
    pitch:
      "I write tested backend services and measure them under load: the same URL shortener in four stacks benchmarked from 1 to 500 concurrent users, a FastAPI evaluation service with PostgreSQL and migrations, and a retrieval API in Docker.",
    projects: ["redirectiq", "agent-evaluation-platform", "margin", "semantic-search"],
    skills: ["languages", "backend", "databases", "infrastructure", "testing"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
  },
  {
    slug: "bloomberg",
    company: "Bloomberg",
    role: "Software Engineer, 2027",
    pitch:
      "I like systems I can measure: backend frameworks benchmarked for throughput and tail latency, retrieval evaluated with NDCG and MRR, and an evaluation service whose graders were tested before they were trusted.",
    projects: ["redirectiq", "agent-evaluation-platform", "semantic-search", "margin"],
    skills: ["languages", "backend", "databases", "testing"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
  },
  {
    slug: "canonical",
    company: "Canonical",
    role: "Software Engineer, Python and Cloud",
    pitch:
      "Most of what I build is Python services that run in containers: FastAPI apps in Docker, batch jobs on a Slurm GPU cluster, and Docker Compose stacks with PostgreSQL.",
    projects: ["agent-evaluation-platform", "redirectiq", "margin", "semantic-search"],
    skills: ["languages", "infrastructure", "backend", "testing"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
  },
  {
    slug: "c3-ai",
    company: "C3 AI",
    role: "Forward Deployed Engineer, New Grad 2027",
    pitch:
      "I build for a real user under a deadline: Cerevia, a teleneurology command center that won 1st place at Rutgers Health Hack, where I built the operations logic, and a campus assistant that only answers with cited evidence.",
    projects: ["cerevia", "margin", "agent-evaluation-platform", "oxyflame"],
    skills: ["llms-rag-agents", "backend", "frontend", "languages"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
  },
  {
    slug: "silna",
    company: "Silna Health",
    role: "Applied AI Engineer",
    pitch:
      "Healthcare AI is where most of my work is: a BEHRT model predicting blood-pressure control from patient histories, a teleneurology command center that won 1st place at Rutgers Health Hack, and AI systems that cite their evidence or decline.",
    projects: ["cerevia", "margin", "agent-evaluation-platform", "prism"],
    skills: ["llms-rag-agents", "machine-learning", "backend", "languages"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
    showResearch: true,
  },
  {
    slug: "othello",
    company: "Othello",
    role: "Full-Stack Engineer",
    pitch:
      "I ship full products quickly: Next.js and FastAPI apps, a winning hackathon dashboard built in a weekend, and an AI-agent authorization layer with a live demo.",
    projects: ["cerevia", "vouch", "skillgap", "breakframe"],
    skills: ["frontend", "backend", "databases", "languages"],
    experience: ["oarc-rutgers", "miarc-rutgers"],
  },
];

export function getTailored(slug: string) {
  return tailored.find((t) => t.slug === slug);
}
