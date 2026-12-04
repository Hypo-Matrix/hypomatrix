import paths from "@/router/paths";
import {
  formatRange,
  formatUsd,
  pricing,
  projectPrice,
  type ProjectType,
} from "./pricing";
import { comparisons } from "./comparisons";
import { planningGuides as planning } from "./planning";
import type { Faq } from "./types";

export type ComparisonTable = {
  /** First column heading, e.g. "What matters". */
  label: string;
  columns: string[];
  rows: { label: string; values: string[] }[];
};

export type Guide = {
  slug: string;
  kind: "cost" | "comparison" | "planning";
  /** Cost guides: which confirmed price range the guide is about. */
  project?: ProjectType;
  /** Comparison guides: the side-by-side table. */
  table?: ComparisonTable;
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** One or two sentences that answer the question straight away. */
  answer: string;
  sections: { heading: string; html: string }[];
  faqs: Faq[];
};

const rate = formatUsd(pricing.hourlyRate);
const range = (id: ProjectType) => {
  const project = projectPrice(id);
  return formatRange(project.min, project.max);
};
const hours = (id: ProjectType) => {
  const project = projectPrice(id);
  return `${Math.round(project.min / pricing.hourlyRate)}–${Math.round(project.max / pricing.hourlyRate)}`;
};
const service = (id: ProjectType) =>
  paths.services.details(projectPrice(id).serviceSlug);

const pricingLinks = `<p>See all our prices and ways of working on the <a href="/pricing">pricing page</a>, or get a range for your own idea in two clicks with the <a href="/pricing/cost-estimator">cost estimator</a>.</p>`;

const whyUs = `<p>HypoMatrix is based in ${pricing.proof.location} and works with clients worldwide. Our rate is ${rate} an hour, and we are ${pricing.proof.upwork}. You talk directly to the people building your product, not to a sales layer.</p>`;

export const guides: Guide[] = [
  // ------------------------------------------------------------------
  {
    slug: "mvp-development-cost",
    kind: "cost",
    project: "mvp",
    title: "How much does an MVP cost in 2026?",
    seoTitle: "MVP Development Cost in 2026: Real Prices",
    seoDescription: `An MVP at HypoMatrix costs ${range("mvp")}. See what drives the price, what you get at each budget, and how to keep the cost of your first version down.`,
    answer: `An MVP built by HypoMatrix costs ${range("mvp")} and takes ${projectPrice("mvp").timeline} from kick-off to launch. A simple first version with a few core screens sits near the low end; one with payments, several user roles or integrations sits near the top.`,
    sections: [
      {
        heading: "What an MVP costs at HypoMatrix",
        html: `<p>Our MVP projects cost <strong>${range("mvp")}</strong>. At our rate of ${rate} an hour, that is roughly <strong>${hours("mvp")} hours</strong> of design, development and testing. The range is wide because "MVP" covers anything from a clickable landing-page product to a working marketplace with payments.</p>
<p>Most of our MVPs take <strong>${projectPrice("mvp").timeline}</strong> from kick-off to launch, depending on the same factors as the price.</p>
<p>Every MVP we quote is a fixed-scope project: we agree the features and the price before we start, so the number you sign is the number you pay.</p>`,
      },
      {
        heading: "What moves the price up or down",
        html: `<ul>
<li><strong>Number of core features.</strong> Each extra flow (onboarding, search, messaging, booking) adds design, build and test time. The cheapest MVPs do one job well.</li>
<li><strong>User roles.</strong> A product with one type of user is simpler than one with customers, providers and admins, each with their own screens and permissions.</li>
<li><strong>Payments and subscriptions.</strong> Taking money adds checkout, receipts, refunds and edge cases.</li>
<li><strong>Integrations.</strong> Connecting to other services (maps, calendars, CRMs, AI models) adds work and testing for each one.</li>
<li><strong>Platforms.</strong> A web app is usually the fastest route to users. Adding iOS and Android apps adds cost; see our <a href="/guides/app-development-cost">app development cost guide</a>.</li>
<li><strong>Design depth.</strong> A clean, standard interface costs less than a fully custom visual identity.</li>
</ul>`,
      },
      {
        heading: "How to spend less on your MVP",
        html: `<ul>
<li><strong>Pick one problem.</strong> Write down the single job your product must do for its first users and cut everything else to a later version.</li>
<li><strong>Start on the web.</strong> One web app reaches desktop and mobile users without two app-store releases.</li>
<li><strong>Use proven building blocks.</strong> Ready-made login, payments and email services cost far less than building them yourself.</li>
<li><strong>Arrive with examples.</strong> Screenshots of products you like and a list of must-have features shorten scoping and reduce surprises.</li>
</ul>
<p>Our free <a href="/resources/mvp-checklist">MVP checklist</a> walks through every decision, and the <a href="/resources/project-brief-template">project brief template</a> helps you describe your idea to any agency.</p>`,
      },
      {
        heading: "What you get for the price",
        html: `<p>A fixed-scope MVP from us includes product scoping, interface design, development, testing, deployment and a handover so you own the code and accounts. Learn more about how we run these projects on our <a href="${service("mvp")}">MVP development service page</a>.</p>${whyUs}${pricingLinks}`,
      },
    ],
    faqs: [
      {
        question: "How much does an MVP cost?",
        answer: `At HypoMatrix an MVP costs ${range("mvp")}, depending on the number of features, user roles, payments and integrations.`,
      },
      {
        question: "How long does it take to build an MVP?",
        answer: `Most MVPs we build take ${projectPrice("mvp").timeline} from kick-off to launch.`,
      },
      {
        question: "Is the MVP price fixed?",
        answer:
          "Yes. We agree the scope and price before work starts. If you want to add features later, we quote them separately so the original price never changes silently.",
      },
      {
        question: "Can I build an MVP for less than $5,000?",
        answer: `Our projects start at ${formatUsd(projectPrice("mvp").min)}. For smaller budgets, we can quote individual pieces of work at ${rate} an hour, such as a clickable prototype or a single feature.`,
      },
      {
        question: "Do I own the code?",
        answer:
          "Yes. The code, designs and accounts are handed over to you at the end of the project.",
      },
    ],
  },

  // ------------------------------------------------------------------
  {
    slug: "app-development-cost",
    kind: "cost",
    project: "mobile",
    title: "How much does it cost to build an app in 2026?",
    seoTitle: "App Development Cost in 2026: iOS & Android",
    seoDescription: `A mobile app for iOS and Android costs ${range("mobile")} at HypoMatrix. See what drives the price, cross-platform vs native, and the costs after launch.`,
    answer: `A mobile app for iOS and Android built by HypoMatrix costs ${range("mobile")}. We build one cross-platform codebase for both stores, which is the main reason the price stays in this range.`,
    sections: [
      {
        heading: "What an app costs at HypoMatrix",
        html: `<p>Our mobile app projects cost <strong>${range("mobile")}</strong>, which at ${rate} an hour is about <strong>${hours("mobile")} hours</strong> of work. That covers design, development, testing and publishing to the App Store and Google Play.</p>
<p>If you only need a first version to test an idea, an MVP may be enough; our MVPs cost ${range("mvp")} (see the <a href="/guides/mvp-development-cost">MVP cost guide</a>).</p>`,
      },
      {
        heading: "Cross-platform or native?",
        html: `<p>We build most apps with one cross-platform codebase (such as React Native) that runs on both iOS and Android. You get two store apps for close to the price of one. Fully native apps, written separately for each platform, make sense for heavy graphics or deep hardware use, but they roughly double the build work.</p>`,
      },
      {
        heading: "What moves the price up or down",
        html: `<ul>
<li><strong>Screens and flows.</strong> Each extra screen and journey adds design, build and test time.</li>
<li><strong>A backend.</strong> Accounts, data sync and an admin panel need a server side, which is often half of the work.</li>
<li><strong>Real-time features.</strong> Chat, live tracking and notifications add complexity.</li>
<li><strong>Payments.</strong> In-app purchases and subscriptions follow strict store rules and need extra testing.</li>
<li><strong>Offline use and device features.</strong> Camera, location, Bluetooth and offline storage each add work.</li>
</ul>`,
      },
      {
        heading: "Costs after launch",
        html: `<p>Apps need updates when iOS and Android change, plus fixes and new features. We offer this as a monthly retainer or at ${rate} an hour, agreed with you before the first release, so there are no surprise bills. Store accounts (Apple and Google developer fees) and hosting are paid directly by you.</p>
<p>More on how we build apps on our <a href="${service("mobile")}">mobile app development page</a>.</p>${whyUs}${pricingLinks}`,
      },
    ],
    faqs: [
      {
        question: "How much does it cost to build an app?",
        answer: `A mobile app for iOS and Android costs ${range("mobile")} at HypoMatrix, depending on the number of screens, the backend, payments and real-time features.`,
      },
      {
        question: "Is it cheaper to build for iOS or Android only?",
        answer:
          "With a cross-platform codebase, adding the second platform costs far less than building it separately, so most clients launch on both stores.",
      },
      {
        question: "Does the price include publishing to the app stores?",
        answer:
          "Yes. We prepare and submit the app to the App Store and Google Play. The store developer accounts are registered in your name and paid by you.",
      },
      {
        question: "What does app maintenance cost?",
        answer: `We agree support before launch, either as a monthly retainer or at ${rate} an hour for updates and fixes.`,
      },
    ],
  },

  // ------------------------------------------------------------------
  {
    slug: "saas-development-cost",
    kind: "cost",
    project: "saas",
    title: "How much does it cost to build a SaaS product in 2026?",
    seoTitle: "SaaS Development Cost in 2026: Real Prices",
    seoDescription: `A SaaS product with accounts, billing and a dashboard costs ${range("saas")} at HypoMatrix. See what drives the price and what to build first.`,
    answer: `A first version of a SaaS product built by HypoMatrix, with accounts, subscription billing and a dashboard, costs ${range("saas")}. The price depends mostly on how many features and integrations the first release needs.`,
    sections: [
      {
        heading: "What SaaS development costs at HypoMatrix",
        html: `<p>Our SaaS projects cost <strong>${range("saas")}</strong>, about <strong>${hours("saas")} hours</strong> at ${rate} an hour. That buys a working product your customers can sign up to, pay for and use: accounts and teams, subscription billing, the core product features and an admin view for you.</p>
<p>Many SaaS founders start smaller with an MVP (${range("mvp")}) to prove demand, then grow it into a full product. See the <a href="/guides/mvp-development-cost">MVP cost guide</a>.</p>`,
      },
      {
        heading: "The parts every SaaS needs",
        html: `<ul>
<li><strong>Sign-up, login and teams.</strong> Inviting colleagues and managing roles is expected in business software.</li>
<li><strong>Subscription billing.</strong> Plans, trials, upgrades, invoices and failed-payment handling.</li>
<li><strong>The core product.</strong> The features customers actually pay for; this is where most of the budget should go.</li>
<li><strong>Admin and analytics.</strong> A view for you to see customers, usage and revenue.</li>
<li><strong>Secure, scalable hosting.</strong> An architecture that keeps each customer's data separate and grows with you.</li>
</ul>`,
      },
      {
        heading: "What moves the price up or down",
        html: `<ul>
<li><strong>Integrations.</strong> Each connection to another tool (CRM, accounting, email, Slack) adds work.</li>
<li><strong>Permissions.</strong> Detailed roles and approval flows take longer than simple admin/member access.</li>
<li><strong>Reporting.</strong> Custom charts and exports add design and data work.</li>
<li><strong>AI features.</strong> Adding AI raises the price; see the <a href="/guides/ai-app-development-cost">AI app cost guide</a>.</li>
</ul>`,
      },
      {
        heading: "After the first version",
        html: `<p>SaaS products keep growing. After launch you can keep the same people improving the product as a <a href="/hire/full-stack-developers">dedicated team</a> at ${formatUsd(pricing.hourlyRate * pricing.hoursPerMonth)} per developer per month. More on our approach on the <a href="${service("saas")}">SaaS development page</a>.</p>${whyUs}${pricingLinks}`,
      },
    ],
    faqs: [
      {
        question: "How much does it cost to build a SaaS?",
        answer: `A first version of a SaaS with accounts, billing and a dashboard costs ${range("saas")} at HypoMatrix.`,
      },
      {
        question: "Should I build an MVP before a full SaaS?",
        answer: `If you have not yet proven that customers will pay, an MVP (${range("mvp")}) is the cheaper way to find out. If demand is proven, building the SaaS foundations properly from the start saves rework.`,
      },
      {
        question: "How much does it cost to keep developing a SaaS after launch?",
        answer: `A dedicated developer costs ${formatUsd(pricing.hourlyRate * pricing.hoursPerMonth)} a month (160 hours at ${rate}). Smaller changes can be billed hourly.`,
      },
    ],
  },

  // ------------------------------------------------------------------
  {
    slug: "ai-app-development-cost",
    kind: "cost",
    project: "ai",
    title: "How much does it cost to build an AI app or AI agent in 2026?",
    seoTitle: "AI App & AI Agent Development Cost in 2026",
    seoDescription: `An AI app or AI agent costs ${range("ai")} to build at HypoMatrix. See the build cost vs the running cost, what drives the price, and how to start small.`,
    answer: `An AI app or AI agent built by HypoMatrix costs ${range("ai")} to build. Adding one AI feature to an existing product sits near the low end; a full AI product or an agent that works across several of your systems sits near the top.`,
    sections: [
      {
        heading: "What AI development costs at HypoMatrix",
        html: `<p>Our AI projects cost <strong>${range("ai")}</strong>, about <strong>${hours("ai")} hours</strong> at ${rate} an hour. Typical projects include an assistant that answers questions from your own documents, an agent that carries out multi-step work in your tools, and AI features such as summaries, search or content generation inside an existing app.</p>`,
      },
      {
        heading: "Build cost vs running cost",
        html: `<p>AI products have two costs. The <strong>build cost</strong> is our fixed project price. The <strong>running cost</strong> is what the AI model provider (such as OpenAI or Anthropic) charges for each request, plus hosting. Running costs depend on how many people use the product and how much text they send, so we estimate them with you during scoping and design the product to keep them low, for example by choosing the smallest model that does the job well.</p>`,
      },
      {
        heading: "What moves the price up or down",
        html: `<ul>
<li><strong>Integrations.</strong> An agent that reads and writes to your CRM, inbox or database needs a connection to each one, and this is usually the biggest cost driver.</li>
<li><strong>Your data.</strong> Answering from your own documents needs them to be collected, cleaned and indexed.</li>
<li><strong>Reliability checks.</strong> Testing answers, adding guardrails and human review for important actions takes time, and is worth it.</li>
<li><strong>Interface.</strong> A chat window is quick; a full product around the AI takes longer.</li>
</ul>`,
      },
      {
        heading: "Start small, then grow",
        html: `<p>The cheapest way in is one focused AI feature that saves real time, measured against how the work is done today. If it pays off, we extend it. We used this approach on our own products; see <a href="/works/mirrorcut">MirrorCut</a>, an AI video editor whose agent edits recordings while the user reviews every change. More on our <a href="${service("ai")}">AI app development page</a>.</p>${whyUs}${pricingLinks}`,
      },
    ],
    faqs: [
      {
        question: "How much does it cost to build an AI agent?",
        answer: `An AI agent or AI app costs ${range("ai")} to build at HypoMatrix. AI model usage and hosting are separate monthly costs that depend on how much the product is used.`,
      },
      {
        question: "How much does it cost to run an AI app each month?",
        answer:
          "It depends on the number of users and requests and on the AI model chosen. We estimate it with you during scoping, before any build starts.",
      },
      {
        question: "Can you add AI to my existing app?",
        answer: `Yes. Adding one AI feature to an existing product is usually at the low end of our range, from ${formatUsd(projectPrice("ai").min)}.`,
      },
    ],
  },
];

guides.push(...comparisons, ...planning);

export const costGuides = guides.filter((guide) => guide.kind === "cost");
export const comparisonGuides = guides.filter(
  (guide) => guide.kind === "comparison"
);

export const planningGuides = guides.filter(
  (guide) => guide.kind === "planning"
);

export const findGuide = (slug: string) =>
  guides.find((guide) => guide.slug === slug);
