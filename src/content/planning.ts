import type { Guide } from "./guides";
import { formatRange, formatUsd, pricing, projectPrice, type ProjectType } from "./pricing";

/** Guides that answer "how do I plan this?" questions rather than "what does it cost?". */

const rate = formatUsd(pricing.hourlyRate);
const mvp = projectPrice("mvp");

/** Effort implied by a confirmed price range at our hourly rate. */
const effort = (id: ProjectType) => {
  const project = projectPrice(id);
  const minHours = Math.round(project.min / pricing.hourlyRate);
  const maxHours = Math.round(project.max / pricing.hourlyRate);
  const months = (hours: number) =>
    (Math.round((hours / pricing.hoursPerMonth) * 2) / 2).toString();
  return {
    title: project.title,
    price: formatRange(project.min, project.max),
    hours: `${minHours.toLocaleString("en-US")}–${maxHours.toLocaleString("en-US")} hours`,
    months: `about ${months(minHours)}–${months(maxHours)}`,
  };
};

const rows = (["mvp", "mobile", "saas", "ai"] as ProjectType[]).map(effort);

export const planningGuides: Guide[] = [
  // ------------------------------------------------------------------
  {
    slug: "how-long-does-it-take-to-build-an-app",
    kind: "planning",
    title: "How long does it take to build an app?",
    seoTitle: "How Long Does It Take to Build an App? (2026)",
    seoDescription: `An MVP takes ${mvp.timeline} at HypoMatrix. See how long each stage takes, the effort behind mobile, SaaS and AI apps, and how to launch sooner.`,
    answer: `An MVP built by HypoMatrix takes ${mvp.timeline} from kick-off to launch. A bigger product, such as a full mobile app or a SaaS platform, takes longer; how much longer depends on the number of features and how many developers work on it at once.`,
    table: {
      label: "Project",
      columns: ["Typical price", "Effort", "Developer-months"],
      rows: rows.map((row) => ({
        label: row.title,
        values: [row.price, row.hours, row.months],
      })),
    },
    sections: [
      {
        heading: "Reading the table",
        html: `<p>The effort column is our confirmed price range divided by our rate of ${rate} an hour. A developer-month is ${pricing.hoursPerMonth} hours of one full-time developer.</p>
<p>Calendar time is shorter than developer-months when several people work in parallel: a design, a front-end and a back-end developer can move at the same time. It is longer when the work waits on decisions, content or third-party approvals such as app store review.</p>`,
      },
      {
        heading: "The stages of building an app",
        html: `<ol>
<li><strong>Discovery and scope.</strong> Agree who the users are, what the first version must do and what can wait. A clear written scope is the single biggest factor in hitting a date.</li>
<li><strong>Design.</strong> Map the main user journeys, then design the screens. Simple products reuse standard patterns; custom visual identities take longer.</li>
<li><strong>Build.</strong> Front end, back end, database and integrations, delivered in short cycles so you can click through working software every week or two.</li>
<li><strong>Testing.</strong> Check every flow on real phones and browsers, fix what breaks, and test with a few real users.</li>
<li><strong>Launch.</strong> Deploy the web app, or submit to the App Store and Google Play. Store review adds days you do not control.</li>
</ol>
<p>See how we run each stage on our <a href="/process">how we work</a> page.</p>`,
      },
      {
        heading: "What makes an app take longer",
        html: `<ul>
<li><strong>Scope that keeps growing.</strong> Every feature added mid-build pushes the date. Keep a "later" list instead.</li>
<li><strong>More platforms.</strong> A web app plus iOS and Android apps is more work than one. Cross-platform tools such as React Native keep it to one codebase; see <a href="/guides/react-native-vs-flutter">React Native vs Flutter</a>.</li>
<li><strong>Several user roles.</strong> Customers, providers and admins each need their own screens and permissions.</li>
<li><strong>Payments, integrations and AI.</strong> Each outside service adds setup, edge cases and testing.</li>
<li><strong>Slow decisions.</strong> Waiting days for feedback or content stalls the team.</li>
</ul>`,
      },
      {
        heading: "How to launch sooner",
        html: `<ul>
<li>Build an MVP first: the one thing users must be able to do, and nothing else. Our <a href="/resources/mvp-checklist">MVP checklist</a> helps you cut scope.</li>
<li>Start on one platform, usually the web, and add mobile apps once the product is proven.</li>
<li>Use ready-made services for login, payments and email instead of building them.</li>
<li>Name one decision-maker who can answer questions the same day.</li>
<li>Agree the scope in writing before development starts.</li>
</ul>
<p>Want a timeline for your own idea? Send us a short brief using our <a href="/resources/project-brief-template">project brief template</a> and we will reply with a scope, price and schedule.</p>`,
      },
    ],
    faqs: [
      {
        question: "How long does it take to build an MVP?",
        answer: `At HypoMatrix an MVP takes ${mvp.timeline} from kick-off to launch and costs ${formatRange(mvp.min, mvp.max)}.`,
      },
      {
        question: "Can an app be built in a month?",
        answer:
          "A very small first version can, if the scope is tightly limited and decisions are made quickly. Most products with accounts, payments or several user types need longer.",
      },
      {
        question: "Does adding more developers make it faster?",
        answer:
          "Up to a point. Separate parts of the product, such as design, front end and back end, can be built in parallel. Beyond that, more people add coordination time instead of speed.",
      },
      {
        question: "How long does App Store review take?",
        answer:
          "Usually a few days, but it is outside the developer's control and a rejection means fixing and resubmitting. Plan launch dates with a buffer for it.",
      },
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "how-to-choose-an-app-development-company",
    kind: "planning",
    title: "How to choose an app development company",
    seoTitle: "How to Choose an App Development Company",
    seoDescription:
      "How to choose an app or software development company: what to check, the questions to ask, red flags, and how to compare quotes fairly.",
    answer:
      "Choose a company that has shipped products like yours, lets you talk to the engineers who will build it, gives you a written scope with a fixed price or a clear rate, and puts the code and accounts in your name. Start with a small, defined piece of work before committing to a large one.",
    sections: [
      {
        heading: "1. Look at what they have actually shipped",
        html: `<p>Ask for live products you can open or download, not only screenshots. Check that they have built something close to yours in type (mobile app, SaaS, AI product) and in size. Ask what the company did on each one: design, build, or both.</p>`,
      },
      {
        heading: "2. Check independent reviews",
        html: `<p>Reviews on the company's own website are chosen by the company. Look for reviews on platforms the company does not control, such as Upwork, Clutch or Google, where clients rate finished, paid work.</p>`,
      },
      {
        heading: "3. Talk to the people who will build it",
        html: `<p>Ask to speak to the lead developer, not only to sales. You will learn more in fifteen minutes about how they think, how they handle unclear requirements and whether you can work with them.</p>`,
      },
      {
        heading: "4. Get a written scope and a clear price",
        html: `<p>A good proposal lists the features, what is not included, the timeline and the price, or a clear hourly or monthly rate. Vague quotes lead to disputes. Read our comparison of <a href="/guides/fixed-price-vs-time-and-materials">fixed price and time and materials</a> to decide which suits you.</p>`,
      },
      {
        heading: "5. Make sure you will own everything",
        html: `<p>Before you sign, check that the contract gives you the source code, the domain, the hosting account and the app store accounts. If the company keeps them, you are locked in.</p>`,
      },
      {
        heading: "6. Ask these questions on the first call",
        html: `<ul>
<li>What products like mine have you built, and can I see them?</li>
<li>Who exactly will work on my project, and how much of their time?</li>
<li>How often will I see working software?</li>
<li>How do you handle a change in scope?</li>
<li>How do you test before launch?</li>
<li>What happens after launch: support, fixes and hosting?</li>
<li>Who owns the code and the accounts?</li>
</ul>`,
      },
      {
        heading: "Red flags",
        html: `<ul>
<li>A firm price before they understand your product.</li>
<li>No live work you can try.</li>
<li>You never meet a developer.</li>
<li>They want every account in their own name.</li>
<li>Large upfront payment with no milestones.</li>
<li>Everything is "easy" and nothing is a risk.</li>
</ul>`,
      },
      {
        heading: "How to compare quotes fairly",
        html: `<p>Send every company the same brief; our free <a href="/resources/project-brief-template">project brief template</a> makes this easy. Then compare what each quote includes, not only the total: design, testing, launch, support and who owns what. A cheap quote that leaves out testing or launch is not cheaper.</p>
<p>Also compare the type of team: see <a href="/guides/agency-vs-freelancer-vs-in-house">agency vs freelancer vs in-house</a>.</p>`,
      },
      {
        heading: "Where HypoMatrix fits",
        html: `<p>HypoMatrix is a software development company based in ${pricing.proof.location}. We publish our prices: MVPs from ${formatUsd(mvp.min)}, and ${rate} an hour for hourly and dedicated work. We are ${pricing.proof.upwork}. See our <a href="/works">work</a>, our <a href="/team">team</a> and our <a href="/pricing">pricing</a>, then judge us by the same checklist.</p>`,
      },
    ],
    faqs: [
      {
        question: "Should I choose the cheapest quote?",
        answer:
          "Only if it includes the same things as the others. Compare scope, testing, launch, support and ownership before comparing price.",
      },
      {
        question: "Agency or freelancer?",
        answer:
          "A freelancer suits small, well-defined jobs. An agency suits products that need design, front end, back end and testing together, and continuity if one person leaves.",
      },
      {
        question: "Is it safe to hire a development company abroad?",
        answer:
          "Yes, if you check independent reviews, start with a small paid piece of work, pay against milestones and keep the code and accounts in your name. Platforms such as Upwork add payment protection.",
      },
      {
        question: "How many companies should I talk to?",
        answer:
          "Three is usually enough to compare. Send all of them the same written brief so the quotes are comparable.",
      },
    ],
  },
];
