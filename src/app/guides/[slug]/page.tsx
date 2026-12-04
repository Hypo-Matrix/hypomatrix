import ComparisonTable from "@/components/sections/comparison-table";
import { ScopeTable } from "@/components/sections/price-table";
import BookLink from "@/components/site/book-link";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import { Section, SectionHeading } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { findGuide, guides } from "@/content/guides";
import { formatRange, pricing, projectPrice } from "@/content/pricing";
import { site } from "@/content/site";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  guides.map((guide) => ({ slug: guide.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const guide = findGuide((await params).slug);
  if (!guide) return {};

  return pageMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: paths.guides.details(guide.slug),
    type: "article",
  });
};

const label =
  "font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground";

const updatedLabel = new Date(pricing.updated).toLocaleDateString("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const GuidePage = async ({ params }: Props) => {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();

  const project = guide.project ? projectPrice(guide.project) : undefined;
  const url = absoluteUrl(paths.guides.details(guide.slug));
  // Same kind first, then any other guide, so there are always three.
  const others = guides
    .filter((item) => item.slug !== guide.slug)
    .sort((a, b) => Number(b.kind === guide.kind) - Number(a.kind === guide.kind))
    .slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Guides", path: paths.guides.root },
          { title: guide.title, path: paths.guides.details(guide.slug) },
        ]}
        title={guide.title}
        description={guide.answer}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href={paths.pricing.estimator}>Estimate your project</Link>
          </Button>
          <BookLink size="lg" variant="outline" arrow>
            Get an exact quote
          </BookLink>
        </div>
        <p className={`mt-8 ${label}`}>
          By {site.name} · Updated <time dateTime={pricing.updated}>{updatedLabel}</time>
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_20rem] lg:gap-20">
          <div className="min-w-0">
            <div className="rounded-2xl border p-7">
              <p className={label}>Short answer</p>
              {project && (
                <p className="mt-3 font-heading text-2xl leading-snug">
                  {project.title}: {formatRange(project.min, project.max)}
                  {project.timeline && `, ${project.timeline}`}
                </p>
              )}
              <p className="mt-2 text-muted-foreground">{guide.answer}</p>
            </div>

            {project && (
              <>
                <h2 className="mt-14 font-heading text-title">Price by scope</h2>
                <div className="mt-6">
                  <ScopeTable project={project} />
                </div>
              </>
            )}

            {guide.table && (
              <>
                <h2 className="mt-14 font-heading text-title">
                  {guide.kind === "planning" ? "Effort by project type" : "Side by side"}
                </h2>
                <div className="mt-6">
                  <ComparisonTable table={guide.table} />
                </div>
              </>
            )}

            {guide.sections.map((section) => (
              <section key={section.heading} className="mt-14">
                <h2 className="font-heading text-title">{section.heading}</h2>
                <Prose html={section.html} className="mt-6" />
              </section>
            ))}
          </div>

          <aside className="ink h-fit rounded-2xl p-8 lg:sticky lg:top-24">
            {project ? (
              <>
                <p className={label}>Typical price</p>
                <p className="mt-3 font-heading text-3xl">
                  {formatRange(project.min, project.max)}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Fixed scope, agreed before work starts. $
                  {pricing.hourlyRate}/hour for smaller jobs.
                </p>
              </>
            ) : (
              <>
                <p className={label}>Talk it through</p>
                <p className="mt-3 font-heading text-2xl">
                  Not sure which fits your project?
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Book a free call and we will give you a straight answer.
                </p>
              </>
            )}
            <div className="mt-7 flex flex-col gap-3">
              <BookLink arrow>
                {project ? "Get an exact quote" : "Book a free call"}
              </BookLink>
              <Button asChild variant="outline">
                {project ? (
                  <Link href={paths.services.details(project.serviceSlug)}>
                    About this service
                  </Link>
                ) : (
                  <Link href={paths.pricing.root}>See our prices</Link>
                )}
              </Button>
            </div>
          </aside>
        </div>
      </Section>

      <Section id="faq" className="scroll-mt-16 bg-secondary/50">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Common <em>questions</em>
              </>
            }
            className="mb-0 md:mb-0"
          />
          <Accordion type="single" collapsible defaultValue="faq-0">
            {guide.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow={
            { cost: "More cost guides", comparison: "More comparisons", planning: "More guides" }[
              guide.kind
            ]
          }
          title="Keep reading"
        />
        <ul className="grid border-l border-t sm:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug} className="border-b border-r">
              <Link
                href={paths.guides.details(other.slug)}
                className="flex h-full flex-col gap-3 p-7 transition-colors hover:bg-accent"
              >
                <span className="font-heading text-xl">{other.title}</span>
                <span className="text-sm text-muted-foreground">
                  {other.project
                    ? formatRange(
                        projectPrice(other.project).min,
                        projectPrice(other.project).max
                      )
                    : other.answer}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.seoDescription,
          url,
          mainEntityOfPage: url,
          datePublished: pricing.updated,
          dateModified: pricing.updated,
          author: { "@id": organizationId(), "@type": "Organization", name: site.name },
          publisher: { "@id": organizationId(), "@type": "Organization", name: site.name },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
    </>
  );
};

export default GuidePage;
