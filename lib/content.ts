import type { LucideIcon } from "lucide-react";
import {
  Code2,
  BrainCircuit,
  ScanEye,
  MessageSquareText,
  CloudCog,
  Workflow,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  PROJECTS                                                           */
/* ------------------------------------------------------------------ */
export type Project = {
  title: string;
  subtitle: string;
  overview: string;
  features: string[];
  tech: string[];
  github: string;
  /** Optional live demo URL. The demo button is hidden when omitted. */
  demo?: string;
  accent: string;
  /** Optional screenshot in /public (e.g. "/projects/recruitai.png"). Falls back to the mock dashboard when omitted. */
  image?: string;
};

export const projects: Project[] = [
  {
    title: "RecruitAI — AI-Powered Resume Screening Assistant",
    subtitle: "RAG · LLM · Recruitment Intelligence",
    overview:
      "A conversational AI assistant that ingests candidate resumes alongside a job description and answers natural-language recruiter queries — best-fit ranking, skill matching and gap analysis — in seconds instead of hours of manual reading.",
    features: [
      "Retrieval-augmented generation (RAG) pipeline",
      "LLM answers grounded in the real applicant pool",
      "Automated candidate ranking",
      "Per-resume skill-gap detection",
      "Tailored interview-question generation",
    ],
    tech: ["Python", "LLMs", "RAG", "Vector Search", "Streamlit"],
    github: "https://github.com/daniyalnawaz786",
    accent: "from-brand-500 to-accent-500",
    image: "/projects/recruitai.png",
  },
  {
    title: "AI Prescription Reader",
    subtitle: "Deep Learning · Transformer OCR",
    overview:
      "A deep learning system that decodes illegible, handwritten doctor prescriptions into clear, structured text identifying medicine names and dosages — aimed at reducing misreading errors and improving patient safety.",
    features: [
      "Microsoft TrOCR vision-transformer encoder + NLP decoder",
      "CNN-based image preprocessing stage",
      "NLP post-processing for higher accuracy",
      "Tested on real-world prescription samples",
    ],
    tech: ["PyTorch", "TrOCR", "Transformers", "OpenCV", "Python"],
    github: "https://github.com/daniyalnawaz786",
    accent: "from-fuchsia-500 to-brand-500",
  },
  {
    title: "Car Detection System using YOLO",
    subtitle: "Computer Vision · Real-Time Inference",
    overview:
      "A real-time car detection pipeline for images and video streams built on pretrained YOLO models with transfer learning, packaged for reproducible deployment anywhere.",
    features: [
      "Real-time detection on images & video",
      "Transfer learning on pretrained YOLO",
      "Full inference pipeline with post-processing",
      "Result visualization",
      "Dockerized for reproducible deployment",
    ],
    tech: ["YOLO", "OpenCV", "Python", "Docker", "Transfer Learning"],
    github: "https://github.com/daniyalnawaz786",
    accent: "from-emerald-500 to-brand-500",
  },
  {
    title: "AI Resume Skill Gap Analyzer",
    subtitle: "NLP · Automated Reporting",
    overview:
      "An NLP-powered resume analysis system that identifies skill gaps against target job roles, producing structured reports through a fully automated end-to-end workflow.",
    features: [
      "Skill-gap detection against target roles",
      "End-to-end automated workflow",
      "Structured reporting output",
      "SQL database for analysis history",
    ],
    tech: ["Python", "NLP", "SQL", "Automation"],
    github: "https://github.com/daniyalnawaz786",
    accent: "from-amber-500 to-fuchsia-500",
  },
  {
    title: "Supermarket Recommendation & Forecasting System",
    subtitle: "Recommender Systems · Forecasting",
    overview:
      "A retail analytics engine combining collaborative filtering for product recommendations with sales forecasting, giving store managers a live view of inventory health and performance.",
    features: [
      "Collaborative-filtering recommendations",
      "Sales forecasting models",
      "Inventory analytics & restock alerts",
      "Interactive operations dashboard",
    ],
    tech: ["Python", "Pandas", "Scikit-Learn", "Streamlit", "SQL"],
    github: "https://github.com/daniyalnawaz786",
    demo: "https://hrixh7gujaghjzuwknucuz.streamlit.app/",
    accent: "from-brand-500 to-accent-500",
    image: "/projects/supermarket.png",
  },
  {
    title: "E-Commerce Customer Churn Prediction System",
    subtitle: "Machine Learning · Retention Analytics",
    overview:
      "A machine learning system that predicts which customers are likely to churn, segments the audience by behavior, and surfaces the retention actions most likely to keep revenue on the books.",
    features: [
      "Churn prediction model",
      "Customer segmentation",
      "Retention strategy insights",
      "Reproducible ML pipeline",
    ],
    tech: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
    github: "https://github.com/daniyalnawaz786",
    demo: "https://churnpredictiondashboardpy-8uucrlwb8mkqzmnp4ejkzo.streamlit.app/",
    accent: "from-fuchsia-500 to-brand-500",
    image: "/projects/churn.png",
  },
];

/* ------------------------------------------------------------------ */
/*  SKILLS — grouped by category                                       */
/* ------------------------------------------------------------------ */
export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Data",
    icon: Code2,
    skills: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib", "Feature Engineering", "EDA"],
  },
  {
    title: "ML / DL Frameworks",
    icon: BrainCircuit,
    skills: ["PyTorch", "TensorFlow", "Scikit-Learn", "Transfer Learning", "Fine-Tuning"],
  },
  {
    title: "Computer Vision & OCR",
    icon: ScanEye,
    skills: ["OpenCV", "YOLO", "Microsoft TrOCR", "Image Processing", "CNNs"],
  },
  {
    title: "NLP & LLMs",
    icon: MessageSquareText,
    skills: ["RAG Pipelines", "LLM Applications", "Transformers", "Vector Search"],
  },
  {
    title: "Cloud, DevOps & MLOps",
    icon: CloudCog,
    skills: ["AWS / GCP", "Docker", "Docker Compose", "Linux", "Git & GitHub", "CI/CD"],
  },
  {
    title: "Automation & APIs",
    icon: Workflow,
    skills: ["n8n Workflows", "REST APIs", "Webhooks", "Playwright", "Streamlit"],
  },
];

/* ------------------------------------------------------------------ */
/*  EXPERIENCE                                                         */
/* ------------------------------------------------------------------ */
export type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    role: "Automation Engineer",
    company: "Scroll and Shop",
    period: "2 months",
    highlights: [
      "Built browser automation workflows in Python using Playwright to handle repetitive data-entry, navigation and form-submission tasks",
      "Developed Python scripts to scrape, extract and structure web data, replacing manual processes and reducing turnaround time",
      "Automated end-to-end task pipelines with scheduling and error handling, improving reliability and freeing up manual effort",
    ],
  },
];

export const careerFocus: string[] = [
  "Deep Learning",
  "Computer Vision",
  "MLOps",
  "Scalable Deployment",
  "Cloud Infrastructure",
  "Docker & Linux",
  "Automation",
  "AGI-focused Technologies",
];

/* ------------------------------------------------------------------ */
/*  ABOUT — focus areas                                                */
/* ------------------------------------------------------------------ */
export const focusAreas: string[] = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP & LLMs",
  "MLOps & Deployment",
  "Data Analytics",
];

export const stats: { value: string; label: string }[] = [
  { value: "6+", label: "End-to-end AI/ML projects" },
  { value: "3", label: "Live deployed applications" },
  { value: "15+", label: "Tools & frameworks in my stack" },
];
