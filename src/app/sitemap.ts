import { postCategories, posts } from "@/content/blog";
import { careers } from "@/content/careers";
import { legalPages } from "@/content/legal";
import { projects } from "@/content/projects";
import { guides } from "@/content/guides";
import { hirePages } from "@/content/hire";
import { resources } from "@/content/resources";
import { services } from "@/content/services";
import { team } from "@/content/team";
import { postsInCategory } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import paths from "@/router/paths";
import type { MetadataRoute } from "next";

type Entry = MetadataRoute.Sitemap[number];

const entry = (
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"],
  lastModified?: string
): Entry => ({
  url: absoluteUrl(path),
  priority,
  changeFrequency,
  ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", 1, "daily"),
    ...[
      paths.about,
      paths.contact,
      paths.faq,
      paths.blog.root,
      paths.works.root,
      paths.services.root,
      paths.team.root,
      paths.careers.root,
      paths.process,
      paths.pricing.root,
      paths.pricing.estimator,
      paths.guides.root,
      paths.hire.root,
      paths.resources.root,
      paths.glossary,
      paths.company,
      paths.bangladesh,
    ].map((path) => entry(path, 0.8, "weekly")),
    ...hirePages.map((page) =>
      entry(paths.hire.details(page.slug), 0.8, "monthly")
    ),
    ...resources.map((resource) =>
      entry(paths.resources.details(resource.slug), 0.6, "monthly")
    ),
    ...guides.map((guide) =>
      entry(paths.guides.details(guide.slug), 0.8, "monthly")
    ),
    ...services.map((item) =>
      entry(paths.services.details(item.slug), 0.8, "monthly")
    ),
    ...posts.map((item) =>
      entry(paths.blog.details(item.slug), 0.7, "weekly", item.publishDate)
    ),
    ...postCategories
      .filter((item) => postsInCategory(item.slug).length > 0)
      .map((item) => entry(paths.blog.category(item.slug), 0.5, "weekly")),
    ...projects.map((item) =>
      entry(paths.works.details(item.slug), 0.7, "monthly")
    ),
    ...careers.map((item) =>
      entry(paths.careers.details(item.slug), 0.7, "weekly")
    ),
    ...team.map((item) => entry(paths.team.details(item.slug), 0.6, "monthly")),
    ...legalPages.map((item) => entry(`/${item.slug}`, 0.3, "yearly")),
  ];
}
