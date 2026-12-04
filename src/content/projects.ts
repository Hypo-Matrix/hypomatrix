import type { Project } from "./types";

// Products we have built. Featured ones also show on the home page.
// To add one, copy an entry, put its images in public/images/works/, and edit it.
export const projects: Project[] = [
  {
    slug: "mirrorcut",
    title: "MirrorCut",
    category: "AI-powered application",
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
    slug: "upfounder-builder",
    title: "Upfounder Builder",
    category: "AI-powered application",
    description:
      "Describe what you want and Upfounder Builder builds a real web app you can refine, preview and publish, with no setup and no boilerplate.",
    image: "/images/works/upfounder-builder.png",
    previewLink: "https://builder.upfounder.co",
    tags: ["AI app builder", "Web app"],
    featured: true,
    content: `
<p>Upfounder Builder turns an idea into a working app. You describe it once, and it builds a real web app you can keep refining in the same chat, preview as you go and publish when it is ready.</p>
<h3>One chat. Full control.</h3>
<p>Three steps and zero setup: describe the app, refine it in conversation, and publish it. Everything a first version needs is built in, so founders can test an idea without writing boilerplate.</p>
`,
  },
  {
    slug: "upfounder",
    title: "Upfounder",
    category: "Web platform",
    description:
      "A network where founders hold each other accountable: goal tracking, weekly live sessions, expert advice and investor sessions in one place.",
    image: "/images/works/upfounder.png",
    previewLink: "https://upfounder.co",
    tags: ["Community", "Web platform"],
    featured: true,
    content: `
<p>Upfounder is an entrepreneurial network where like-minded founders connect, meet and collaborate, and hold each other accountable for what they set out to do.</p>
<h3>Everything a founder needs to stay on track</h3>
<ul>
  <li>Accountability with other founders</li>
  <li>Goal tracking</li>
  <li>Weekly live sessions</li>
  <li>Expert advice and investor sessions</li>
  <li>Resources for every stage</li>
</ul>
`,
  },
];
