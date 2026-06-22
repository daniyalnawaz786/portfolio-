/**
 * Central site configuration — brand identity, contact details and social links.
 * Update these values to personalize the portfolio.
 */
export const siteConfig = {
  name: "Daniyal Nawaz",
  role: "AI & Data Solutions Engineer",
  tagline:
    "Helping Businesses Grow with AI, Machine Learning & Data Analytics",
  description:
    "AI & Data Solutions Engineer building machine learning models, analytics dashboards, recommendation systems and business intelligence tools that help companies make smarter, data-driven decisions.",
  url: "https://daniyalnawaz.dev",
  email: "daniyal.aistudio@gmail.com",
  location: "Available Worldwide · Remote",
  // Contact form delivery (Web3Forms). Get a free access key at https://web3forms.com
  // (enter your email, copy the key here). It is safe to keep public.
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY ??
    "19aa6156-b8c4-4543-8587-634be9b520b6",
  social: {
    github: "https://github.com/daniyalnawaz",
    linkedin: "https://www.linkedin.com/in/daniyalnawaz",
    email: "mailto:daniyal.aistudio@gmail.com",
  },
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Why Me", href: "#why" },
  { label: "Contact", href: "#contact" },
];
