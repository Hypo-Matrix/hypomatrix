import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { resources } from "@/content/resources";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Free Resources for Founders",
  description:
    "Free checklists and templates for founders building software: an MVP checklist and a project brief template to send to development agencies.",
  path: paths.resources.root,
});

const ResourcesPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Resources", path: paths.resources.root }]}
      title={
        <>
          Free tools for <em>founders</em>
        </>
      }
      description="Checklists and templates you can use as they are. No sign-up, no email required."
    />

    <Section>
      <ul className="grid border-l border-t sm:grid-cols-2">
        {resources.map((resource) => (
          <li key={resource.slug} className="border-b border-r">
            <Link
              href={paths.resources.details(resource.slug)}
              className="group flex h-full flex-col gap-4 p-8 transition-colors hover:bg-accent"
            >
              <span className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {resource.kind}
                <ArrowUpRight className="size-4 transition-colors group-hover:text-foreground" />
              </span>
              <span className="font-heading text-2xl">{resource.title}</span>
              <span className="text-sm text-muted-foreground">{resource.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  </>
);

export default ResourcesPage;
