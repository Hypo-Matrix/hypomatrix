import { formatUsd, pricing } from "./pricing";
import type { Faq } from "./types";

export type HirePage = {
  slug: string;
  /** e.g. "React Native" */
  tech: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** Answers "can I hire X developers from you, and for how much?" */
  answer: string;
  /** What these developers build for clients. */
  builds: string[];
  stack: string[];
  /** Team members whose listed expertise contains any of these (case-insensitive). */
  skillMatch: string[];
  serviceSlugs: string[];
  guideSlugs: string[];
  faqs: Faq[];
};

const rate = formatUsd(pricing.hourlyRate);
const monthly = formatUsd(pricing.hourlyRate * pricing.hoursPerMonth);

const answerFor = (tech: string) =>
  `Hire ${tech} developers from HypoMatrix at ${rate} an hour, or ${monthly} a month for a full-time developer who works only on your product. Prefer Upwork? Hire us there at the same rates.`;

/** Questions every hire page shares; the page adds its own on top. */
export const hireFaqs = (tech: string): Faq[] => [
  {
    question: `How much does it cost to hire a ${tech} developer?`,
    answer: `${rate} an hour, or ${monthly} a month for a dedicated full-time developer (160 hours). For a defined project we can also agree a fixed price.`,
  },
  {
    question: "Hourly, dedicated or fixed price: which should I choose?",
    answer:
      "Hourly suits small jobs and support. A dedicated developer suits an ongoing product with a steady stream of work. A fixed price suits a clearly scoped project such as an MVP.",
  },
  {
    question: "Can I hire through Upwork?",
    answer: `Yes, at the same rates. HypoMatrix is ${pricing.proof.upwork}.`,
  },
  {
    question: "Where are your developers based?",
    answer: `Our team is based in ${pricing.proof.location} and works with clients around the world.`,
  },
];

export const hirePages: HirePage[] = [
  {
    slug: "react-native-developers",
    tech: "React Native",
    title: "Hire React Native developers",
    seoTitle: "Hire React Native Developers from $25/hour",
    seoDescription: `Hire React Native developers from HypoMatrix for iOS and Android apps: ${rate}/hour or ${monthly}/month for a dedicated developer. Also available on Upwork.`,
    answer: answerFor("React Native"),
    builds: [
      "iOS and Android apps from one codebase",
      "App Store and Google Play releases",
      "Backends and APIs for your app",
      "Updates and new features for an existing app",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Firebase", "MongoDB", "REST & GraphQL APIs"],
    skillMatch: ["react native", "mobile"],
    serviceSlugs: ["mobile-application"],
    guideSlugs: ["app-development-cost", "react-native-vs-flutter"],
    faqs: [
      {
        question: "Why React Native instead of separate iOS and Android apps?",
        answer:
          "One React Native codebase runs on both iPhone and Android, so you build and maintain one app instead of two, at close to the cost of one.",
      },
    ],
  },
  {
    slug: "nextjs-developers",
    tech: "Next.js",
    title: "Hire Next.js developers",
    seoTitle: "Hire Next.js & React Developers from $25/hour",
    seoDescription: `Hire Next.js and React developers from HypoMatrix for websites, web apps and SaaS: ${rate}/hour or ${monthly}/month dedicated. Also on Upwork.`,
    answer: answerFor("Next.js"),
    builds: [
      "Fast, search-friendly websites",
      "Web applications and dashboards",
      "SaaS products with accounts and billing",
      "Front ends for AI products",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Vercel"],
    skillMatch: ["next.js", "react", "frontend"],
    serviceSlugs: ["website-development", "saas-development"],
    guideSlugs: ["saas-development-cost", "mvp-development-cost"],
    faqs: [
      {
        question: "Do your Next.js developers also handle the backend?",
        answer:
          "Yes. Our engineers work across the full stack, including APIs, databases and integrations, so one developer or team can own a feature end to end.",
      },
    ],
  },
  {
    slug: "nodejs-developers",
    tech: "Node.js",
    title: "Hire Node.js developers",
    seoTitle: "Hire Node.js Backend Developers from $25/hour",
    seoDescription: `Hire Node.js developers from HypoMatrix for APIs, backends and integrations: ${rate}/hour or ${monthly}/month for a dedicated developer.`,
    answer: answerFor("Node.js"),
    builds: [
      "REST and GraphQL APIs",
      "Backends for web and mobile apps",
      "Integrations with payment, CRM and other services",
      "Backends for AI features and agents",
    ],
    stack: ["Node.js", "TypeScript", "MongoDB", "Firebase", "REST & GraphQL APIs"],
    skillMatch: ["node.js", "backend", "api"],
    serviceSlugs: ["saas-development", "website-development"],
    guideSlugs: ["saas-development-cost", "fixed-price-vs-time-and-materials"],
    faqs: [],
  },
  {
    slug: "ai-developers",
    tech: "AI",
    title: "Hire AI developers",
    seoTitle: "Hire AI & LLM Developers from $25/hour",
    seoDescription: `Hire AI developers from HypoMatrix to build AI agents, assistants and AI features with OpenAI, Anthropic or Google models: ${rate}/hour or ${monthly}/month.`,
    answer: answerFor("AI"),
    builds: [
      "AI agents that carry out multi-step work in your tools",
      "Assistants that answer from your own documents",
      "AI features such as search, summaries and content generation",
      "AI added to an existing product",
    ],
    stack: [
      "OpenAI, Anthropic & Google models",
      "Open-source models",
      "Python",
      "Node.js",
      "Vector databases",
      "Next.js",
    ],
    skillMatch: ["ai"],
    serviceSlugs: ["ai-powered-applications"],
    guideSlugs: ["ai-app-development-cost", "poc-vs-prototype-vs-mvp"],
    faqs: [
      {
        question: "Which AI models do you work with?",
        answer:
          "We are model-agnostic: OpenAI, Anthropic and Google models, or open models you host yourself, chosen on quality, speed, price and where your data may go.",
      },
    ],
  },
  {
    slug: "full-stack-developers",
    tech: "full-stack",
    title: "Hire full-stack developers",
    seoTitle: "Hire Full-Stack Developers from $25/hour",
    seoDescription: `Hire full-stack developers from HypoMatrix who build front end, back end and integrations: ${rate}/hour or ${monthly}/month for a dedicated developer.`,
    answer: answerFor("full-stack"),
    builds: [
      "Complete web applications, front end to database",
      "MVPs and first versions of new products",
      "New features for an existing product",
      "Integrations between your systems",
    ],
    stack: ["Next.js", "React", "Node.js", "TypeScript", "MongoDB", "React Native"],
    skillMatch: ["full-stack", "full stack", "mern"],
    serviceSlugs: ["mvp-development", "saas-development"],
    guideSlugs: ["mvp-development-cost", "agency-vs-freelancer-vs-in-house"],
    faqs: [],
  },
];

export const findHirePage = (slug: string) =>
  hirePages.find((page) => page.slug === slug);
