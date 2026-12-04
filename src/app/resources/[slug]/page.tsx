import CopyButton from "@/components/sections/copy-button";
import BookLink from "@/components/site/book-link";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { guides } from "@/content/guides";
import { findResource, resourceAsText, resources } from "@/content/resources";
import { site } from "@/content/site";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight, Square } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  resources.map((resource) => ({ slug: resource.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const resource = findResource((await params).slug);
  if (!resource) return {};

  return pageMetadata({
    title: resource.seoTitle,
    description: resource.seoDescription,
    path: paths.resources.details(resource.slug),
    type: "article",
  });
};

const ResourcePage = async ({ params }: Props) => {
  const resource = findResource((await params).slug);
  if (!resource) notFound();

  const related = guides.filter((guide) =>
    resource.guideSlugs.includes(guide.slug)
  );
  const isChecklist = resource.kind === "Checklist";
  // Number template questions across sections: 1, 2, 3 ...
  const offsets = resource.sections.map((_, index) =>
    resource.sections
      .slice(0, index)
      .reduce((total, section) => total + section.items.length, 0)
  );

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Resources", path: paths.resources.root },
          { title: resource.title, path: paths.resources.details(resource.slug) },
        ]}
        title={resource.title}
        description={resource.summary}
      >
        <div className="flex flex-wrap gap-3">
          <CopyButton
            text={resourceAsText(resource, site.url)}
            label={isChecklist ? "Copy the checklist" : "Copy the template"}
          />
          <BookLink size="lg" variant="outline" arrow>
            Send it to us
          </BookLink>
        </div>
      </PageHero>

      <Section>
        <div className="mx-auto flex max-w-3xl flex-col gap-14">
          {resource.sections.map((section, sectionIndex) => (
            <section key={section.title}>
              <h2 className="font-heading text-title">{section.title}</h2>
              <ol className="mt-6 border-t">
                {section.items.map((item, itemIndex) => {
                  const number = offsets[sectionIndex] + itemIndex + 1;
                  return (
                    <li key={item} className="flex gap-4 border-b py-4">
                      {isChecklist ? (
                        <Square className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
                      ) : (
                        <span className="w-6 shrink-0 font-mono text-sm text-muted-foreground">
                          {number}.
                        </span>
                      )}
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </Section>

      {related.length > 0 && (
        <Section className="bg-secondary/50">
          <SectionHeading eyebrow="Read next" title="Related guides" />
          <ul className="grid border-l border-t sm:grid-cols-2">
            {related.map((guide) => (
              <li key={guide.slug} className="border-b border-r bg-background">
                <Link
                  href={paths.guides.details(guide.slug)}
                  className="group flex h-full items-start justify-between gap-6 p-7 transition-colors hover:bg-accent"
                >
                  <span className="font-heading text-xl">{guide.title}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: resource.title,
          description: resource.seoDescription,
          url: absoluteUrl(paths.resources.details(resource.slug)),
          author: { "@id": organizationId(), "@type": "Organization", name: site.name },
          publisher: { "@id": organizationId(), "@type": "Organization", name: site.name },
          isAccessibleForFree: true,
        }}
      />
    </>
  );
};

export default ResourcePage;
