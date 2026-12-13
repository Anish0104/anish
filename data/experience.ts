import type { SupportingDocument } from "./documents";

export type Experience = {
  slug: string;
  role: string;
  organization: string;
  dates: string;
  location: string;
  summary: string;
  highlights: string[];
  documents?: SupportingDocument[];
  source: "resume" | "website";
};

export const experience: Experience[] = [
  {
    slug: "oarc-rutgers",
    role: "Research Assistant",
    organization: "Office of Advanced Research Computing (OARC), Rutgers University",
    dates: "Oct 2026 – Present",
    location: "New Brunswick, NJ",
    summary:
      "Multi-stage Slurm workflows for BEHRT fine-tuning and subgroup analysis of blood-pressure-control prediction from longitudinal EHR data.",
    highlights: [
      "Implemented a multi-stage Slurm workflow for BEHRT fine-tuning on Rutgers Amarel A100/L40S GPUs; evaluated test AUC-ROC 0.728 and AUC-PR 0.846 with a 0.004 validation-to-test gap.",
      "Running subgroup analysis of blood-pressure-control prediction across antihypertensive medication classes.",
      "Co-authoring a manuscript on transformer-based hypertension prediction from longitudinal EHR data.",
    ],
    source: "resume",
  },
  {
    slug: "miarc-rutgers",
    role: "AI/ML Research Intern",
    organization:
      "MIARC Lab, Rutgers Center for Biomedical Informatics and Health Artificial Intelligence",
    dates: "Jun 2026 – Sep 2026",
    location: "New Brunswick, NJ",
    summary:
      "Transformer-based approaches for hypertension prediction using longitudinal electronic health records.",
    highlights: [
      "Developing transformer-based approaches for hypertension prediction using longitudinal electronic health records.",
      "Structuring patient timelines across diagnoses, medications, laboratory results, vitals, and procedures.",
      "Building masked-language-modeling and preprocessing workflows for clinical sequence modeling.",
      "Working on clinical code grouping and consistent representation of information across health-data domains.",
    ],
    source: "resume",
  },
  {
    slug: "indian-meteorological-department",
    role: "ML Project Member (Academic Collaboration)",
    organization: "India Meteorological Department",
    dates: "Sep 2024 – Jun 2025",
    location: "Gujarat, India",
    summary:
      "BiLSTM with multi-head attention and ESP8266-to-Firebase IoT pipeline for Smart Weather Forecasting, registered as IP India copyright LD-20250175526 (2025).",
    highlights: [
      "Programmed ESP8266 sensor nodes in C++ that streamed readings over MQTT to Firebase.",
      "Built a BiLSTM with multi-head attention trained on historical observations plus live sensor data.",
      "Contributed to \"Smart Weather Forecasting\", registered with IP India as copyright LD-20250175526 (2025).",
      "Built the data pipeline on 3,339 daily Mumbai observations with 17 features, using chronological train/val/test splits and training-only scaling.",
      "On 666 held-out days, rainfall RMSE was 11.7% better than a persistence baseline (with higher MAE); persistence was better on the other 3 targets.",
      "Built the forecast dashboard with Next.js, Chart.js and FastAPI.",
    ],
    documents: [
      {
        label: "View copyright certificate",
        href: "/documents/imd-weather-forecasting-copyright.pdf",
        kind: "pdf",
      },
    ],
    source: "resume",
  },
  {
    slug: "cognorise-infotech",
    role: "Artificial Intelligence Intern",
    organization: "CognoRise InfoTech",
    dates: "April to May 2024",
    location: "Mumbai, India",
    summary:
      "Developed and optimised ML models for production, with experiments on preprocessing strategies and feature engineering pipelines.",
    highlights: [
      "Developed and optimised machine learning models for production use.",
      "Ran experiments on preprocessing strategies and feature engineering pipelines using NumPy and Pandas.",
    ],
    source: "website",
  },
];

export type Publication = {
  title: string;
  year: string;
  kind: string;
  registration: string;
  authors: string[];
  description: string;
  focus: string[];
  links: { label: string; href: string }[];
};

export const publications: Publication[] = [
  {
    title:
      "Smart Weather Forecasting: IoT-Integrated Decision Support System for Real-Time Analysis",
    year: "2025",
    kind: "Registered copyright work",
    registration:
      "IP India Copyright Registration No. LD-20250175526, registered 10 October 2025",
    authors: ["Shirodkar, A. V.", "and co-authors"],
    description:
      "Smart Weather Forecasting: IoT-Integrated Decision Support System for Real-Time Analysis. IP India Copyright Registration No. LD-20250175526 (2025), joint registration.",
    focus: ["Deep Learning", "IoT", "Meteorology", "BiLSTM"],
    links: [],
  },
];

export type TeachingRole = {
  course: string;
  title: string;
  points: string[];
};

export type TeachingEntry = {
  slug: string;
  organization: string;
  employment: string;
  dates: string;
  roles: TeachingRole[];
  documents: SupportingDocument[];
};

export const teaching: TeachingEntry[] = [
  {
    slug: "rutgers-teaching-assistant",
    organization: "Rutgers University\u2013New Brunswick",
    employment: "Part-time, remote",
    dates: "May 2026 to July 2026",
    roles: [
      {
        course: "CS 205",
        title: "Course Grader",
        points: [
          "Graded weekly discrete mathematics assignments covering rules of inference and rational-exponent proofs.",
          "Coordinated with the course staff on consistent rubrics and clear feedback across submissions.",
        ],
      },
      {
        course: "CS 210",
        title: "Course Grader",
        points: [
          "Graded Python notebook assignments covering regular expressions, log parsing, and data analysis with pandas and matplotlib.",
          "Authored and loaded Canvas quiz content, including question groups, image-based code snippets, and numeric-answer questions, collaborating with the professor on drafting and review before publication.",
        ],
      },
    ],
    documents: [],
  },
];

export type LeadershipEntry = {
  slug: string;
  role: string;
  organization: string;
  dates: string;
  description: string;
  documents: SupportingDocument[];
};

export const leadership: LeadershipEntry[] = [
  {
    slug: "late-knights-volunteer",
    role: "Volunteer",
    organization: "Late Knights, Rutgers University",
    dates: "Sep 2025 to Present",
    description:
      "Help plan and run late-night campus events, coordinate the logistics behind them, and create a welcoming, inclusive environment for students.",
    documents: [],
  },
  {
    slug: "iei-general-advisor",
    role: "General Advisor",
    organization: "Institute of Engineers India, TCET",
    dates: "Aug 2024 to Aug 2025",
    description:
      "Mentored the incoming leadership team on event planning, member engagement, and day-to-day chapter operations. Acted as the link to faculty coordinators, representing the chapter’s longer-term plans and keeping initiatives running across the handover.",
    documents: [],
  },
  {
    slug: "iei-president",
    role: "President",
    organization: "Institute of Engineers India, TCET",
    dates: "Aug 2023 to Aug 2024",
    description:
      "Led the engineering chapter for the year, running a core team of officers and organising workshops that connected coursework to practice. Managed the chapter’s tech fest, which drew over 5,000 attendees.",
    documents: [
      {
        label: "View appointment letter",
        href: "/documents/leadership/iei-tcet-president-appointment-2023.pdf",
        kind: "pdf",
      },
    ],
  },
  {
    slug: "tcet-editorial-associate",
    role: "Editorial Associate",
    organization: "IoT Department Magazine, TCET",
    dates: "Aug 2022 to Aug 2023",
    description:
      "Curated and edited technical writing from students and faculty, working alongside writers, designers, and advisors to put together a department publication on IoT research and departmental achievements.",
    documents: [],
  },
];
