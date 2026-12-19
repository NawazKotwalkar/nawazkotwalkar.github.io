export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  impactMetric: string;
  impactLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  architecture: string[];
  liveUrl?: string;
  apiDocsUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Nawaz Kotwalkar',
  firstName: 'Nawaz',
  lastName: 'Kotwalkar',
  titles: [
    'Full-Spectrum Data Scientist',
    'BI Architect',
    'ML & AI Systems Engineer',
  ],
  location: 'Mumbai, India',
  availability: 'Open to Remote & Hybrid Roles',
  phone: '+91 8433534194',
  email: 'nawazkotwalkaroffice@gmail.com',
  github: 'https://github.com/NawazKotwalkar',
  linkedin: 'https://linkedin.com/in/nawazkotwalkar',
  website: 'https://nawazkotwalkar.github.io',
  summary:
    'Data Science graduate with hands-on experience in SQL, Python, Power BI, and predictive modeling. Built a live KPI dashboard for a UK healthcare insurance claims workflow, analyzed processing bottlenecks, and supported claims automation. Deployed end-to-end systems across healthcare, insurance, and data quality.',
  heroMetrics: [
    {
      value: 'Predictive ML',
      label: 'Modeling & Forecasting',
      detail: 'XGBoost • Scikit-learn • Drift Monitoring',
    },
    {
      value: 'BI & Analytics',
      label: 'Dashboards & Data Quality',
      detail: 'SQL • PostgreSQL • Power BI & DAX',
    },
    {
      value: 'GenAI & RAG',
      label: 'Grounded AI Systems',
      detail: 'Gemini API • ChromaDB • Source Citations',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Data Scientist Intern',
    company: 'Zeno Talent',
    location: 'Remote (UK Workflow)',
    period: 'Jan 2026 – Mar 2026',
    bullets: [
      'Built a live KPI dashboard on PostgreSQL and SQLAlchemy with 30-second auto-refresh, tracking auto-decision rates and fraud flags for a UK healthcare insurance claims workflow.',
      'Supported a claims auto-decisioning initiative (£0.10 vs £2.50 per claim, 96% cost reduction) projected to save £96K+ in Year 1, achieving 92% accuracy across 1,000 claims.',
      'Analyzed claim frequency and severity trends to surface processing bottlenecks and cost concentration; defined risk-flagging rules for human review and contributed Power BI layouts & DAX visuals.',
    ],
    tags: ['PostgreSQL', 'SQLAlchemy', 'Power BI', 'DAX', 'Claims Automation'],
  },
  {
    role: 'Data Analyst',
    company: 'Sami Infotech',
    location: 'Navi Mumbai',
    period: 'Aug 2024 – Jan 2026',
    bullets: [
      'Analyzed institutional operations data covering admissions, enrollment, attendance, fee collection, and course performance to guide management decisions.',
      'Cleaned and validated datasets in Excel, SQL, and Python (Pandas), performing exploratory data analysis to surface trends and operational anomalies.',
      'Built KPI dashboards in Power BI and Excel, producing periodic management reports on enrollment, revenue, and outstanding balances.',
      'Tracked fee collection, flagged overdue accounts, identified irregular attendance patterns for early intervention, and maintained audit-ready ERP & INR revenue records.',
    ],
    tags: ['Python (Pandas)', 'SQL', 'Power BI', 'Excel', 'ERP Analytics'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'datasentry',
    title: 'DataSentry',
    subtitle: 'Data Quality Auditing Platform',
    category: 'Data Engineering & Anomaly Detection',
    impactMetric: '0–100',
    impactLabel: 'Configurable Severity-Weighted Health Score',
    summary:
      'A full-stack data quality auditing engine that profiles datasets, detects nulls, duplicates, malformed formats, statistical outliers (IQR/Z-score), and multivariate anomalies (Isolation Forest), rolling every issue into a configurable 0–100 severity-weighted health score.',
    highlights: [
      'Cut manual data audit time from hours to seconds via a pure, decoupled Python engine.',
      'Automatically excludes near-unique ID columns from outlier checks to prevent false positives.',
      'Persists every audit run in PostgreSQL (Neon) to track health score and severity-weighted cost trends over time.',
      'Includes a zero-server CLI, FastAPI REST service, and live Streamlit dashboard.',
    ],
    stack: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Streamlit',
      'pytest',
    ],
    architecture: [
      'engine/ — Pure Python + Pandas + Isolation Forest audit core',
      'models/ — SQLAlchemy ORM & PostgreSQL persistence',
      'api/ — FastAPI service with Pydantic validation',
      'dashboard/ — Streamlit UI communicating via HTTP',
    ],
    liveUrl: 'https://datasentry.streamlit.app/',
    apiDocsUrl: 'https://datasentry-07z4.onrender.com/docs',
    githubUrl: 'https://github.com/NawazKotwalkar/DataSentry',
  },
  {
    id: 'caner',
    title: 'CanER',
    subtitle: 'Canadian Emergency Room Wait Time Predictor',
    category: 'Predictive ML & Geospatial BI',
    impactMetric: '<50ms',
    impactLabel: 'Inference Latency Across 50+ Hospitals',
    summary:
      'End-to-end machine learning platform predicting emergency room wait times across Canada using 10,000 synthetic patient records modeled on CIHI NACRS, helping patients choose faster ERs and hospitals optimize staffing.',
    highlights: [
      'Trained an XGBoost regressor (3,000 trees) benchmarked against a Linear Regression baseline across triage levels 1–5, hour, day, and season.',
      'Built an interactive hospital map, 4-hospital side-by-side comparison, peak-hour detector, and trend analytics views.',
      'Implemented production monitoring with MAE tracking, confidence intervals, and model drift detection.',
      'Dockerized FastAPI service with GitHub Actions CI/CD and persistent English/French bilingual UI.',
    ],
    stack: [
      'Python',
      'XGBoost',
      'Scikit-learn',
      'FastAPI',
      'Docker',
      'GitHub Actions',
    ],
    architecture: [
      'model/ — Serialized XGBoost (8MB) & 6 label encoders',
      'app.py — FastAPI backend serving predictions & analytics',
      'templates/ & static/ — Bilingual EN/FR interactive dashboard',
      '.github/workflows/ — Automated Docker CI/CD to Render',
    ],
    liveUrl: 'https://caner.onrender.com',
    githubUrl: 'https://github.com/NawazKotwalkar/CanER',
  },
  {
    id: 'policy-rag',
    title: 'Health Insurance Policy Q&A Bot',
    subtitle: 'Grounded RAG Assistant with Page Citations',
    category: 'Generative AI & Vector Search',
    impactMetric: '100%',
    impactLabel: 'Source-Grounded Answers with Citations',
    summary:
      'Context-aware Retrieval-Augmented Generation (RAG) chatbot that ingests dense health insurance policy PDFs (CMS SBC & Niva Bupa), embeds overlapping semantic chunks into ChromaDB, and answers coverage questions strictly from official clauses.',
    highlights: [
      'Solves keyword mismatch (e.g., "pregnancy" vs "maternity") using Google Gemini semantic embeddings.',
      'Chunks policy PDFs into 800-character overlapping windows via pypdf to preserve clause context.',
      'Retrieves top-5 nearest-neighbor chunks from ChromaDB and enforces strict source-only prompting with page citations.',
      'Built with a mobile-first, glassmorphic Streamlit interface.',
    ],
    stack: [
      'Python',
      'Google Gemini API',
      'ChromaDB',
      'RAG',
      'pypdf',
      'Streamlit',
      'Vector Embeddings',
    ],
    architecture: [
      'ingestion/extract.py — PDF text extraction & overlapping chunking',
      'ingestion/build_index.py — Gemini Embedding API → ChromaDB',
      'rag/query.py — Top-5 semantic retrieval & strict citation prompt',
      'app/streamlit_app.py — Custom glassmorphic chat interface',
    ],
    githubUrl: 'https://github.com/NawazKotwalkar',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming & Databases',
    items: ['Python', 'SQL', 'Pandas', 'NumPy', 'SciPy', 'R', 'PostgreSQL', 'MySQL', 'SQLAlchemy'],
  },
  {
    category: 'Analytics & Machine Learning',
    items: [
      'EDA',
      'Statistical Analysis',
      'Data Quality Auditing',
      'KPI Reporting',
      'Feature Engineering',
      'Regression',
      'Scikit-learn',
      'XGBoost',
      'Anomaly Detection',
    ],
  },
  {
    category: 'Generative AI & LLM Engineering',
    items: [
      'OpenAI & Anthropic APIs',
      'Gemini API',
      'RAG Architecture',
      'ChromaDB',
      'Vector Embeddings',
      'AI Agents & Function Calling',
      'Prompt Engineering',
      'LLM Evaluation',
    ],
  },
  {
    category: 'BI, Visualization & MLOps',
    items: [
      'Power BI & DAX',
      'Tableau',
      'Excel',
      'Plotly & Matplotlib',
      'FastAPI',
      'Streamlit',
      'Docker',
      'GitHub Actions',
      'pytest',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Sc. Data Science',
  university: 'University of Mumbai',
  college: 'N.G. Acharya & D. K. Marathe College',
  period: '2023 – 2026',
  cgpi: '7.67',
};

export interface CertificationItem {
  title: string;
  url: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Deloitte Australia Data Analytics Job Simulation',
    url: 'https://drive.google.com/file/d/1SQxepn-MsAWliOnanNAtP9eUAgiTM57I/view?usp=sharing',
  },
  {
    title: 'Python Certification',
    url: 'https://drive.google.com/file/d/1Xm1iaRsvS5VTre2kNjPQGFFm8rG1KL__/view?usp=sharing',
  },
  {
    title: 'Data Science Internship Certificate',
    url: 'https://drive.google.com/file/d/19M2oDw1La95ASSBKwGMYmwngqGv9D8Cm/view?usp=sharing',
  },
  {
    title: 'Advanced Diploma in Multilingual Programming',
    url: 'https://drive.google.com/file/d/1dyYTTPOWS1lpNMIwcG1tAGivPafvHRzq/view?usp=sharing',
  },
];
