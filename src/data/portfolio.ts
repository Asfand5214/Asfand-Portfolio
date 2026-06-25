// All site content lives here, grounded in the CV + the public GitHub repos
// at github.com/Asfand5214. Keeping it in one typed file makes the 3D scene
// and the DOM sections share a single source of truth.

export const GITHUB = "https://github.com/Asfand5214";

export const profile = {
  name: "Muhammad Asfand Khan",
  role: "Data Scientist / Data Engineer",
  tagline: "Turning noisy, real-world data into decisions.",
  blurb:
    "Data scientist with 3+ years turning messy, real-world data into decisions through experimentation and applied statistics — from hypothesis to metric selection to a clear recommendation. Google-certified in Advanced Data Analytics, and an early adopter of AI-assisted analytical workflows that move fast without losing rigor.",
  location: "Remote · Lahore, PK",
  email: "asfandkhan@yahoo.com",
  phone: "+92 320 7179848",
  links: {
    github: GITHUB,
    linkedin: "https://linkedin.com/in/muhammad-asfand-khan-37523081",
    portfolio: "https://asfand5214.github.io/Asfand-Portfolio",
  },
};

export const stats = [
  { value: "3+", label: "years in data" },
  { value: "15", label: "public repos" },
  { value: "4", label: "Google / SUNY certs" },
  { value: "∞", label: "hypotheses tested" },
];

export type Domain =
  | "Geospatial"
  | "Deep Learning"
  | "NLP"
  | "Experimentation"
  | "Forecasting"
  | "Data Engineering";

// Warm, earthy, low-saturation ramp — no rainbow. Gold is the signature
// accent (Geospatial); the rest are muted clay / sage / wheat / mauve.
export const domainColor: Record<Domain, string> = {
  Geospatial: "#c8a86e",
  "Deep Learning": "#b58a72",
  NLP: "#8fa395",
  Experimentation: "#c4b08a",
  Forecasting: "#a98c9a",
  "Data Engineering": "#9fb0a0",
};

export type Project = {
  id: string;
  title: string;
  domain: Domain;
  blurb: string;
  tech: string[];
  repo?: string;
  featured?: boolean;
  // planet placement in the projects galaxy
  orbit: number; // radius
  size: number; // planet radius
  speed: number; // angular velocity
  phase: number; // starting angle (radians)
  incline: number; // orbital tilt
};

export const projects: Project[] = [
  {
    id: "fmcg-score",
    title: "FMCG Supplier–Buyer Scoring Engine",
    domain: "Experimentation",
    blurb:
      "At Wabel, built a scoring tool that scrapes and filters the relevant FMCG suppliers and buyers, then ranks each match on key business metrics — surfacing the highest-fit pairs to power the buyer–supplier matching system.",
    tech: ["Python", "Web Scraping", "Scoring Model", "pandas"],
    featured: true,
    orbit: 4.6,
    size: 0.6,
    speed: 0.24,
    phase: 1.4,
    incline: 0.1,
  },
  {
    id: "pv-analytics",
    title: "PV / Energy Analytics Platform",
    domain: "Data Engineering",
    blurb:
      "Built analytics software over large-scale industrial PV/solar datasets — cloud ETL pipelines that parse and transform structured and unstructured sensor data into reliable feeds for downstream performance analytics.",
    tech: ["Python", "ETL", "Cloud Pipelines", "Time Series"],
    featured: true,
    orbit: 6.0,
    size: 0.56,
    speed: 0.18,
    phase: 3.5,
    incline: -0.14,
  },
  {
    id: "powerbi-ticketing",
    title: "Power BI Reporting — Ticketing",
    domain: "Data Engineering",
    blurb:
      "Extracted and modelled data straight from the production database and presented it through interactive Power BI dashboards for a ticketing company — turning raw operational data into decision-ready reporting.",
    tech: ["SQL", "Power BI", "ETL", "Data Modeling"],
    orbit: 7.8,
    size: 0.48,
    speed: 0.15,
    phase: 5.5,
    incline: 0.2,
  },
  {
    id: "uhi",
    title: "Urban Heat Island — Lahore",
    domain: "Geospatial",
    blurb:
      "Mapped surface-temperature hot-spots across Lahore from Landsat 8 thermal bands, converting raw radiance to land-surface temperature and correlating heat with built-up density.",
    tech: ["Landsat 8", "Python", "Rasterio", "GeoPandas"],
    repo: "Urban-Heat-Island-UHI-Assessment-in-Lahore-Using-Landsat-8-Thermal-Imagery",
    featured: true,
    orbit: 7.2,
    size: 0.62,
    speed: 0.16,
    phase: 0.2,
    incline: 0.12,
  },
  {
    id: "lulc",
    title: "Land-Use / Land-Cover Classification",
    domain: "Geospatial",
    blurb:
      "Classified terrain into land-cover classes using spectral indices (NDVI, NDBI, NDWI) and supervised learning on multi-band satellite imagery.",
    tech: ["Spectral Indices", "scikit-learn", "Remote Sensing"],
    repo: "Land-Use-and-Land-Cover-LULC-Classification-with-spectral-Indices",
    featured: true,
    orbit: 5.4,
    size: 0.5,
    speed: 0.22,
    phase: 2.1,
    incline: -0.18,
  },
  {
    id: "veg",
    title: "Urban Vegetation & Urbanization Index",
    domain: "Geospatial",
    blurb:
      "Quantified the tug-of-war between green cover and urban sprawl with vegetation indices, tracking how a city's built footprint expands over time.",
    tech: ["NDVI", "Python", "Jupyter"],
    repo: "Urban-Vegetation-and-Urbanization-Index",
    orbit: 9.0,
    size: 0.44,
    speed: 0.12,
    phase: 4.0,
    incline: 0.22,
  },
  {
    id: "kmeans",
    title: "Geospatial Clustering of Countries",
    domain: "Geospatial",
    blurb:
      "Unsupervised K-Means over socio-economic indicators to group countries into development clusters — choosing k with the elbow & silhouette, then mapping the result.",
    tech: ["K-Means", "scikit-learn", "Choropleth"],
    repo: "Geospatial-Clustering-of-Countries-using-K-Means-Algorithm",
    orbit: 6.3,
    size: 0.48,
    speed: 0.19,
    phase: 5.2,
    incline: -0.1,
  },
  {
    id: "brain",
    title: "Brain Tumor Detection (CNN)",
    domain: "Deep Learning",
    blurb:
      "Convolutional neural network that detects and classifies tumors from MRI scans, with careful validation to keep false negatives honest on imbalanced medical data.",
    tech: ["CNN", "TensorFlow", "Keras", "OpenCV"],
    repo: "Brain-Tumor-Detection",
    featured: true,
    orbit: 8.1,
    size: 0.66,
    speed: 0.14,
    phase: 1.1,
    incline: 0.3,
  },
  {
    id: "ocr",
    title: "OCR Document Extraction",
    domain: "Deep Learning",
    blurb:
      "End-to-end pipeline that turns scanned documents into structured fields — detection, OCR, and post-processing to automate dull data entry.",
    tech: ["OCR", "Tesseract", "OpenCV", "Python"],
    repo: "OCR-Based-Document-Data-Extraction-System",
    orbit: 6.8,
    size: 0.5,
    speed: 0.2,
    phase: 3.3,
    incline: -0.26,
  },
  {
    id: "abtest",
    title: "A/B Testing Analysis",
    domain: "Experimentation",
    blurb:
      "End-to-end experiment readout: hypothesis, metric selection, and significance testing with attention to variance, effect size, and the trade-offs behind the call.",
    tech: ["Hypothesis Testing", "pandas", "SciPy", "Statsmodels"],
    repo: "A-B-Testing-Analysis",
    featured: true,
    orbit: 4.4,
    size: 0.56,
    speed: 0.26,
    phase: 0.8,
    incline: 0.05,
  },
  {
    id: "sp500",
    title: "Media Impact on the S&P 500",
    domain: "NLP",
    blurb:
      "Linked traditional & social-media signals to market movement — NLP sentiment features tested against index returns to separate noise from signal.",
    tech: ["NLP", "Sentiment", "Time Series", "Python"],
    repo: "Multivariate-Market-Data-for-Financial-Trends",
    orbit: 7.6,
    size: 0.46,
    speed: 0.15,
    phase: 4.7,
    incline: -0.2,
  },
  {
    id: "stock",
    title: "Stock Price Prediction",
    domain: "Forecasting",
    blurb:
      "Sequence models forecasting price trends, framed as an honest exercise in evaluation — backtesting and baselines over wishful accuracy.",
    tech: ["LSTM", "TensorFlow", "Forecasting"],
    repo: "StockPrediction",
    orbit: 5.9,
    size: 0.42,
    speed: 0.23,
    phase: 2.7,
    incline: 0.16,
  },
  {
    id: "linreg",
    title: "Predictive Modeling — Regression",
    domain: "Forecasting",
    blurb:
      "Linear-regression modeling done properly: diagnostics, assumption checks, and confidence intervals around every coefficient.",
    tech: ["Regression", "Statsmodels", "Inference"],
    repo: "Predictive-Modeling-with-Linear-Regression",
    orbit: 4.9,
    size: 0.4,
    speed: 0.28,
    phase: 5.9,
    incline: -0.14,
  },
];

export type Experience = {
  role: string;
  company: string;
  meta: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Data Scientist / Data Engineer",
    company: "Wabel",
    meta: "France · Remote",
    period: "Mar 2026 — Present",
    current: true,
    points: [
      "Designed & analyzed A/B experiments on a buyer–supplier matching system — defining hypotheses, success metrics, and evaluation windows.",
      "Built a data-driven scoring model on key business metrics, translating evidence into clear product recommendations.",
      "Shipped dashboards and decision-focused readouts that drove direction, not just reporting, for non-technical audiences.",
    ],
  },
  {
    role: "Data Scientist (Part-time)",
    company: "MasterLinks",
    meta: "Lahore · Remote",
    period: "Sep 2024 — Present",
    current: true,
    points: [
      "Ran experiments and statistical analyses on noisy, incomplete data to quantify opportunities and inform decisions.",
      "Selected appropriate metrics and methods, communicating uncertainty and limitations to non-technical stakeholders.",
      "Used AI-assisted tooling to accelerate hypothesis testing and narrative summaries while keeping statistical rigor.",
    ],
  },
  {
    role: "Data Engineer",
    company: "Nastron Solutions",
    meta: "Lahore · Onsite",
    period: "Jul 2025 — Mar 2026",
    points: [
      "Built cloud data pipelines and ETL on large-scale industrial PV/energy datasets — structured and unstructured.",
      "Automated parsing, transformation, and storage, improving reliability of data feeding experimentation and analytics.",
    ],
  },
  {
    role: "Data Scientist / ML Engineer",
    company: "Freelance",
    meta: "Remote",
    period: "Sep 2023 — Aug 2024",
    points: [
      "Built and validated predictive models across domains with rigorous evaluation on messy, real-world data.",
      "Developed NLP & AI solutions — sentiment analysis, chatbots — and communicated insight through clear visuals.",
    ],
  },
];

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Experimentation & Decision Science",
    items: [
      "A/B Testing",
      "Experimental Design",
      "Hypothesis Formulation",
      "Metric Selection",
      "Causal Reasoning",
    ],
  },
  {
    title: "Applied Statistics",
    items: [
      "Hypothesis Testing",
      "Confidence Intervals",
      "Variance & Effect Size",
      "Regression",
      "Statistical Inference",
      "Forecasting",
    ],
  },
  {
    title: "Programming & Data",
    items: ["SQL", "Python", "pandas", "NumPy", "scikit-learn", "BigQuery", "ETL"],
  },
  {
    title: "AI-Enabled Analysis",
    items: ["LLM-assisted analysis", "NLP", "Predictive Modeling", "TensorFlow", "PyTorch"],
  },
  {
    title: "Geospatial",
    items: ["Landsat 8", "Spectral Indices", "Remote Sensing", "Choropleth", "GeoPandas"],
  },
  {
    title: "Communication",
    items: ["Executive PowerPoint", "Excel Modeling", "Dashboards", "Stakeholder Storytelling"],
  },
];

export const certifications = [
  {
    title: "Google Advanced Data Analytics",
    issuer: "Google",
    note: "Regression · statistical testing · experimentation",
  },
  { title: "Google Project Management", issuer: "Google", note: "Professional Certificate" },
  {
    title: "Data-Driven Decision Making (DDDM)",
    issuer: "University at Buffalo, SUNY",
    note: "Specialization",
  },
  {
    title: "Data Engineering & ML on GCP",
    issuer: "Google Cloud",
    note: "Big Data · ML pipelines",
  },
];

export const education = {
  degree: "B.S. Computer Science",
  school: "Bahria University",
  period: "2021 — 2025",
};
