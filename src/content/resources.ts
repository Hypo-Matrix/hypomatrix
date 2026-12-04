/** Free, ungated resources: checklists and templates founders can use as-is. */

export type Resource = {
  slug: string;
  kind: "Checklist" | "Template";
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** What it is and how to use it, in one or two sentences. */
  summary: string;
  sections: {
    title: string;
    /** Checklist: things to tick. Template: prompts to answer. */
    items: string[];
  }[];
  /** Guides that go well with it. */
  guideSlugs: string[];
};

export const resources: Resource[] = [
  {
    slug: "mvp-checklist",
    kind: "Checklist",
    title: "The MVP checklist: 30 things to settle before, during and after you build",
    seoTitle: "MVP Checklist: 30 Steps From Idea to Launch",
    seoDescription:
      "A free MVP checklist for founders: what to decide before you build, how to keep scope tight, what to check before launch and what to measure after.",
    summary:
      "Use this list to plan a first version of your product. Tick each item before you move on; the ones you cannot tick yet are your real risks.",
    sections: [
      {
        title: "Before you build",
        items: [
          "Write the problem in one sentence, in your customer's words.",
          "Name the first group of users you will build for, as narrowly as you can.",
          "Talk to at least a handful of people in that group about the problem.",
          "List how they solve the problem today and what that costs them.",
          "Decide the one thing your MVP must let users do.",
          "Decide how you will know the MVP worked: a number you will measure.",
          "Set a budget and a launch date you will not move.",
        ],
      },
      {
        title: "Scope",
        items: [
          "Write every feature you want, then mark each one 'must have' or 'later'.",
          "Keep only the must-haves needed for the one thing users must do.",
          "Choose one platform to start: usually the web.",
          "Use ready-made services for login, payments and email instead of building them.",
          "Collect screenshots of products you like and what you like about them.",
          "Agree the scope in writing before development starts.",
        ],
      },
      {
        title: "During the build",
        items: [
          "Get a working version to click through every week or two.",
          "Test with a few real users before launch, not only your team.",
          "Write down every new idea in a 'later' list instead of adding it now.",
          "Make sure you own the code, domain and every account from day one.",
          "Set up analytics so you can measure the number you chose.",
        ],
      },
      {
        title: "Before launch",
        items: [
          "Test sign-up, the core action and payment on a phone and a laptop.",
          "Add a privacy policy and terms of service.",
          "Set up error tracking so you see problems before users report them.",
          "Prepare a simple way for users to reach you with feedback.",
          "Check that pages load quickly and can be found by search engines.",
          "Decide where your first users will come from on launch day.",
        ],
      },
      {
        title: "After launch",
        items: [
          "Talk to your first users within the first two weeks.",
          "Watch the number you chose, weekly.",
          "Fix what blocks users before adding new features.",
          "Review the 'later' list against what users actually asked for.",
          "Decide: keep going, change direction, or stop.",
          "Plan the next version only once the data is in.",
        ],
      },
    ],
    guideSlugs: ["mvp-development-cost", "poc-vs-prototype-vs-mvp"],
  },
  {
    slug: "project-brief-template",
    kind: "Template",
    title: "Software project brief template: what to send a development agency",
    seoTitle: "Free Software Project Brief Template",
    seoDescription:
      "A free software project brief template. Answer these questions before you contact a development agency or freelancer and get faster, more accurate quotes.",
    summary:
      "Copy this template, answer the questions you can, and send it to the agencies you are talking to. A clear brief gets you faster and more comparable quotes; blank answers are fine and show what to discuss.",
    sections: [
      {
        title: "About you",
        items: [
          "Company or project name and website, if any.",
          "Who will make decisions on the project, and who is the day-to-day contact?",
          "Have you worked with a development team before? What went well or badly?",
        ],
      },
      {
        title: "The problem and the users",
        items: [
          "What problem does the product solve, in one or two sentences?",
          "Who are the users? Describe the main types of user.",
          "How do they solve the problem today?",
        ],
      },
      {
        title: "What you want built",
        items: [
          "Web app, mobile app (iOS, Android or both), desktop app, or a mix?",
          "List the must-have features for the first version.",
          "List the features that can wait for a later version.",
          "Links or screenshots of products you like, and what you like about them.",
          "Do you have designs, wireframes or a prototype already?",
        ],
      },
      {
        title: "Technical details",
        items: [
          "Is this a new product or a change to an existing one? If existing, what is it built with?",
          "Which other services must it connect to (payments, CRM, email, AI models)?",
          "Any requirements on where data is stored, security or compliance?",
          "Who will host and run it after launch?",
        ],
      },
      {
        title: "Budget, timing and how you want to work",
        items: [
          "What budget range have you set?",
          "Is there a launch date, and what happens if it moves?",
          "Fixed price for an agreed scope, or an hourly or monthly team?",
          "What support do you expect after launch?",
        ],
      },
    ],
    guideSlugs: ["fixed-price-vs-time-and-materials", "agency-vs-freelancer-vs-in-house"],
  },
];

export const findResource = (slug: string) =>
  resources.find((resource) => resource.slug === slug);

/** The resource as plain text, for copying into an email or document. */
export const resourceAsText = (resource: Resource, siteUrl: string) =>
  [
    resource.title,
    "",
    ...resource.sections.flatMap((section) => [
      section.title.toUpperCase(),
      ...section.items.map((item) =>
        resource.kind === "Checklist" ? `[ ] ${item}` : `${item}\n   Answer: `
      ),
      "",
    ]),
    `From HypoMatrix: ${siteUrl}`,
  ].join("\n");
