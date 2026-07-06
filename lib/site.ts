/**
 * Central site configuration — brand identity, contact details and social links.
 * Update these values to personalize the portfolio.
 */
export const siteConfig = {
  name: "Daniyal Nawaz",
  role: "AI & Machine Learning Engineer",
  tagline:
    "Building intelligent systems with Deep Learning, Computer Vision & NLP",
  description:
    "AI & Machine Learning Engineer passionate about building intelligent, data-driven solutions — experienced in machine learning, deep learning, computer vision, NLP and MLOps, from model training to production deployment.",
  url: "https://portfolio-djuz.vercel.app",
  email: "daniyal.aistudio@gmail.com",
  phone: "0314 8907736",
  /** International format for tel: links (Pakistan +92). */
  phoneHref: "tel:+923148907736",
  location: "Karachi, Pakistan · Open to Remote Worldwide",
  /** Resume PDF served from /public — used by the "Download Resume" buttons. */
  resumeUrl: "/resume.pdf",
  // Contact form delivery (Web3Forms). Get a free access key at https://web3forms.com
  // (enter your email, copy the key here). It is safe to keep public.
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY ??
    "19aa6156-b8c4-4543-8587-634be9b520b6",
  social: {
    github: "https://github.com/daniyalnawaz786",
    linkedin: "https://www.linkedin.com/in/daniyal-nawaz-360944308",
    instagram: "https://www.instagram.com/daniyalnawaz_97/",
    email: "mailto:daniyal.aistudio@gmail.com",
  },
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
