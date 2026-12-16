/**
 * The home-page toolkit: a few tools per kind of work, each with its logo.
 * `match` lists the strings that count as this tool in a project's stack or
 * tags, or a research item's methods; the "used in" list is computed from
 * those, so a tile never claims a project the data doesn't show.
 */

export type Tool = {
  name: string;
  /** Key in lib/tool-icons.ts; tools without a logo get a monogram tile. */
  icon?: string;
  monogram?: string;
  match: string[];
};

export type ToolRow = {
  id: string;
  label: string;
  tools: Tool[];
  proof?: { text: string; href: string };
};

export const toolRows: ToolRow[] = [
  {
    id: "models",
    label: "Train and evaluate models",
    tools: [
      { name: "PyTorch", icon: "pytorch", match: ["PyTorch"] },
      { name: "Hugging Face", icon: "huggingface", match: ["Hugging Face", "Transformers", "BEHRT"] },
      { name: "scikit-learn", icon: "scikitlearn", match: ["scikit-learn"] },
      { name: "XGBoost", monogram: "XG", match: ["XGBoost"] },
      { name: "NumPy", icon: "numpy", match: ["NumPy"] },
      { name: "pandas", icon: "pandas", match: ["pandas"] },
      { name: "Slurm", monogram: "Sl", match: ["Slurm"] },
      { name: "OpenCV", icon: "opencv", match: ["OpenCV"] },
    ],
    proof: { text: "BEHRT on A100/L40S GPUs: test AUC-ROC 0.728", href: "/research" },
  },
  {
    id: "llm",
    label: "LLMs and retrieval",
    tools: [
      { name: "Ollama", icon: "ollama", match: ["Ollama"] },
      { name: "Gemini", icon: "googlegemini", match: ["Gemini"] },
      { name: "sentence-transformers", monogram: "ST", match: ["sentence-transformers"] },
      { name: "Qdrant", icon: "qdrant", match: ["Qdrant"] },
      { name: "Workers AI", icon: "cloudflare", match: ["Cloudflare Workers AI", "Cloudflare Vectorize", "Vectorize"] },
      { name: "YOLO", icon: "ultralytics", match: ["Ultralytics", "YOLO"] },
    ],
    proof: { text: "Margin: Hit@1 77.5% → 90.0% with a reranker", href: "/projects/margin" },
  },
  {
    id: "ship",
    label: "Ship products",
    tools: [
      { name: "FastAPI", icon: "fastapi", match: ["FastAPI"] },
      { name: "React", icon: "react", match: ["React"] },
      { name: "Next.js", icon: "nextdotjs", match: ["Next.js"] },
      { name: "PostgreSQL", icon: "postgresql", match: ["PostgreSQL"] },
      { name: "Supabase", icon: "supabase", match: ["Supabase"] },
      { name: "Docker", icon: "docker", match: ["Docker"] },
      { name: "Tailwind", icon: "tailwindcss", match: ["Tailwind CSS"] },
      { name: "pytest", icon: "pytest", match: ["pytest"] },
    ],
    proof: { text: "Cerevia: 1st Place, Rutgers HealthHack 2026", href: "/projects/cerevia" },
  },
  {
    id: "languages",
    label: "Languages",
    tools: [
      { name: "Python", icon: "python", match: ["Python"] },
      { name: "TypeScript", icon: "typescript", match: ["TypeScript"] },
      { name: "JavaScript", icon: "javascript", match: ["JavaScript"] },
      { name: "SQL", monogram: "SQL", match: ["SQL", "PostgreSQL", "SQLite", "MySQL"] },
      { name: "C++", icon: "cplusplus", match: ["C++"] },
      { name: "C", icon: "c", match: [] },
      { name: "Go", icon: "go", match: [] },
    ],
  },
];
