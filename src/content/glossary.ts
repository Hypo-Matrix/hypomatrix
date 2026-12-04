/** Plain definitions of the terms founders meet when they build software. */

export type Term = {
  /** Used as the anchor: /glossary#mvp */
  id: string;
  term: string;
  /** One or two sentences that can be quoted on their own. */
  definition: string;
  /** A page on this site that goes deeper. */
  link?: { title: string; href: string };
};

export const glossary: Term[] = [
  {
    id: "ai-agent",
    term: "AI agent",
    definition:
      "Software that uses an AI model to carry out a multi-step task on its own, such as reading an email, looking up a customer and drafting a reply, using tools and data it has been given access to.",
    link: { title: "AI app development cost", href: "/guides/ai-app-development-cost" },
  },
  {
    id: "api",
    term: "API",
    definition:
      "An application programming interface: a defined way for two pieces of software to talk to each other, for example an app asking a server for a user's orders.",
  },
  {
    id: "back-end",
    term: "Back end",
    definition:
      "The part of a product users do not see: servers, databases and business logic that store data, enforce rules and serve the app.",
  },
  {
    id: "cross-platform-app",
    term: "Cross-platform app",
    definition:
      "A mobile app built from one codebase that runs on both iOS and Android, using a framework such as React Native or Flutter, instead of two separate native apps.",
    link: { title: "React Native vs Flutter", href: "/guides/react-native-vs-flutter" },
  },
  {
    id: "dedicated-team",
    term: "Dedicated team",
    definition:
      "Developers who work full time on one client's product, usually billed monthly. Suits products that keep growing after launch.",
    link: { title: "Hire developers", href: "/hire" },
  },
  {
    id: "discovery",
    term: "Discovery phase",
    definition:
      "The first stage of a software project, where the team and client agree the users, the problem, the scope of the first version and the plan before building starts.",
    link: { title: "How we work", href: "/process" },
  },
  {
    id: "fixed-price",
    term: "Fixed-price project",
    definition:
      "A project where the scope and price are agreed before work starts, so the client pays for an agreed result rather than for hours.",
    link: {
      title: "Fixed price vs time and materials",
      href: "/guides/fixed-price-vs-time-and-materials",
    },
  },
  {
    id: "front-end",
    term: "Front end",
    definition:
      "The part of a product users see and use: the screens, buttons and forms in a browser or app.",
  },
  {
    id: "full-stack",
    term: "Full-stack developer",
    definition:
      "A developer who works on both the front end and the back end of a product, so one person can build a feature from screen to database.",
    link: { title: "Hire full-stack developers", href: "/hire/full-stack-developers" },
  },
  {
    id: "llm",
    term: "Large language model (LLM)",
    definition:
      "An AI model trained on large amounts of text that can understand and write language. LLMs from OpenAI, Anthropic and Google power most AI assistants and agents.",
  },
  {
    id: "mvp",
    term: "MVP (minimum viable product)",
    definition:
      "The smallest working version of a product that real users can use, built to test whether the idea works before spending more.",
    link: { title: "How much does an MVP cost?", href: "/guides/mvp-development-cost" },
  },
  {
    id: "native-app",
    term: "Native app",
    definition:
      "A mobile app built separately for each platform in that platform's own language, such as Swift for iOS and Kotlin for Android.",
  },
  {
    id: "offshore-development",
    term: "Offshore development",
    definition:
      "Hiring a software team in another country, usually to reach skilled developers at a lower cost than hiring locally.",
    link: {
      title: "Software development company in Bangladesh",
      href: "/software-development-company-bangladesh",
    },
  },
  {
    id: "proof-of-concept",
    term: "Proof of concept (PoC)",
    definition:
      "A small technical experiment that shows whether something can be built at all, for example whether an AI model can answer from a company's documents accurately enough.",
    link: { title: "PoC vs prototype vs MVP", href: "/guides/poc-vs-prototype-vs-mvp" },
  },
  {
    id: "prototype",
    term: "Prototype",
    definition:
      "A clickable model of a product's screens used to test the design with users before any real code is written.",
    link: { title: "PoC vs prototype vs MVP", href: "/guides/poc-vs-prototype-vs-mvp" },
  },
  {
    id: "qa",
    term: "QA (quality assurance)",
    definition:
      "Testing a product to find and fix problems before users do, by hand and with automated tests.",
  },
  {
    id: "rag",
    term: "RAG (retrieval-augmented generation)",
    definition:
      "A way to make an AI model answer from your own documents or data: the system first finds the relevant passages, then gives them to the model to write its answer.",
  },
  {
    id: "saas",
    term: "SaaS (software as a service)",
    definition:
      "Software customers use in the browser and pay for by subscription, instead of buying and installing it.",
    link: { title: "SaaS development cost", href: "/guides/saas-development-cost" },
  },
  {
    id: "scope-creep",
    term: "Scope creep",
    definition:
      "Features added to a project after the scope was agreed, which push the launch date and the cost up.",
  },
  {
    id: "staff-augmentation",
    term: "Staff augmentation",
    definition:
      "Adding outside developers to your own team for a period, managed by you, to add skills or speed without hiring.",
    link: { title: "Hire developers", href: "/hire" },
  },
  {
    id: "tech-stack",
    term: "Tech stack",
    definition:
      "The set of languages, frameworks, databases and services a product is built with, for example Next.js, Node.js and MongoDB.",
  },
  {
    id: "technical-debt",
    term: "Technical debt",
    definition:
      "Shortcuts in code that save time now but make later changes slower and riskier until they are cleaned up.",
  },
  {
    id: "time-and-materials",
    term: "Time and materials",
    definition:
      "A way of paying for software where the client pays for the hours actually worked, at an agreed rate, instead of a fixed price.",
    link: {
      title: "Fixed price vs time and materials",
      href: "/guides/fixed-price-vs-time-and-materials",
    },
  },
  {
    id: "ui-ux",
    term: "UI/UX design",
    definition:
      "UX (user experience) design decides how a product works and flows; UI (user interface) design decides how each screen looks.",
  },
];
