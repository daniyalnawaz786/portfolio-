import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  LayoutDashboard,
  UserMinus,
  Sparkles,
  TrendingUp,
  BrainCircuit,
  PieChart,
  Bot,
  Target,
  Database,
  Layers,
  Cpu,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  SERVICES                                                           */
/* ------------------------------------------------------------------ */
export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Data Analytics",
    description:
      "Turn raw, messy data into clear insights with rigorous analysis that uncovers trends, opportunities and risks across your business.",
    icon: BarChart3,
  },
  {
    title: "BI Dashboards",
    description:
      "Interactive, real-time dashboards in Power BI and Streamlit that put the metrics that matter in front of every decision-maker.",
    icon: LayoutDashboard,
  },
  {
    title: "Customer Churn Prediction",
    description:
      "Machine learning models that flag at-risk customers early so you can act on retention before revenue walks out the door.",
    icon: UserMinus,
  },
  {
    title: "Recommendation Systems",
    description:
      "Personalized product recommendation engines that lift basket size, conversion and customer lifetime value.",
    icon: Sparkles,
  },
  {
    title: "Sales Forecasting",
    description:
      "Demand and revenue forecasting models that sharpen planning, inventory and budgeting decisions with confidence.",
    icon: TrendingUp,
  },
  {
    title: "Machine Learning Solutions",
    description:
      "End-to-end ML pipelines — from data prep and feature engineering to training, evaluation and production deployment.",
    icon: BrainCircuit,
  },
  {
    title: "Data Visualization",
    description:
      "Beautiful, intuitive visual stories that make complex data instantly understandable for technical and business audiences alike.",
    icon: PieChart,
  },
  {
    title: "Python Automation",
    description:
      "Custom Python automation that eliminates repetitive manual work, syncing data and generating reports on autopilot.",
    icon: Bot,
  },
];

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
  demo: string;
  accent: string;
  /** Optional screenshot in /public (e.g. "/projects/supermarket.png"). Falls back to the mock dashboard when omitted. */
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Smart Supermarket Recommendation & Inventory Advisor",
    subtitle: "Retail Intelligence Platform",
    overview:
      "An end-to-end retail intelligence platform that recommends the right products to the right shoppers while giving store managers a live view of inventory health and sales performance.",
    features: [
      "Product recommendation engine",
      "Inventory analytics & restock alerts",
      "Sales performance analysis",
      "Customer purchase insights",
      "Interactive operations dashboard",
    ],
    tech: ["Python", "Pandas", "Scikit-Learn", "Streamlit", "SQL"],
    github: "https://github.com/daniyalnawaz",
    demo: "https://hrixh7gujaghjzuwknucuz.streamlit.app/",
    accent: "from-brand-500 to-accent-500",
    image: "/projects/supermarket.png",
  },
  {
    title: "E-Commerce Customer Churn Prediction System",
    subtitle: "Retention & Growth Engine",
    overview:
      "A machine learning system that predicts which customers are likely to churn, segments the audience by behavior, and surfaces the retention actions most likely to keep revenue on the books.",
    features: [
      "Churn prediction model",
      "Customer segmentation",
      "Retention strategy insights",
      "Business intelligence dashboard",
      "Reproducible ML pipeline",
    ],
    tech: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
    github: "https://github.com/daniyalnawaz",
    demo: "https://churnpredictiondashboardpy-8uucrlwb8mkqzmnp4ejkzo.streamlit.app/",
    accent: "from-fuchsia-500 to-brand-500",
    image: "/projects/churn.png",
  },
];

/* ------------------------------------------------------------------ */
/*  SKILLS                                                             */
/* ------------------------------------------------------------------ */
export const skills: string[] = [
  "Python",
  "Pandas",
  "NumPy",
  "Scikit-Learn",
  "SQL",
  "Power BI",
  "Streamlit",
  "Docker",
  "Git",
  "FastAPI",
  "Machine Learning",
  "Data Analytics",
  "Data Visualization",
];

/* ------------------------------------------------------------------ */
/*  WHY WORK WITH ME                                                   */
/* ------------------------------------------------------------------ */
export type ValueProp = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const valueProps: ValueProp[] = [
  {
    title: "Business-Focused Solutions",
    description:
      "Every model and dashboard is built around a measurable business outcome — revenue, retention or efficiency — not just technical novelty.",
    icon: Target,
  },
  {
    title: "Data-Driven Decision Making",
    description:
      "I translate raw data into clear, actionable insights your team can confidently act on, replacing guesswork with evidence.",
    icon: Database,
  },
  {
    title: "Scalable Analytics Systems",
    description:
      "Pipelines and dashboards architected to grow with you — from a first proof of concept to production-grade systems.",
    icon: Layers,
  },
  {
    title: "Modern AI Technologies",
    description:
      "A pragmatic, current toolkit spanning machine learning, automation and BI — applied where it delivers real impact.",
    icon: Cpu,
  },
];

/* ------------------------------------------------------------------ */
/*  ABOUT — focus areas                                                */
/* ------------------------------------------------------------------ */
export const focusAreas: string[] = [
  "Data Science",
  "Machine Learning",
  "Data Analytics",
  "Business Intelligence",
  "AI Solutions",
  "Python Development",
];

export const stats: { value: string; label: string }[] = [
  { value: "10+", label: "Data & ML projects delivered" },
  { value: "8+", label: "Specialized service areas" },
  { value: "100%", label: "Focus on business impact" },
];
