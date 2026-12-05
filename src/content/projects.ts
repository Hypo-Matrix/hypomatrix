import { Mail, Rocket, Sparkles } from "lucide-react";
import type { Project } from "./types";

// Case studies, strongest first. Featured ones also scroll on the home page.
//
// Naming a client: set `client`. Keeping one confidential: set
// `confidential: true` and leave out `client`, `image` and `previewLink`;
// describe the product, never anything that identifies the company.
export const projects: Project[] = [
  {
    slug: "mirrorcut",
    title: "MirrorCut",
    category: "AI video editor",
    industry: "AI & creator tools",
    role: "Our own product: design, engineering and infrastructure",
    period: "2026 – present",
    stack: ["Next.js", "TypeScript", "AI agents", "Terraform", "CI/CD"],
    icon: Sparkles,
    description:
      "An AI video editor for ads, Shorts and podcasts. Its agent cuts, captions and adds motion graphics to your own recordings, and you review every change.",
    image: "/images/works/mirrorcut.png",
    gallery: ["/images/works/mirrorcut-og.png"],
    previewLink: "https://mirrorcut.ai",
    tags: ["AI agent", "Video editing", "Web app"],
    featured: true,
    content: `
<p>MirrorCut turns your own recordings into video ads, Shorts and finished videos. You describe the edit, and its AI agent does the work: it cuts the dead air, keeps the best moments, writes the captions and adds motion graphics.</p>
<h3>You record. The agent edits.</h3>
<p>Editing happens in three steps: describe it, direct it, ship it. Every change the agent makes can be reviewed and adjusted in a full editor, so the creator stays in control of the result.</p>
<ul>
  <li>An AI agent that plans and carries out the edit</li>
  <li>Captions, motion graphics and music from one prompt</li>
  <li>Every format, from wide videos to Shorts, from one edit</li>
</ul>
`,
  },
  {
    slug: "rivelio",
    title: "Rivelio",
    category: "Job platform",
    client: "Rivelio",
    industry: "HR & public sector",
    role: "Product engineering, embedded in the client's team for a year",
    period: "1 year",
    stack: ["Web app", "Search & alerts", "Subscriptions"],
    description:
      "Italy's search engine for public-sector job calls and competitions for psychologists, educators and pedagogists, used by more than 21,000 professionals.",
    image: "/images/works/rivelio.jpg",
    previewLink: "https://rivelio.it",
    tags: ["Job platform", "Search & alerts", "Subscriptions", "Web app"],
    featured: true,
    content: `
<p>Rivelio is the job search engine for public-sector calls and competitions ("bandi e concorsi") in Italy, built for psychologists, educators and pedagogists. It gathers new openings from across the country every day, so professionals no longer have to check dozens of public websites by hand.</p>
<h3>What the platform does</h3>
<ul>
  <li>A page for each profession, with the calls that match it</li>
  <li>Search and filters to explore openings and apply</li>
  <li>Real-time alerts when a new call matches a user's profile</li>
  <li>Subscription plans and account management</li>
  <li>A magazine with guidance on working in the public sector</li>
</ul>
<h3>Working together</h3>
<p>HypoMatrix worked with the Rivelio team for a year. Our engineers took full ownership of parts of the platform and also worked inside Rivelio's own team, alongside their product and engineering leads.</p>
<blockquote>"Our company collaborated with HypoMatrix for a year, and the experience was excellent." — Matteo Stievano, Co-Founder, Rivelio</blockquote>
<p>Today Rivelio serves more than 21,000 professionals and lists over 160 new calls every day (figures from rivelio.it, December 2026).</p>
`,
  },
  {
    slug: "sportinerd",
    title: "Sportinerd",
    category: "Sports data & fantasy",
    client: "Sportinerd",
    industry: "Sports & media",
    role: "Product engineering and data engineering",
    period: "2024 – 2026",
    stack: [
      "Next.js",
      "Fastify",
      "Node.js",
      "Python",
      "Data pipelines",
      "CI/CD",
    ],
    description:
      "A sports ecosystem with real-time live scores, match data and analytics, and fantasy football tournaments, fed by our own data pipelines and prediction models.",
    image: "/images/works/sportinerd.jpg",
    previewLink: "https://sportinerd.com",
    tags: ["Live data", "Fantasy sports", "Analytics"],
    featured: true,
    content: `
<p>Sportinerd is a sports ecosystem for football fans: real-time live scores, in-depth match data and analytics, news, and fantasy football with tournaments, predictions and interactive challenges.</p>
<h3>What we built</h3>
<ul>
  <li><strong>The fan-facing web app</strong>: live scores, a match centre, player statistics and predictions</li>
  <li><strong>The fantasy game</strong>: team building, tournaments, a points engine that scores every player for every fixture, player pricing and a fantasy API</li>
  <li><strong>Data pipelines</strong>: collectors and ETL jobs that bring in match and player data, plus scheduled jobs that keep it fresh</li>
  <li><strong>Analytics and models</strong>: prediction models, fixture difficulty ratings and player heatmaps</li>
  <li><strong>Admin tools</strong> and an image-generation service for shareable graphics</li>
</ul>
<p>The work includes the fantasy platform that preceded Sportinerd, Play Fantasy 365.</p>
`,
  },
  {
    slug: "founderuplift",
    title: "FounderUplift",
    category: "Startup launch & validation",
    industry: "Startups & AI",
    role: "Website, back end, admin dashboard and AI research engine",
    period: "2025 – present",
    stack: [
      "Next.js",
      "NestJS",
      "Drizzle ORM",
      "React",
      "Python",
      "Turborepo",
      "Docker",
    ],
    description:
      "A startup launch and validation platform: founders list their products, get featured on social media, and test new ideas with an AI research report and feedback from founders and investors.",
    image: "/images/works/founderuplift-2026.jpg",
    previewLink: "https://founderuplift.com",
    tags: ["AI", "Startups", "Launch platform"],
    featured: true,
    content: `
<p>FounderUplift helps founders launch a product, get it seen and find out whether the next idea is worth building. A launched product gets its own page, a place in a public directory and in the trending tab, and can be featured in a Collaboration Spotlight on X, LinkedIn and Instagram. A new idea gets an AI market research report and upvotes and comments from founders and investors, before any code is written.</p>
<h3>What we built</h3>
<ul>
  <li><strong>The public website</strong> in Next.js: product pages, the products directory, trending, idea listings and the validation flow</li>
  <li><strong>Launch and promotion tools</strong>: share and click tracking for every listing, verified founder profiles and direct messages to founders and investors</li>
  <li><strong>An AI research engine</strong> in Python that gathers and analyses market signals for each idea</li>
  <li><strong>Pitch decks</strong> built from a validated idea</li>
  <li><strong>The API</strong> in NestJS with Drizzle ORM, the single gateway to the database</li>
  <li><strong>An internal admin dashboard</strong> in React</li>
  <li><strong>A monorepo</strong> (Turborepo) with shared validation schemas, so the website, dashboard and API always agree on the data</li>
</ul>
`
  },
  {
    slug: "ai-app-builder",
    title: "AI app builder",
    category: "AI app builder",
    confidential: true,
    industry: "AI & developer tools",
    role: "Product engineering: builder engine, AI engine and infrastructure",
    period: "2025 – present",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "Serverless functions",
      "Docker",
      "CI/CD",
    ],
    icon: Rocket,
    stats: [{ value: "1,000+", label: "Websites built a month" }],
    description:
      "Describe what you want and it builds a real web app you can refine, preview and publish, with no setup and no boilerplate.",
    image: "/images/works/locked/ai-app-builder.jpg",
    tags: ["AI app builder", "Web app"],
    featured: true,
    content: `
<p>An AI app builder that turns an idea into a working app. The user describes it once, and it builds a real web app they can keep refining in the same chat, preview as they go and publish when it is ready.</p>
<h3>What we built</h3>
<ul>
  <li><strong>The builder front end</strong>: the chat, the live preview and the editor</li>
  <li><strong>The core engine</strong> that turns a description into a working project</li>
  <li><strong>A Python AI engine</strong> with automated tests</li>
  <li><strong>Serverless functions</strong> that publish each app</li>
  <li><strong>A shared sign-in service</strong> used across the client's family of products</li>
</ul>
<h3>Our contribution</h3>
<p>Product engineering from the first version on: architecture, the builder and AI engines, infrastructure and releases.</p>
`,
  },
  {
    slug: "startup-community-platform",
    title: "Startup community platform",
    category: "Startup community",
    confidential: true,
    industry: "Startups & entrepreneurship",
    role: "Full product engineering: web, back end, mobile and admin",
    period: "2023 – present",
    stack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "React Native",
      "Strapi",
      "Docker",
      "CI/CD",
    ],
    stats: [{ value: "950K+", label: "Users" }],
    description:
      "One of the largest startup communities online, where founders find co-founders, advice and funding. We build and run the platform end to end.",
    image: "/images/works/locked/startup-community-platform.jpg",
    tags: ["Community", "Matching", "Web & mobile"],
    featured: true,
    content: `
<p>One of the largest startup communities online: a place to start, grow and fund a business, find a co-founder and get the right advice. HypoMatrix is its engineering team, building and running the platform across web, back end, mobile and internal tools.</p>
<h3>What we built</h3>
<ul>
  <li><strong>The main web platform</strong>: profiles, co-founder matching, community and messaging, rebuilt on Next.js</li>
  <li><strong>A shared back end</strong> in NestJS that also powers a sister founder network, with automated tests, Docker and continuous deployment</li>
  <li><strong>A school for founders</strong>: courses and learning</li>
  <li><strong>An advisory board platform</strong>, with its own dashboard and back end</li>
  <li><strong>A mobile app and real-time chat</strong> for founders, plus a dedicated community chat for female founders</li>
  <li><strong>Admin tools and a content system</strong> (Strapi) so the team can run the community day to day</li>
</ul>
<h3>Our contribution</h3>
<p>We are the platform's engineering team. Its main repositories hold thousands of commits from more than ten of our engineers since 2023, and the work continues today.</p>
`,
  },
  {
    slug: "membership-affiliate-platform",
    title: "Membership & affiliate platform",
    category: "Community & affiliate platform",
    confidential: true,
    industry: "Community & fintech",
    role: "Full product engineering: platform, back end, admin and support tools",
    period: "2026 – present",
    stack: [
      "Next.js",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "CI/CD",
      "Crypto payments",
    ],
    stats: [{ value: "$3M+", label: "In sales" }],
    description:
      "A membership community with an affiliate hub: referral rewards, commission tracking, crypto checkout and withdrawals.",
    image: "/images/works/locked/membership-affiliate-platform.jpg",
    tags: ["Community", "Affiliate", "Payments"],
    featured: true,
    content: `
<p>The learning home of a wider membership ecosystem: a community combined with an affiliate hub. Members join on a tier, learn and collaborate inside the community, and earn rewards through an ambassador and referral programme.</p>
<h3>What we built</h3>
<ul>
  <li><strong>The member platform</strong>: landing and membership tiers, sign-up and secure password recovery, community and messaging</li>
  <li><strong>The affiliate hub</strong>: referral links, multi-level commission tracking and an ambassador rewards programme</li>
  <li><strong>Payments</strong>: checkout with crypto payments and webhooks from an institutional custody provider, plus withdrawal requests and processing</li>
  <li><strong>Admin and support</strong>: an admin dashboard, a support-ticket system and a coworking module</li>
</ul>
<h3>Our contribution</h3>
<p>Full product engineering, with release discipline built in: separate dev, staging and production environments, a test harness for payments, automated security tooling and continuous deployment.</p>
`,
  },
  {
    slug: "email-marketing-saas",
    title: "Email marketing SaaS",
    category: "Email marketing SaaS",
    confidential: true,
    industry: "Marketing technology",
    role: "Web app and back end",
    period: "2025 – 2026",
    stack: ["Next.js", "NestJS", "TypeScript", "Docker", "Automated tests"],
    description:
      "An all-in-one email marketing and automation platform: campaigns, transactional email, contact lists and smart automation.",
    image: "/images/works/locked/email-marketing-saas.jpg",
    tags: ["SaaS", "Email", "Automation"],
    featured: true,
    content: `
<p>An email marketing and automation platform for businesses: design and send campaigns, deliver transactional email, manage contact lists and automate follow-ups.</p>
<h3>What we built</h3>
<ul>
  <li><strong>The web app</strong> in Next.js: campaign management, an email builder, contacts, templates and reporting dashboards</li>
  <li><strong>The back end</strong> in NestJS: sending, lists, automation and analytics</li>
  <li><strong>Delivery</strong>: Docker, deployment configuration and automated tests</li>
</ul>
<h3>Our contribution</h3>
<p>We built the web app and the back end. The web app alone took several hundred commits, most of them from one of our senior engineers.</p>
`,
  },
  {
    slug: "freelance-marketplace",
    title: "Freelance marketplace",
    category: "Freelance marketplace",
    confidential: true,
    industry: "Future of work",
    role: "Marketplace, desktop timer app, back ends and dashboards",
    period: "2024 – 2026",
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "TypeScript",
      "Electron",
      "Docker",
    ],
    image: "/images/works/locked/freelance-marketplace.jpg",
    stats: [
      { value: "1,000+", label: "Freelancers" },
      { value: "$20K", label: "MRR" },
    ],
    description:
      "A marketplace connecting freelancers and clients, with project bidding, messaging, secure payments and a desktop timer app for billable hours.",
    tags: ["Marketplace", "Payments", "Desktop app"],
    featured: true,
    content: `
<p>A marketplace that connects freelancers with clients and streamlines how they work together, from the first brief to the final payment.</p>
<h3>What we built</h3>
<ul>
  <li><strong>The marketplace</strong>: browse freelance services, post a project and receive competitive bids</li>
  <li><strong>Collaboration</strong>: messaging between clients and freelancers inside the platform</li>
  <li><strong>Payments</strong>: secure payment processing for freelance work</li>
  <li><strong>A desktop timer app</strong> (Electron) for macOS and Linux: freelancers sign in, pick a contract, start the timer and log what they worked on, with work screenshots, weekly hour limits and automatic updates</li>
  <li><strong>The timer back end</strong> that records every tracked hour, so hourly work is billed accurately</li>
  <li><strong>Dashboards</strong> for clients, freelancers and the operations team, rebuilt in a second version in 2026</li>
</ul>
<h3>Our contribution</h3>
<p>We built the web front end, the back end, and the desktop timer app with its own back end. The web front end and back end alone hold more than 3,500 commits.</p>
`,
  },
  {
    slug: "founder-accountability-network",
    title: "Founder accountability network",
    category: "Founder network",
    confidential: true,
    industry: "Startups & entrepreneurship",
    role: "Product engineering: web app, back end, dashboard and media services",
    period: "2025 – present",
    stack: ["Next.js", "NestJS", "TypeScript", "Docker", "CI/CD"],
    icon: Mail,
    stats: [{ value: "800K+", label: "Users" }],
    description:
      "A network where founders hold each other accountable: goal tracking, weekly live sessions, expert advice and investor sessions in one place.",
    image: "/images/works/locked/founder-accountability-network.jpg",
    tags: ["Community", "Web platform"],
    content: `
<p>An entrepreneurial network where like-minded founders connect, meet and collaborate, and hold each other accountable for what they set out to do.</p>
<h3>What founders get</h3>
<ul>
  <li>Accountability with other founders</li>
  <li>Goal tracking</li>
  <li>Weekly live sessions</li>
  <li>Expert advice and investor sessions</li>
  <li>Resources for every stage</li>
</ul>
<h3>What we built</h3>
<ul>
  <li><strong>The accountability web app</strong> and its back end</li>
  <li><strong>The founder dashboard</strong></li>
  <li><strong>Media and video services</strong></li>
</ul>
<h3>Our contribution</h3>
<p>Product engineering across the web app, back end and media services, on a back end shared with a larger startup community we also build.</p>
`,
  },
];
