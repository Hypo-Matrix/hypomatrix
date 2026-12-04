import type { Post, PostCategory } from "../types";
import howToGetCursorAiForFreeAsAStudent from "./how-to-get-cursor-ai-for-free-as-a-student";
import thePowerOfStorytellingInWebDesign from "./the-power-of-storytelling-in-web-design";
import howAiIsChangingWebDevelopment from "./how-ai-is-changing-web-development";
import howMuchDoesAWebsiteReallyCostIn2025 from "./how-much-does-a-website-really-cost-in-2025";
import monolithicVsMicroservicesArchitecture from "./monolithic-vs-microservices-architecture";

// To add a post: copy one of the files in this folder, edit it, and add it to this list.
const all: Post[] = [
  howToGetCursorAiForFreeAsAStudent,
  thePowerOfStorytellingInWebDesign,
  howAiIsChangingWebDevelopment,
  howMuchDoesAWebsiteReallyCostIn2025,
  monolithicVsMicroservicesArchitecture,
];

/** Newest first. */
export const posts = [...all].sort((a, b) => b.publishDate.localeCompare(a.publishDate));

export const postCategories: PostCategory[] = [
  { slug: "web-development", title: "Web Development" },
  { slug: "javascript", title: "JavaScript" },
  { slug: "frontend-frameworks", title: "Frontend Frameworks" },
  { slug: "backend-development", title: "Backend Development" },
  { slug: "devops-and-deployment", title: "DevOps & Deployment" },
];
