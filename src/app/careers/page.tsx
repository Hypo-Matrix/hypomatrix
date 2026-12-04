import PageHero from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { careers } from "@/content/careers";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Careers",
  description:
    "A tech career is a journey of constant learning, innovation, and problem-solving. It empowers you to shape the future, build impactful solutions, and stay at the forefront of digital transformation.",
  path: paths.careers.root,
});

const CareersPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Careers", path: paths.careers.root }]}
      title={
        <>
          Do the best work <em>of your career</em>
        </>
      }
      description="A tech career is a journey of constant learning, innovation, and problem-solving. It empowers you to shape the future, build impactful solutions, and stay at the forefront of digital transformation."
    />

    <Section>
      <SectionHeading
        eyebrow="Open roles"
        title={`${String(careers.length).padStart(2, "0")} positions open`}
      />
      {careers.length > 0 ? (
        <ul className="border-t">
          {careers.map((career) => (
            <li key={career.slug} className="border-b">
              <Reveal>
                <Link
                  href={paths.careers.details(career.slug)}
                  className="group grid items-center gap-4 py-7 md:grid-cols-[1.2fr_1fr_auto] md:gap-10"
                >
                  <h3 className="font-heading text-subtitle transition-colors group-hover:text-brand">
                    {career.title}
                  </h3>
                  <p className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {[career.sector, career.contractType, career.workType].map(
                      (label) => (
                        <span
                          key={label}
                          className="rounded-full border px-3 py-1"
                        >
                          {label}
                        </span>
                      )
                    )}
                  </p>
                  <span className="flex size-12 items-center justify-center rounded-full border transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
                    <ArrowUpRight className="size-5" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">
          There are no open roles right now. Please check back later.
        </p>
      )}
    </Section>
  </>
);

export default CareersPage;
