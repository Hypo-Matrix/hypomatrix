import { posts } from "@/content/blog";
import { guides } from "@/content/guides";
import { hirePages } from "@/content/hire";
import { resources } from "@/content/resources";
import { formatRange, formatUsd, pricing } from "@/content/pricing";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";
import paths from "@/router/paths";

export const dynamic = "force-static";

const link = (title: string, path: string, note?: string) =>
  `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

/** A plain-text summary of the site for AI assistants (llmstxt.org). */
export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} was founded by Sagar Dey and is based in ${site.address}. Rates: ${formatUsd(pricing.hourlyRate)}/hour. ${pricing.proof.upwork}.`,
    "",
    "## Services",
    ...services.map((service) =>
      link(service.title, paths.services.details(service.slug), service.description)
    ),
    "",
    "## Pricing",
    link("Pricing", paths.pricing.root, `${formatUsd(pricing.hourlyRate)}/hour; fixed-scope projects; dedicated developers billed monthly`),
    ...pricing.projects.map((project) =>
      link(project.title, paths.guides.details(project.guideSlug), formatRange(project.min, project.max))
    ),
    link("Cost estimator", paths.pricing.estimator),
    "",
    "## Guides",
    ...guides.map((guide) => link(guide.title, paths.guides.details(guide.slug), guide.answer)),
    "",
    "## Hire developers",
    ...hirePages.map((page) => link(page.title, paths.hire.details(page.slug), page.answer)),
    "",
    "## Free resources",
    ...resources.map((resource) => link(resource.title, paths.resources.details(resource.slug), resource.summary)),
    "",
    "## Work",
    ...projects.map((project) =>
      link(project.title, paths.works.details(project.slug), project.description)
    ),
    "",
    "## Company",
    link("Company facts", paths.company, "founder, location, services, prices and official profiles in one place"),
    link("Software development company in Bangladesh", paths.bangladesh),
    link("About", paths.about),
    link("Team", paths.team.root),
    link("Sagar Dey, founder", paths.team.details("sagar-dey")),
    link("How we work", paths.process),
    link("FAQ", paths.faq),
    link("Careers", paths.careers.root),
    link("Contact", paths.contact),
    "",
    "## Blog",
    ...posts.map((post) =>
      link(post.title, paths.blog.details(post.slug), post.description)
    ),
    "",
    "## Glossary",
    link("Software development glossary", paths.glossary, "plain definitions of MVP, SaaS, AI agent, RAG and more"),
    "",
    "## Contact",
    `- Email: ${site.email}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
