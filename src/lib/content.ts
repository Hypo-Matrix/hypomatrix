import { postCategories, posts } from "@/content/blog";
import { format } from "date-fns";

export const categoryTitle = (slug: string | null) =>
  postCategories.find((category) => category.slug === slug)?.title ?? null;

export const postsInCategory = (slug: string) =>
  posts.filter((post) => post.category === slug);

/** "18 Apr, 2025" from "2025-04-18". */
export const formatDate = (iso: string) =>
  format(new Date(`${iso}T00:00:00`), "dd MMM, yyyy");
