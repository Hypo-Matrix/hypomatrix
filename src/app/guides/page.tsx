import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { guides } from "@/content/guides";
import { formatRange, projectPrice } from "@/content/pricing";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Software Development Cost Guides",
  description:
    "What it really costs to build an MVP, a mobile app, a SaaS product or an AI app, with real price ranges from HypoMatrix.",
  path: paths.guides.root,
});

const GuidesPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Guides", path: paths.guides.root }]}
      title={
        <>
          What software <em>really costs</em>
        </>
      }
      description="Straight answers with real price ranges from projects we build, so you can plan a budget before you talk to anyone."
    />

    <Section>
      <ul className="grid border-l border-t sm:grid-cols-2">
        {guides.map((guide) => {
          const project = projectPrice(guide.project);
          return (
            <li key={guide.slug} className="border-b border-r">
              <Link
                href={paths.guides.details(guide.slug)}
                className="group flex h-full flex-col gap-4 p-8 transition-colors hover:bg-accent"
              >
                <span className="flex items-start justify-between gap-6">
                  <span className="font-heading text-2xl">{guide.title}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                </span>
                <span className="font-heading text-xl">
                  {formatRange(project.min, project.max)}
                </span>
                <span className="text-sm text-muted-foreground">
                  {guide.answer}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  </>
);

export default GuidesPage;
