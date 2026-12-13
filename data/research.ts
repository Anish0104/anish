/** Research: what is in progress and what came before. */

export type ResearchItem = {
  slug: string;
  title: string;
  /** Shown next to the dates, e.g. "Manuscript in preparation". */
  status?: string;
  where: string;
  dates: string;
  summary: string;
  methods: string[];
  links: { label: string; href: string }[];
  /** An interactive chart shown under the summary. */
  viz?: "aci" | "roc";
};

export const research: { heading: string; items: ResearchItem[] }[] = [
  {
    heading: "In progress",
    items: [
      {
        slug: "behrt",
        title: "Predicting blood-pressure control with a BEHRT-style transformer",
        status: "Manuscript in preparation (co-author)",
        where: "Office of Advanced Research Computing, Rutgers University (started at the MIARC Lab)",
        dates: "Jun 2026 – Present",
        summary:
          "Fine-tuning a transformer on longitudinal patient histories to predict whether blood pressure is controlled at the next reading. Test AUC-ROC 0.728 and AUC-PR 0.846, about 2.7 points of AUC-ROC above an XGBoost baseline, with a 0.004 gap between validation and test.",
        methods: ["PyTorch", "BEHRT", "Masked-token pretraining", "Slurm on A100/L40S", "XGBoost baseline", "Subgroup analysis"],
        links: [{ label: "Write-up", href: "/write-ups/behrt-blood-pressure" }],
        viz: "roc",
      },
      {
        slug: "aci",
        title: "How fast does adaptive conformal inference recover after time-series regime shifts?",
        where: "Machine Learning II, Rutgers University",
        dates: "Sep 2026 – Dec 2026",
        summary:
          "Across 425 trained configurations, split conformal coverage fell to 52% and 43% after injected shifts and never recovered, while adaptive conformal inference returned to about 90%. With the LSTM, the largest step size recovered 7 to 19 times faster than the smallest. The cost is easy to miss: at the larger step sizes, 41–51% of post-shift intervals were infinite, and post-shift width grew from 1.07× to 2.53× that of an oracle.",
        methods: [
          "Conformal prediction",
          "ACI",
          "CQR",
          "LSTM, GRU, MLP",
          "Chronos",
          "Synthetic, UCI and COVID-19 electricity load",
        ],
        links: [
          { label: "Report (PDF)", href: "/papers/aci-regime-shifts-report.pdf" },
          { label: "Repository", href: "https://github.com/Anish0104/Aci-regime-shifts" },
        ],
        viz: "aci",
      },
      {
        slug: "hallucination-survey",
        title: "When Models Confabulate: A Survey of Hallucination in Large Language Models",
        status: "Unpublished manuscript (sole author)",
        where: "Independent work, Rutgers University",
        dates: "2026",
        summary:
          "A survey of more than 110 papers. It separates faithfulness failures (the output contradicts or adds to the given context) from factuality failures (the output contradicts the world), and works through an example where a detector built for one gives the wrong signal on the other. It puts reported detection and mitigation numbers side by side, and gives code generation, machine translation, multimodal models, agents, and medical, legal and scientific use their own sections.",
        methods: ["Literature review", "Hallucination detection", "RAG", "Calibration", "Human evaluation"],
        links: [{ label: "Paper (PDF)", href: "/papers/llm-hallucination-survey.pdf" }],
      },
      {
        slug: "rubic",
        title: "Entropy analysis of resting-state fMRI for a brain-graph transformer",
        status: "Lab work",
        where: "RUBIC lab, Rutgers University",
        dates: "Fall 2026",
        summary:
          "Running region-of-interest Shannon entropy analysis on resting-state fMRI scans, as input to a brain-graph, brain-initialized transformer project.",
        methods: ["fMRI", "Shannon entropy", "ROI analysis", "Transformers"],
        links: [],
      },
    ],
  },
  {
    heading: "Earlier",
    items: [
      {
        slug: "snn",
        title: "Tracking objects through occlusion with recurrent spiking networks",
        status: "Course project",
        where: "Brain-Inspired Computing, Rutgers University",
        dates: "Fall 2026",
        summary:
          "A recurrent spiking network keeps tracking a moving object while it is hidden, with 2.07 px error on hidden frames against 11.30 px when its internal state is reset at the start of occlusion.",
        methods: ["snnTorch", "PyTorch", "Kalman and CNN-GRU baselines"],
        links: [
          { label: "Project", href: "/projects/tracking-through-occlusion" },
          { label: "Repository", href: "https://github.com/Anish0104/Tracking-Through-Occlusion" },
        ],
      },
      {
        slug: "imd",
        title: "Smart Weather Forecasting: an IoT decision support system",
        status: "Registered copyright, IP India LD-20250175526 (2025)",
        where: "India Meteorological Department (academic collaboration)",
        dates: "Sep 2024 – Jun 2025",
        summary:
          "A BiLSTM with multi-head attention trained on historical observations and live ESP8266 sensor data. On 666 held-out days, rainfall RMSE was 11.7% better than a persistence baseline, with higher MAE; persistence was better on the other 3 targets.",
        methods: ["BiLSTM", "Multi-head attention", "ESP8266", "MQTT", "Firebase"],
        links: [
          { label: "Paper (PDF)", href: "/papers/smart-weather-forecasting-paper.pdf" },
          { label: "Experience", href: "/experience" },
        ],
      },
    ],
  },
];
