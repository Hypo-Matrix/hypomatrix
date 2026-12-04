import PageHero from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { comparisonGuides, costGuides, planningGuides, type Guide } from "@/content/guides";
import { formatRange, projectPrice } from "@/content/pricing";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Software Development Cost Guides & Comparisons",
  description:
    "What it costs to build an MVP, app, SaaS or AI app, plain comparisons, how long an app takes and how to choose a development company.",
  path: paths.guides.root,
});

const GuideGrid = ({ guides }: { guides: Guide[] }) => (
  <ul className="grid border-l border-t sm:grid-cols-2">
    {guides.map((guide) => {
      const project = guide.project ? projectPrice(guide.project) : undefined;
      return (
        <li key={guide.slug} className="border-b border-r">
          <Link
            href={paths.guides.details(guide.slug)}
            className="group flex h-full flex-col gap-4 bg-background p-8 transition-colors hover:bg-accent"
          >
            <span className="flex items-start justify-between gap-6">
              <span className="font-heading text-2xl">{guide.title}</span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
            </span>
            {project && (
              <span className="font-heading text-xl">
                {formatRange(project.min, project.max)}
              </span>
            )}
            <span className="text-sm text-muted-foreground">{guide.answer}</span>
          </Link>
        </li>
      );
    })}
  </ul>
);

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
      <SectionHeading
        eyebrow="Cost guides"
        title={
          <>
            What it <em>costs</em>
          </>
        }
      />
      <GuideGrid guides={costGuides} />
    </Section>

    <Section className="bg-secondary/50">
      <SectionHeading
        eyebrow="Comparisons"
        title={
          <>
            Choosing the right <em>option</em>
          </>
        }
      />
      <GuideGrid guides={comparisonGuides} />
    </Section>

    <Section>
      <SectionHeading
        eyebrow="Planning"
        title={
          <>
            Planning your <em>build</em>
          </>
        }
      />
      <GuideGrid guides={planningGuides} />
    </Section>
  </>
);

export default GuidesPage;
