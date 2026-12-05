import {
  Globe,
  Layers,
  Monitor,
  Rocket,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { Service } from "./types";

// Each service has its own page at /services/<slug>.
// Write every page for the people who would buy it: what they get, how it works,
// how long it takes and what it costs to work with us.

const stepImages = [
  "/images/steps/research.jpg",
  "/images/steps/design.jpg",
  "/images/steps/development.jpg",
  "/images/steps/testing.jpg",
];

const withImages = (steps: { title: string; description: string }[]) =>
  steps.map((step, i) => ({ ...step, image: stepImages[i % stepImages.length] }));

export const services: Service[] = [
  // ----------------------------------------------------------------------
  {
    slug: "ai-powered-applications",
    title: "AI App Development",
    category: "Artificial Intelligence",
    description:
      "AI-powered applications with real jobs to do: agents that carry out multi-step work, assistants that turn a description into a result, and AI features inside your existing product.",
    seoTitle: "AI App Development Agency: AI Agents, Assistants & AI Features",
    seoDescription:
      "HypoMatrix builds AI-powered applications: AI agents, chat and prompt-driven products, and AI features for existing software, with cost and quality kept in check.",
    icon: Sparkles,
    image: "/images/works/mirrorcut.png",
    intro:
      "We design and build products with AI at their core, from the model and prompts to the interface your customers use every day.",
    audience: [
      "Startups building a product around AI",
      "Software companies adding AI features to an existing product",
      "Teams that want to automate repetitive, multi-step work",
    ],
    content: `
<h2>AI that does a real job inside your product</h2>
<p>Most AI projects fail for the same reason: the model is impressive in a demo, but nobody can rely on it inside a real workflow. We start from the job instead. What should the AI do, for whom, how often, and how will people check its work? Then we choose the models, prompts and tools that do that job reliably, at a cost that makes sense.</p>
<p>We build AI products ourselves, so we know where they break. <a href="/works/mirrorcut">MirrorCut</a> is an AI video editor whose agent cuts, captions and adds motion graphics to a creator's recordings, and <a href="/works/ai-app-builder">an AI app builder</a> we engineer turns a plain description into a working web app. The lessons from running them in production go into every client project.</p>

<h2>What we build</h2>
<ul>
  <li><strong>AI agents</strong> that plan and carry out multi-step work: research, drafting, editing, data entry, support triage.</li>
  <li><strong>Chat and prompt-driven products</strong> where users describe what they want and get a finished result they can refine.</li>
  <li><strong>AI features in existing software</strong>: summaries, search over your own documents, recommendations, smart forms, classification.</li>
  <li><strong>Internal tools</strong> that put AI to work on your own data, with the right people able to review and approve its output.</li>
</ul>

<h2>Reliable, reviewable and affordable</h2>
<p>An AI feature is only useful if people trust it. We design every product so users can see, review and steer what the AI did, instead of trusting a black box. Behind the scenes we test against real examples, track quality over time, and put limits on cost and speed before launch, so a busy day never turns into a surprise bill.</p>
<p>We are model-agnostic. We pick between providers such as OpenAI, Anthropic and Google, or open models you host yourself, based on quality, speed, price and where your data is allowed to go, and we keep it possible to switch later.</p>

<h2>Your data stays yours</h2>
<p>We agree up front what data the AI may see, where it is processed and how long it is kept. Sensitive data can be masked before it reaches a model, and nothing is used to train third-party models without your permission.</p>
`,
    stack: [
      "OpenAI, Anthropic & Google models",
      "Open-source models",
      "Next.js",
      "Node.js",
      "Python",
      "Vector databases",
      "React Native",
    ],
    timeline:
      "4–6 weeks for a working prototype; 2–4 months for a production launch",
    engagement:
      "A fixed-price discovery and prototype, then fixed-scope milestones or a monthly team",
    steps: withImages([
      {
        title: "Find the right job for AI",
        description:
          "We look at your product and your users to find where AI saves real time or unlocks something new, and where plain software is still the better answer.",
      },
      {
        title: "Prototype and evaluate",
        description:
          "We build a working prototype quickly, test it on real examples and measure quality, speed and cost before anything is built for production.",
      },
      {
        title: "Build the product around it",
        description:
          "We design the interface, the agent or workflow and the integrations, so people can review and steer what the AI does.",
      },
      {
        title: "Launch and improve",
        description:
          "We ship with monitoring and cost limits in place, then keep improving results as models and your users' needs change.",
      },
    ]),
    faqs: [
      {
        question: "How much does it cost to build an AI app?",
        answer:
          "It depends mostly on how much the AI has to do on its own and how many systems it connects to. We start with a fixed-price discovery and prototype, so you see the AI working on your real examples, and know the cost of the full build, before committing to it.",
      },
      {
        question: "Which AI model will you use?",
        answer:
          "The one that does your job best for the price. We compare models from OpenAI, Anthropic, Google and open-source options on your own examples, and build so the model can be swapped later without rewriting the product.",
      },
      {
        question: "What will the AI cost to run each month?",
        answer:
          "We estimate running costs during the prototype, based on real usage, and design to keep them low: smaller models where they are good enough, caching, and limits per user. You see the numbers before launch.",
      },
      {
        question: "Can you add AI to our existing software?",
        answer:
          "Yes. Many projects add one well-chosen AI feature, such as search over your documents, summaries or an assistant, to a product that already works, without rebuilding it.",
      },
      {
        question: "Is our data safe?",
        answer:
          "We agree what data the AI may use, where it is processed and how long it is kept. Sensitive fields can be masked before they reach a model, and your data is not used to train third-party models without your permission.",
      },
    ],
    relatedProjects: ["mirrorcut", "ai-app-builder"],
  },

  // ----------------------------------------------------------------------
  {
    slug: "saas-development",
    title: "SaaS Development",
    category: "Software as a service",
    description:
      "Subscription software built to grow: accounts and teams, billing, dashboards and admin tools, on an architecture that scales with your customers.",
    seoTitle: "SaaS Development Company: Build & Scale Your SaaS Product",
    seoDescription:
      "HypoMatrix designs and builds SaaS products end to end: multi-tenant architecture, subscriptions and billing, dashboards, integrations and ongoing development.",
    icon: Layers,
    image: "/images/works/founderuplift-2026.jpg",
    intro:
      "We design, build and grow software-as-a-service products, from the first paying customer to the thousandth.",
    audience: [
      "Founders turning an idea or a service business into a SaaS product",
      "SaaS companies that need more engineering capacity",
      "Businesses replacing spreadsheets and manual work with their own platform",
    ],
    content: `
<h2>Everything a SaaS product needs, built once and built well</h2>
<p>A SaaS product is more than its main feature. Customers need to sign up, invite their team, pay, get help and trust that their data is safe. You need dashboards to see what is happening and admin tools to run the business. We build all of it, so your team can focus on the part that makes your product different.</p>
<ul>
  <li><strong>Accounts and teams</strong>: sign-up and sign-in (including Google and single sign-on), roles and permissions, inviting colleagues.</li>
  <li><strong>Subscriptions and billing</strong>: plans, free trials, upgrades and downgrades, invoices and payment providers such as Stripe.</li>
  <li><strong>Multi-tenant architecture</strong>: each customer's data kept separate and secure, on infrastructure that grows with you.</li>
  <li><strong>Dashboards and admin</strong>: the numbers your customers care about, and the tools your team needs to support them.</li>
  <li><strong>Integrations and APIs</strong>: connections to the tools your customers already use, and an API of your own when you need one.</li>
</ul>

<h2>Built to grow with you</h2>
<p>We choose proven, well-supported technology and keep the architecture as simple as your product allows. That keeps it fast to change while you are still learning what customers want, and ready to scale once they arrive. Automated tests, monitoring and regular releases come as standard, so new features don't break old ones.</p>
<p>We have built and run SaaS platforms, including <a href="/works/founder-accountability-network">a network where founders hold each other accountable</a> and <a href="/works/mirrorcut">MirrorCut</a>, a subscription AI video editor.</p>

<h2>From launch to long-term partner</h2>
<p>Most SaaS products are never finished. After launch we can stay on as your product team, shipping improvements every week, or hand over to your own engineers with documentation and a clean codebase.</p>
`,
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Stripe",
      "AWS",
    ],
    timeline: "3–6 months for a first version; then continuous releases",
    engagement:
      "Fixed-scope build for the first version, then a monthly product team",
    steps: withImages([
      {
        title: "Discovery and product plan",
        description:
          "We map your customers, their jobs and your business model, and agree on the smallest product that people will pay for.",
      },
      {
        title: "UX and interface design",
        description:
          "Clickable designs for every key screen, from sign-up to the main workflow, tested with you before development starts.",
      },
      {
        title: "Build in short releases",
        description:
          "We build in two-week cycles with a working version you can try after each one, including accounts, billing and admin.",
      },
      {
        title: "Launch, measure and grow",
        description:
          "We launch with monitoring and analytics in place, then prioritise the next features from what real customers do.",
      },
    ]),
    faqs: [
      {
        question: "How long does it take to build a SaaS product?",
        answer:
          "A focused first version usually takes three to six months, depending on how many workflows and integrations it needs. We agree the scope with you before we start, and you can try a working version every two weeks.",
      },
      {
        question: "Do you handle subscriptions and payments?",
        answer:
          "Yes. We set up plans, trials, upgrades, invoices and taxes with payment providers such as Stripe, and connect them to your product's accounts and permissions.",
      },
      {
        question: "Will the product scale if we grow quickly?",
        answer:
          "We build on proven cloud infrastructure with each customer's data kept separate, and keep the architecture simple so it can scale without a rewrite.",
      },
      {
        question: "Who owns the code?",
        answer:
          "You do. The code, designs and accounts are yours, and we document everything so your own team can take over at any time.",
      },
      {
        question: "Can you take over an existing SaaS product?",
        answer:
          "Yes. We start with a short review of the codebase and infrastructure, fix what is risky, and then continue development with your team or on our own.",
      },
    ],
    relatedProjects: ["founder-accountability-network", "mirrorcut"],
  },

  // ----------------------------------------------------------------------
  {
    slug: "mvp-development",
    title: "MVP Development",
    category: "Startups",
    description:
      "A first version of your product, focused on the one problem that matters, in front of real users in weeks instead of months.",
    seoTitle: "MVP Development for Startups: Launch Your First Version Fast",
    seoDescription:
      "HypoMatrix builds MVPs for startups and founders: product scoping, design and development of a focused first version, launched in weeks and ready to grow.",
    icon: Rocket,
    image: "/images/works/sportinerd.jpg",
    intro:
      "We help founders turn an idea into a working first product, launched to real users fast and built so it can grow.",
    audience: [
      "Founders validating a new product idea",
      "Startups preparing to raise or to show investors traction",
      "Companies testing a new product line before a full build",
    ],
    content: `
<h2>The fastest way to learn if your idea works</h2>
<p>An MVP (minimum viable product) is the smallest version of your product that real users will use, and ideally pay for. Its job is to answer your biggest question as quickly and cheaply as possible: will people want this? We help you decide what goes in, what waits, and then build it properly.</p>

<h2>Scoped for learning, built for growth</h2>
<p>A good MVP is small, not sloppy. We cut scope ruthlessly, but what we build is production quality, on the same technology we would use for a full product. When your users ask for more, you keep building on it instead of starting again.</p>
<ul>
  <li><strong>Product scoping</strong>: one workshop to turn your idea into a short list of must-have features and a clear launch goal.</li>
  <li><strong>Design that converts</strong>: a simple, clean interface so first users understand the product without a demo.</li>
  <li><strong>Web or mobile</strong>: a web app, a mobile app for iOS and Android, or both, depending on where your users are.</li>
  <li><strong>Analytics from day one</strong>: so you can see what users actually do and decide what to build next.</li>
</ul>

<h2>Built by people who launch their own products</h2>
<p>We launch products of our own and know the pressure of a first release. <a href="/works/ai-app-builder">The AI app builder</a> we engineer, which turns a description into a working web app, started as a focused first version and grew from there.</p>

<h2>After the MVP</h2>
<p>Once your first users are in, we help you read what they do, decide what to build next, and keep shipping, as your product team or alongside your own developers.</p>
`,
    stack: ["Next.js", "React", "React Native", "Node.js", "TypeScript", "MongoDB", "Firebase"],
    timeline: "6–12 weeks from kick-off to launch",
    engagement: "Fixed scope and fixed price, agreed after a scoping workshop",
    steps: withImages([
      {
        title: "Scope the first version",
        description:
          "A workshop to agree on the problem, the users and the few features the first version needs, with everything else parked for later.",
      },
      {
        title: "Design the core journey",
        description:
          "Clickable designs of the main flow, from first visit to the moment users get value, reviewed with you before we build.",
      },
      {
        title: "Build and test",
        description:
          "We build in short cycles with a working version each week, and test on real devices before launch.",
      },
      {
        title: "Launch and learn",
        description:
          "We launch with analytics in place and help you turn what early users do into the plan for the next version.",
      },
    ]),
    faqs: [
      {
        question: "How long does it take to build an MVP?",
        answer:
          "Most MVPs take six to twelve weeks from kick-off to launch. A tight scope is what keeps it fast, so we agree on it in a workshop before development starts.",
      },
      {
        question: "How much does an MVP cost?",
        answer:
          "After the scoping workshop we give you a fixed price for the agreed first version, so the cost doesn't change unless you choose to add to the scope.",
      },
      {
        question: "Will we have to rebuild the product later?",
        answer:
          "No. We keep the scope small but build on the same production-quality technology we use for full products, so you keep building on the MVP when it works.",
      },
      {
        question: "Should our MVP be a web app or a mobile app?",
        answer:
          "It depends where your users are and what they need to do. A web app is usually faster to launch and update; a mobile app makes sense when the product relies on the phone, such as notifications or the camera. We will recommend one in the workshop.",
      },
      {
        question: "Can you help after launch?",
        answer:
          "Yes. We help you measure what users do, plan the next version and keep shipping, either as your product team or alongside your own developers.",
      },
    ],
    relatedProjects: ["ai-app-builder", "founder-accountability-network"],
  },

  // ----------------------------------------------------------------------
  {
    slug: "website-development",
    title: "Website Development",
    category: "Web",
    description:
      "Fast, search-friendly websites and web applications, designed around your brand and built to turn visitors into customers.",
    seoTitle: "Website Development Company: Custom, Fast & SEO-Friendly Websites",
    seoDescription:
      "HypoMatrix designs and develops custom websites and web applications: responsive, fast, search-friendly and easy to update, built with Next.js and React.",
    icon: Globe,
    image: "/images/services/website-development.jpg",
    intro:
      "We design and develop fast, search-friendly websites and web applications that look like your brand and work on every device.",
    audience: [
      "Businesses that need a new website or a redesign",
      "Companies whose website is slow, hard to update or not found on Google",
      "Teams that need a web application or customer portal",
    ],
    content: `
<h2>A website that works as hard as you do</h2>
<p>Your website is often the first conversation a customer has with your business. It should load in a moment, explain clearly what you do, work perfectly on a phone and make it easy to get in touch. We design and build websites around those goals, not around templates.</p>

<h2>What we build</h2>
<ul>
  <li><strong>Company and marketing websites</strong>: clear pages for your services, work and team, with forms and booking that turn visitors into leads.</li>
  <li><strong>Web applications</strong>: customer portals, dashboards, booking and ordering systems, internal tools.</li>
  <li><strong>E-commerce</strong>: online stores with product catalogues, carts and secure payments.</li>
  <li><strong>Redesigns and rebuilds</strong>: a modern, faster website that keeps the search rankings you have already earned.</li>
</ul>

<h2>Fast, found and easy to manage</h2>
<p><strong>Speed:</strong> we build with modern frameworks such as Next.js and React, optimise every image and keep pages light, so they pass Google's Core Web Vitals.</p>
<p><strong>Search:</strong> every site comes with clean page titles and descriptions, structured data, a sitemap and proper redirects, so search engines understand each page.</p>
<p><strong>Ownership:</strong> you can update text, images and pages yourself, and the code, domain and hosting accounts are always in your name.</p>

<h2>Designed for your brand</h2>
<p>We start with your customers and your brand, not a theme. Our designers create the look, layout and content structure with you, and our engineers make it real, pixel for pixel, on every screen size.</p>
`,
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Headless CMS", "Vercel"],
    timeline: "3–6 weeks for a company website; 2–4 months for a web application",
    engagement: "Fixed scope and fixed price, with optional monthly care and updates",
    steps: withImages([
      {
        title: "Research & strategy",
        description:
          "We study your business, audience and competitors, and plan the pages, content and search keywords the site needs to succeed.",
      },
      {
        title: "Design & prototyping",
        description:
          "We design the look and layout of every key page, for desktop and mobile, and refine it with you before development starts.",
      },
      {
        title: "Development & integration",
        description:
          "We build the site with modern technology, connect forms, booking, payments and analytics, and make every page fast.",
      },
      {
        title: "Testing & launch",
        description:
          "We test on real devices and browsers, check speed and search setup, and launch with redirects so no existing ranking is lost.",
      },
    ]),
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer:
          "A company website usually takes three to six weeks from the first call to launch. Web applications with accounts, dashboards or payments take longer, typically two to four months.",
      },
      {
        question: "Will my website be optimised for Google?",
        answer:
          "Yes. Every site we build has fast pages, clean titles and descriptions, structured data, a sitemap and mobile-friendly design. We also set up Google Search Console so you can see how it performs.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. We can connect an easy content editor so you can change text, images, blog posts and pages without a developer.",
      },
      {
        question: "Will I lose my Google rankings with a redesign?",
        answer:
          "Not if the move is done carefully. We map every old page to its new address with redirects and keep the content that already ranks.",
      },
      {
        question: "Do you provide hosting and maintenance?",
        answer:
          "We set up fast, reliable hosting in your name and can look after updates, backups and small changes every month.",
      },
    ],
    relatedProjects: ["founder-accountability-network"],
  },

  // ----------------------------------------------------------------------
  {
    slug: "mobile-application",
    title: "Mobile App Development",
    category: "Mobile",
    description:
      "iOS and Android apps with smooth, intuitive experiences, built from one codebase and published to the App Store and Google Play.",
    seoTitle: "Mobile App Development Company: iOS & Android Apps",
    seoDescription:
      "HypoMatrix builds iOS and Android apps with React Native: UX design, development, backend and API integration, app store launch and ongoing updates.",
    icon: Smartphone,
    image: "/images/services/mobile-application.webp",
    intro:
      "We design and build mobile apps for iOS and Android that people enjoy using, from the first sketch to the app store and beyond.",
    audience: [
      "Startups launching a mobile-first product",
      "Businesses giving their customers an app for booking, ordering or self-service",
      "Companies with a web product that need a companion app",
    ],
    content: `
<h2>One app, iPhone and Android</h2>
<p>We build mobile apps with React Native, which lets one codebase run natively on both iOS and Android. You get an app that looks and feels at home on each platform, at close to the cost and time of building one, and every update reaches all your users at once.</p>

<h2>What we build</h2>
<ul>
  <li><strong>Consumer apps</strong> with sign-up, profiles, feeds, chat and notifications.</li>
  <li><strong>Business apps</strong> for booking, ordering, payments, loyalty and customer self-service.</li>
  <li><strong>Companion apps</strong> for an existing web product or SaaS platform, sharing the same accounts and data.</li>
  <li><strong>Internal apps</strong> for field teams, inspections and operations, including offline use.</li>
</ul>

<h2>Designed for thumbs, not desktops</h2>
<p>Good mobile apps are designed for one hand and short moments. Our designers map the few things users do most and make them effortless, then refine the details: loading states, empty screens, error messages and accessibility, so the app feels polished from the first launch.</p>

<h2>Backend, launch and updates included</h2>
<p>Most apps need more than screens: accounts, a database, an API, payments and push notifications. We build that too, then prepare your store listings, handle the review process for the App Store and Google Play, and keep the app up to date as new iOS and Android versions arrive.</p>
`,
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Firebase", "MongoDB", "REST & GraphQL APIs"],
    timeline: "2–4 months for a first version on both stores",
    engagement: "Fixed-scope first release, then a monthly retainer for updates",
    steps: withImages([
      {
        title: "Research & discovery",
        description:
          "We learn your app's goals, users and market, and agree on the core journeys and features for the first release.",
      },
      {
        title: "UI/UX design",
        description:
          "We design every key screen for iOS and Android, focused on easy navigation, smooth interactions and accessibility.",
      },
      {
        title: "Development & integration",
        description:
          "We build the app and its backend, connect payments, notifications and third-party services, and keep data secure.",
      },
      {
        title: "Testing & store launch",
        description:
          "We test on real devices and operating system versions, then publish to the App Store and Google Play and handle the reviews.",
      },
    ]),
    faqs: [
      {
        question: "Do you build for both iOS and Android?",
        answer:
          "Yes. We use React Native, so one codebase runs natively on both iPhone and Android, which saves time and cost and keeps both versions in step.",
      },
      {
        question: "How long does it take to build a mobile app?",
        answer:
          "A first version usually takes two to four months, including design, backend, testing and publishing to both app stores.",
      },
      {
        question: "Do you publish the app to the App Store and Google Play?",
        answer:
          "Yes. We prepare the store listings, screenshots and privacy details, submit the app and handle any questions from Apple or Google during review.",
      },
      {
        question: "Can the app work with our existing website or system?",
        answer:
          "Yes. We connect the app to your existing accounts, database or API, or build a new backend that both your website and app can share.",
      },
      {
        question: "What happens after launch?",
        answer:
          "We monitor crashes and reviews, release improvements, and update the app for new iOS and Android versions, usually on a monthly plan.",
      },
    ],
    relatedProjects: [],
  },

  // ----------------------------------------------------------------------
  {
    slug: "desktop-application",
    title: "Desktop App Development",
    category: "Desktop",
    description:
      "Desktop applications for Windows and macOS that streamline daily work, connect to your systems and keep running offline.",
    seoTitle: "Desktop Application Development: Windows & macOS Software",
    seoDescription:
      "HypoMatrix develops custom desktop applications for Windows and macOS: workflow tools, offline-first software and integrations with your existing systems.",
    icon: Monitor,
    image: "/images/services/desktop-application.jpg",
    intro:
      "We build desktop software for Windows and macOS that makes daily work faster, from internal tools to products you sell.",
    audience: [
      "Businesses whose teams work in a desktop tool all day",
      "Software companies that need a desktop version of their product",
      "Teams that need software to work offline or with local files and devices",
    ],
    content: `
<h2>When the desktop is the right place</h2>
<p>Some work is best done in a desktop app: it is always one click away, works without an internet connection, handles large files and talks directly to printers, scanners and other hardware. We build desktop applications for these jobs, for your own team or as a product for your customers.</p>

<h2>What we build</h2>
<ul>
  <li><strong>Workflow tools</strong> that replace spreadsheets and manual steps in daily operations.</li>
  <li><strong>Offline-first software</strong> that keeps working without a connection and syncs when it is back.</li>
  <li><strong>Desktop versions of web products</strong>, sharing accounts and data with your website or SaaS platform.</li>
  <li><strong>Integrations</strong> with local files, devices and your existing business systems.</li>
</ul>

<h2>Cross-platform, secure and easy to update</h2>
<p>Where it suits the project, we build one application that runs on both Windows and macOS, using modern web technology for the interface. Installers, automatic updates and secure handling of local data are part of every build, so your users always have the latest version without lifting a finger.</p>

<h2>Built around how your team works</h2>
<p>Before we design anything, we watch how people do the work today. The best desktop tools remove steps, remember what users did last time and make the common tasks one keystroke away.</p>
`,
    stack: ["Electron", "React", "TypeScript", "Node.js", "SQLite", "REST APIs"],
    timeline: "2–4 months for a first version",
    engagement: "Fixed-scope first release, then ongoing support and updates",
    steps: withImages([
      {
        title: "Research & planning",
        description:
          "We understand your application's goals, users and requirements, and how the work is done today, before planning the build.",
      },
      {
        title: "UI/UX design",
        description:
          "We design an interface built for long working sessions: clear navigation, keyboard shortcuts and the common tasks within reach.",
      },
      {
        title: "Development & integration",
        description:
          "We develop the application for Windows and macOS, with secure local data and integrations with your existing systems.",
      },
      {
        title: "Testing & rollout",
        description:
          "We test across operating systems, package installers with automatic updates and help roll the software out to your team or customers.",
      },
    ]),
    faqs: [
      {
        question: "Can one desktop app run on both Windows and macOS?",
        answer:
          "Usually, yes. Where it suits the project we build a single cross-platform application, which keeps cost down and both versions in step.",
      },
      {
        question: "Can the app work offline?",
        answer:
          "Yes. We can store data locally so the app keeps working without a connection, then sync safely with your server when it is back online.",
      },
      {
        question: "How do users get updates?",
        answer:
          "We build automatic updates into the app, so users get new versions in the background without reinstalling anything.",
      },
      {
        question: "Can it connect to our existing systems?",
        answer:
          "Yes. We connect desktop apps to your databases, APIs, local files and devices such as printers and scanners.",
      },
    ],
    relatedProjects: [],
  },
];
