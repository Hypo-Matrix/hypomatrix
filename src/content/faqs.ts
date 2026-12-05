import { formatRange, formatUsd, pricing, projectPrice } from "./pricing";
import type { Faq } from "./types";

const rate = formatUsd(pricing.hourlyRate);
const monthly = formatUsd(pricing.hourlyRate * pricing.hoursPerMonth);
const price = (id: Parameters<typeof projectPrice>[0]) => {
  const project = projectPrice(id);
  return formatRange(project.min, project.max);
};

export type FaqGroup = { title: string; faqs: Faq[] };

// Prices and timelines come from content/pricing.ts (confirmed by the owner).
// REVIEW: the answers about technologies, frontend/backend, data security and
// support after launch were drafted during the redesign and still need checking.
export const faqGroups: FaqGroup[] = [
  {
    title: "Pricing & payment",
    faqs: [
      {
        question: "How much does HypoMatrix charge?",
        answer: `Our rate is ${rate} an hour. Fixed-price projects start at ${formatUsd(projectPrice("mvp").min)}, and a dedicated developer costs ${monthly} a month.`,
      },
      {
        question: "How much does an MVP cost?",
        answer: `An MVP costs ${price("mvp")} and takes ${projectPrice("mvp").timeline}, depending on the number of features, user roles, payments and integrations.`,
      },
      {
        question: "How much does a mobile app cost?",
        answer: `A mobile app for iOS and Android costs ${price("mobile")}, built from one cross-platform codebase.`,
      },
      {
        question: "How much does a SaaS product cost?",
        answer: `A first version of a SaaS with accounts, subscription billing and a dashboard costs ${price("saas")}.`,
      },
      {
        question: "How much does an AI app or AI agent cost?",
        answer: `An AI app or AI agent costs ${price("ai")} to build. AI model usage and hosting are separate monthly costs that depend on how much it is used.`,
      },
      {
        question: "Do you work on a fixed price or hourly?",
        answer: `Both. MVPs and first versions are usually fixed-price, so the cost is agreed before work starts. Smaller jobs are ${rate} an hour, and ongoing products can have a dedicated team at ${monthly} per developer a month.`,
      },
      {
        question: "Can I hire HypoMatrix through Upwork?",
        answer: `Yes, at the same rates. We are ${pricing.proof.upwork}.`,
      },
      {
        question: "How do I get an exact quote?",
        answer:
          "Book a free call or send us a message about your idea. You can get a first price range straight away with the cost estimator on our pricing page.",
      },
    ],
  },
  {
    title: "Process & timelines",
    faqs: [
      {
        question: "How long does it take to build an MVP?",
        answer: `Most MVPs take ${projectPrice("mvp").timeline} from kick-off to launch.`,
      },
      {
        question: "What are the steps of a project with HypoMatrix?",
        answer:
          "Four steps: discovery, where we learn your business, goals and audience; strategy, where we plan the product around your objectives; implementation, where we design and build it; and launch, where it goes live with our continued support.",
      },
      {
        question: "Should I hire an agency, a freelancer or my own team?",
        answer:
          "A freelancer suits a small, clear task; an agency suits a whole product built without hiring; an in-house team suits a core product with endless work. Our guide on agency vs freelancer vs in-house compares them side by side.",
      },
    ],
  },
  {
    title: "Technology",
    faqs: [
      {
        question: "What technologies does HypoMatrix specialize in?",
        answer:
          "We build websites and web applications, mobile apps for iOS and Android, desktop applications and AI-integrated solutions, choosing the tools that fit each project instead of forcing one stack on everything.",
      },
      {
        question: "Can HypoMatrix handle both frontend and backend development?",
        answer:
          "Yes. Our engineers work across the full stack, from the interface your customers see to the servers, databases and integrations behind it, so one team can take a product from idea to launch.",
      },
      {
        question: "Do you build iOS and Android apps?",
        answer:
          "Yes. We build mobile apps with React Native, so one codebase runs on both iPhone and Android and is published to the App Store and Google Play.",
      },
      {
        question: "Can you add AI to my existing product?",
        answer: `Yes. We add AI features such as assistants, search and summaries to existing products, and build AI agents that work across your tools. Projects start from ${formatUsd(projectPrice("ai").min)}.`,
      },
      {
        question: "How does HypoMatrix ensure data security in its solutions?",
        answer:
          "Security is part of how we build: secure authentication, encrypted connections, careful handling of personal data and testing before every release. If your industry has specific requirements, we plan for them from the start.",
      },
    ],
  },
  {
    title: "About HypoMatrix",
    faqs: [
      {
        question: "Where is HypoMatrix based?",
        answer: `HypoMatrix is based in ${pricing.proof.location} and works with clients around the world.`,
      },
      {
        question: "Who founded HypoMatrix?",
        answer: "HypoMatrix was founded by Sagar Dey.",
      },
      {
        question: "What has HypoMatrix built?",
        answer:
          "Our work includes MirrorCut, an AI video editor; Rivelio, Italy's search engine for public-sector job calls; Sportinerd, a sports platform with live scores and fantasy football; and FounderUplift, a startup launch and validation platform. Some client work is under NDA; see it all on our works page.",
      },
      {
        question: "Does HypoMatrix work with startups?",
        answer:
          "Yes. We build MVPs and first versions for founders, and SaaS and AI products for startups and growing businesses.",
      },
    ],
  },
  {
    title: "After launch",
    faqs: [
      {
        question:
          "What support options does HypoMatrix provide after project completion?",
        answer:
          "After launch we stay available for bug fixes, updates and improvements. The scope and length of support are agreed with you before the project ends, so you know exactly what is covered.",
      },
      {
        question: "Do I own the code?",
        answer:
          "Yes. The code, designs and accounts are handed over to you at the end of the project.",
      },
    ],
  },
];

/** Every question, in page order. */
export const faqs: Faq[] = faqGroups.flatMap((group) => group.faqs);
