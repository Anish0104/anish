/**
 * Research, by status. Statuses are kept literal: nothing is called
 * published, submitted or accepted until it is.
 */

export type ResearchItem = {
  slug: string;
  title: string;
  status: string;
  where: string;
  dates: string;
  summary: string;
  methods: string[];
  links: { label: string; href: string }[];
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
      },
      {
        slug: "aci",
        title: "Adaptive conformal prediction under time-series regime shifts",
        status: "Course project, continuing as an independent study in Spring 2027",
        where: "Machine Learning II, Rutgers University",
        dates: "Sep 2026 – Present",
        summary:
          "How quickly does adaptive conformal inference recover its target coverage after abrupt and gradual shifts in mean and variance, and what does that cost in interval width? Compared against split conformal, with conformalized quantile regression as a second score and Chronos as a second forecaster.",
        methods: ["Conformal prediction", "ACI", "CQR", "LSTM", "Chronos", "Synthetic and real time series"],
        links: [{ label: "Repository", href: "https://github.com/Anish0104/Aci-regime-shifts" }],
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
    heading: "Next",
    items: [
      {
        slug: "rashomon",
        title: "When equally good models disagree: Rashomon sets for LLM abstention",
        status: "Planning",
        where: "Personal research",
        dates: "2027",
        summary:
          "Many different models can be almost equally accurate on the same data. I want to test whether disagreement across that set is a useful signal for when a language model should decline to answer.",
        methods: ["Rashomon sets", "Abstention", "LLM evaluation"],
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
        links: [{ label: "Experience", href: "/experience" }],
      },
    ],
  },
];
