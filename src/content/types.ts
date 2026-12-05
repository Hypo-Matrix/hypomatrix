import type { LucideIcon } from "lucide-react";

export type SocialName =
  | "facebook"
  | "x"
  | "linkedin"
  | "github"
  | "instagram"
  | "youtube";

export type Social = { icon: SocialName; href: string };

export type NavLink = { title: string; href: string };

export type Step = { title: string; description: string; image?: string };

export type Service = {
  slug: string;
  title: string;
  /** Small label above the title. */
  category: string;
  /** One or two sentences for cards and lists. */
  description: string;
  /** Search result title and description for the service page. */
  seoTitle: string;
  seoDescription: string;
  icon: LucideIcon;
  image: string;
  /** The opening line under the page title. */
  intro: string;
  /** Who the service is for, one line each. */
  audience: string[];
  /** Main body of the page, as HTML. */
  content: string;
  stack: string[];
  /** Typical length of a project. */
  timeline: string;
  /** How we usually work together on it. */
  engagement: string;
  steps: Step[];
  faqs: Faq[];
  /** Slugs of projects in content/projects.ts that show this service. */
  relatedProjects: string[];
};

export type Project = {
  slug: string;
  title: string;
  /** Small label above the title, e.g. "Job platform". */
  category: string;
  description: string;
  /**
   * Who it was for. Leave out for our own products. For a confidential client,
   * set `confidential` instead: no name, logo, link or screenshot is shown.
   */
  client?: string;
  confidential?: boolean;
  industry: string;
  /** What HypoMatrix did on it. */
  role: string;
  /** e.g. "2023 – present". */
  period?: string;
  stack?: string[];
  /** A screenshot. Without one, a designed cover with `icon` is shown. */
  image?: string;
  icon?: LucideIcon;
  gallery?: string[];
  previewLink?: string;
  /** Headline numbers from the owner, e.g. { value: "950K+", label: "Users" }. */
  stats?: { value: string; label: string }[];
  tags?: string[];
  /** Shown in the scrolling row on the home page. */
  featured?: boolean;
  /** HTML shown on the project page. */
  content: string;
};

export type Department = "leadership" | "engineering" | "creative-growth";

export type Member = {
  slug: string;
  name: string;
  role: string;
  /** Which group the member is listed under on the team page. */
  department: Department;
  image: string;
  about: string;
  /** A few skills, shown on the profile and given to search engines. */
  expertise: string[];
  socials: Social[];
};

export type Testimonial = {
  name: string;
  position: string;
  company: string;
  image: string;
  quote: string;
};

export type Client = {
  name: string;
  logo: string;
  /**
   * Set when `logo` is only a square icon: the name is written next to it.
   * "invert" suits icons with a dark background, "silhouette" flat shapes.
   */
  icon?: "invert" | "silhouette";
  /** Width ÷ height of a wordmark `logo`, cropped to its ink: sizes every logo to the same area. */
  ratio?: number;
  /** Share of that box covered by ink (0–1): bold logos are drawn a little smaller. */
  density?: number;
};

export type Faq = { question: string; answer: string };

export type PostCategory = { slug: string; title: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  image: string;
  /** A slug from postCategories, or null. */
  category: string | null;
  author: { name: string; memberSlug: string | null };
  /** ISO date, e.g. "2025-04-18". */
  publishDate: string;
  tags: string[];
  /** Featured posts show on the home page. */
  featured: boolean;
  /** HTML body. */
  content: string;
};

export type Career = {
  slug: string;
  title: string;
  sector: string;
  contractType: string;
  workType: string;
  /** ISO date; the role is still listed after it, marked as closed. */
  applyBefore: string;
  /** Tally embed link for the application form. */
  applyUrl: string;
  image: string;
  description: string;
  seoDescription: string;
  /** HTML body. */
  content: string;
};

export type LegalPage = { slug: string; title: string; content: string };
