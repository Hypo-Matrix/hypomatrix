import type { Guide } from "./guides";
import { formatRange, formatUsd, pricing, projectPrice } from "./pricing";

const rate = formatUsd(pricing.hourlyRate);
const monthly = formatUsd(pricing.hourlyRate * pricing.hoursPerMonth);
const mvp = projectPrice("mvp");
const mvpRange = formatRange(mvp.min, mvp.max);

const cta = `<p>Not sure which fits your project? <a href="/contact">Tell us about it</a> and we will give you a straight answer, even if it is not us. You can also see our <a href="/pricing">prices</a> or try the <a href="/pricing/cost-estimator">cost estimator</a>.</p>`;

/** Side-by-side guides for decisions buyers make before hiring. */
export const comparisons: Guide[] = [
  // ------------------------------------------------------------------
  {
    slug: "agency-vs-freelancer-vs-in-house",
    kind: "comparison",
    title: "Agency vs freelancer vs in-house team: which should build your product?",
    seoTitle: "Agency vs Freelancer vs In-House Developers",
    seoDescription:
      "Should you hire a development agency, a freelancer or your own team? A side-by-side comparison of cost, speed, risk and control, and when each one fits.",
    answer:
      "Hire a freelancer for a small, well-defined task; an agency to take a whole product from idea to launch without hiring; and an in-house team once the product is your core business and the work never stops.",
    table: {
      label: "What matters",
      columns: ["Freelancer", "Agency", "In-house team"],
      rows: [
        {
          label: "Best for",
          values: [
            "One clear task or skill",
            "A full product or first version",
            "A core product with endless work",
          ],
        },
        {
          label: "Time to start",
          values: ["Days", "Days to a couple of weeks", "Months of hiring"],
        },
        {
          label: "Skills covered",
          values: [
            "One person's skills",
            "Design, front end, back end, testing, launch",
            "Whatever you hire",
          ],
        },
        {
          label: "Cost model",
          values: [
            "Hourly or per task",
            "Fixed price or monthly team",
            "Salaries, benefits, tools and office",
          ],
        },
        {
          label: "If someone leaves",
          values: [
            "Work stops",
            "The agency replaces them",
            "You recruit again",
          ],
        },
        {
          label: "Management needed from you",
          values: ["High", "Low to medium", "High"],
        },
      ],
    },
    sections: [
      {
        heading: "When a freelancer is the right choice",
        html: `<p>A good freelancer is fast and affordable when the job is small and clear: a landing page, a bug fix, one integration. The risk grows with the size of the project. One person rarely covers design, front end, back end, testing and app-store release, so you end up hiring and coordinating several freelancers, and if one disappears the work stops.</p>`,
      },
      {
        heading: "When an agency is the right choice",
        html: `<p>An agency gives you a complete team for as long as you need it, without recruiting. It suits founders who need a whole product built, such as an MVP, a mobile app or a SaaS platform, and businesses whose own team is busy. A fixed-price project also moves the risk of overruns to the agency.</p>
<p>At HypoMatrix, for example, an MVP is a fixed-price project of ${mvpRange} that takes ${mvp.timeline}, and you can keep the same people afterwards as a dedicated team at ${monthly} per developer a month.</p>`,
      },
      {
        heading: "When to build an in-house team",
        html: `<p>Once the product is your business and there is always more to build, your own team makes sense: they build deep knowledge and you control priorities day to day. Hiring takes time and money, so many companies launch with an agency first and hire once the product has proven itself, with the agency handing over the code and documentation.</p>`,
      },
      {
        heading: "A common path",
        html: `<ol>
<li><strong>Validate</strong> the idea with an agency-built MVP.</li>
<li><strong>Grow</strong> it with a dedicated agency team while you find product-market fit.</li>
<li><strong>Hire</strong> your own engineers and take over, with the agency available for overflow work.</li>
</ol>${cta}`,
      },
    ],
    faqs: [
      {
        question: "Is an agency more expensive than a freelancer?",
        answer: `Per hour, often yes. Per finished product, not always: an agency covers every skill and carries the delivery risk on a fixed price. HypoMatrix charges ${rate} an hour, or a fixed price per project.`,
      },
      {
        question: "Can I start with an agency and move to an in-house team later?",
        answer:
          "Yes. Ask for the code, accounts and documentation to be handed over so your own engineers can take over without starting again.",
      },
      {
        question: "What should I ask a development agency before hiring?",
        answer:
          "Ask to see products they have built and that are live, who exactly will work on your project, how scope changes are priced, who owns the code, and what support looks like after launch.",
      },
    ],
  },

  // ------------------------------------------------------------------
  {
    slug: "react-native-vs-flutter",
    kind: "comparison",
    title: "React Native vs Flutter in 2026: which should you build your app with?",
    seoTitle: "React Native vs Flutter in 2026: Which to Choose",
    seoDescription:
      "React Native or Flutter for your iOS and Android app? A plain-language comparison of language, hiring, web reuse and performance, and when to pick each.",
    answer:
      "Both build iOS and Android apps from one codebase. Choose React Native if your team or web product already uses JavaScript or TypeScript and React; choose Flutter if you want one toolkit that draws every pixel itself and your team is happy to learn Dart.",
    table: {
      label: "What matters",
      columns: ["React Native", "Flutter"],
      rows: [
        { label: "Made by", values: ["Meta", "Google"] },
        { label: "Language", values: ["JavaScript / TypeScript", "Dart"] },
        {
          label: "How the interface is drawn",
          values: [
            "Uses each platform's native components",
            "Draws its own components with its own engine",
          ],
        },
        {
          label: "Sharing with a web app",
          values: [
            "Easy to share logic with React web apps",
            "Possible, but web is a separate target",
          ],
        },
        {
          label: "Hiring",
          values: [
            "Draws on the large JavaScript and React community",
            "Needs Dart developers, a smaller pool",
          ],
        },
        {
          label: "Good fit",
          values: [
            "Products with a web app, teams that know React",
            "Highly custom, design-heavy interfaces",
          ],
        },
      ],
    },
    sections: [
      {
        heading: "Why the choice matters less than you think",
        html: `<p>Both frameworks are mature, used in large production apps and able to deliver smooth apps on both stores. For most business apps, the quality of the team matters more than the framework. The choice is mostly about your team's language and whether you also have, or plan, a web product.</p>`,
      },
      {
        heading: "Choose React Native when",
        html: `<ul>
<li>Your web app is built with React, or your developers know JavaScript or TypeScript.</li>
<li>You want to share code and developers between web and mobile.</li>
<li>You want your app to use each platform's own interface components.</li>
</ul>`,
      },
      {
        heading: "Choose Flutter when",
        html: `<ul>
<li>Your interface is highly custom and must look identical on every device.</li>
<li>Your team already knows Dart or is starting fresh with mobile only.</li>
</ul>`,
      },
      {
        heading: "What we use and why",
        html: `<p>HypoMatrix builds mobile apps with React Native. We build web apps with React, Next.js and TypeScript, so a product that needs both a web app and a mobile app shares one language and one team, which saves time and money. A cross-platform app from us costs ${formatRange(projectPrice("mobile").min, projectPrice("mobile").max)}; see the <a href="/guides/app-development-cost">app development cost guide</a> or our <a href="/services/mobile-application">mobile app service</a>.</p>${cta}`,
      },
    ],
    faqs: [
      {
        question: "Is React Native or Flutter better in 2026?",
        answer:
          "Neither is better for every app. React Native suits teams that use JavaScript or React and products with a web app; Flutter suits highly custom interfaces and teams that know Dart.",
      },
      {
        question: "Is a cross-platform app as good as a native app?",
        answer:
          "For most business apps, yes. Fully native development makes sense for heavy graphics or deep hardware use, and it roughly doubles the build work because each platform is written separately.",
      },
      {
        question: "Which framework does HypoMatrix use?",
        answer:
          "We build mobile apps with React Native, alongside React and Next.js for the web.",
      },
    ],
  },

  // ------------------------------------------------------------------
  {
    slug: "poc-vs-prototype-vs-mvp",
    kind: "comparison",
    title: "Proof of concept vs prototype vs MVP: what is the difference?",
    seoTitle: "Proof of Concept vs Prototype vs MVP",
    seoDescription:
      "A proof of concept tests if it can work, a prototype tests how it should look, and an MVP tests if people will use and pay for it. When to build each.",
    answer:
      "A proof of concept tests whether an idea can technically work, a prototype shows how it will look and feel, and an MVP is a real, working first version that tests whether people will use and pay for it.",
    table: {
      label: "What matters",
      columns: ["Proof of concept", "Prototype", "MVP"],
      rows: [
        {
          label: "Question it answers",
          values: [
            "Can this be built?",
            "Is this the right experience?",
            "Will people use and pay for it?",
          ],
        },
        {
          label: "What you get",
          values: [
            "A small technical test",
            "Clickable screens, usually without real code behind them",
            "A working product real users can sign up to",
          ],
        },
        {
          label: "Who sees it",
          values: ["Your team", "Users in tests, investors", "Real customers"],
        },
        {
          label: "Typical effort",
          values: ["Days to a few weeks", "Days to a few weeks", "Weeks to a few months"],
        },
      ],
    },
    sections: [
      {
        heading: "Build a proof of concept when the risk is technical",
        html: `<p>If you are not sure something is even possible, for example an AI model reliably reading a certain kind of document, test that one thing first. A proof of concept is thrown away afterwards; its only job is to remove the technical doubt.</p>`,
      },
      {
        heading: "Build a prototype when the risk is the experience",
        html: `<p>A clickable prototype lets you put the flow in front of users and investors before writing production code. It is the cheapest way to find out that a screen is confusing or a step is missing.</p>`,
      },
      {
        heading: "Build an MVP when you need real proof",
        html: `<p>Only a working product tells you whether people will come back and pay. An MVP from HypoMatrix costs ${mvpRange} and takes ${mvp.timeline}; read the <a href="/guides/mvp-development-cost">MVP cost guide</a> for what drives the price.</p>${cta}`,
      },
    ],
    faqs: [
      {
        question: "Do I need a prototype before an MVP?",
        answer:
          "Not always. If the experience is simple or similar to products people already use, you can go straight to an MVP. If the flow is new or complex, a prototype first saves rework.",
      },
      {
        question: "Can a prototype be turned into an MVP?",
        answer:
          "The designs carry over, but a clickable prototype usually has no real code behind it, so the MVP is built properly from the designs.",
      },
    ],
  },

  // ------------------------------------------------------------------
  {
    slug: "fixed-price-vs-time-and-materials",
    kind: "comparison",
    title: "Fixed price vs time and materials: which contract is right for your project?",
    seoTitle: "Fixed Price vs Time and Materials Contracts",
    seoDescription:
      "Fixed price or time and materials for software development? How each model works, who carries the risk, and which suits MVPs, ongoing products and small jobs.",
    answer:
      "Choose a fixed price when you can describe what the first version needs, so the cost is known up front; choose time and materials when the work is ongoing or changes often, so you only pay for the hours actually spent.",
    table: {
      label: "What matters",
      columns: ["Fixed price", "Time and materials"],
      rows: [
        {
          label: "You pay for",
          values: ["An agreed result", "The hours worked"],
        },
        {
          label: "Budget certainty",
          values: ["High: the price is set up front", "Lower: depends on hours"],
        },
        {
          label: "Flexibility to change direction",
          values: ["Changes are quoted separately", "Change anything, any week"],
        },
        {
          label: "Who carries the overrun risk",
          values: ["The agency", "You"],
        },
        {
          label: "Best for",
          values: [
            "MVPs and first versions with a clear scope",
            "Ongoing products, fixes and changing priorities",
          ],
        },
      ],
    },
    sections: [
      {
        heading: "How a fixed-price project works",
        html: `<p>You and the agency agree the features, deliverables and price before work starts. If the work takes longer, the agency absorbs it. If you want something new, it is quoted as an addition, so the original price never changes silently. This needs a clear scope, which is why fixed-price projects usually start with a short scoping session.</p>`,
      },
      {
        heading: "How time and materials works",
        html: `<p>You pay for the hours spent, with regular reports on what was done. It suits work that cannot be fully described in advance: an evolving product, a backlog of improvements, or support after launch. A dedicated team billed monthly is a form of time and materials.</p>`,
      },
      {
        heading: "How HypoMatrix prices",
        html: `<ul>
<li><strong>Fixed price</strong> for MVPs and first versions, for example an MVP at ${mvpRange}.</li>
<li><strong>Hourly</strong> at ${rate} for small jobs and support.</li>
<li><strong>Dedicated team</strong> at ${monthly} per developer a month for ongoing products.</li>
</ul>
<p>See every option on the <a href="/pricing">pricing page</a>. Before you ask anyone for a fixed price, fill in our free <a href="/resources/project-brief-template">project brief template</a>.</p>${cta}`,
      },
    ],
    faqs: [
      {
        question: "Is fixed price cheaper than time and materials?",
        answer:
          "Not necessarily. A fixed price includes the agency's risk, while time and materials can cost less or more depending on how the work goes. Fixed price buys certainty; time and materials buys flexibility.",
      },
      {
        question: "Can a project start fixed-price and switch to time and materials?",
        answer:
          "Yes, and it is common: a fixed-price first version, then a monthly team or hourly work for improvements after launch.",
      },
    ],
  },
];
