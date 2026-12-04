import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { glossary } from "@/content/glossary";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Software Development Glossary for Founders",
  description:
    "Plain-English definitions of MVP, SaaS, AI agent, RAG, tech stack, fixed price, time and materials and other software development terms.",
  path: paths.glossary,
});

const terms = [...glossary].sort((a, b) => a.term.localeCompare(b.term));

const GlossaryPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Glossary", path: paths.glossary }]}
      title={
        <>
          Software terms, <em>in plain English</em>
        </>
      }
      description="The words you will hear when you build a product, each explained in a sentence or two."
    >
      <nav aria-label="Terms" className="flex flex-wrap gap-2">
        {terms.map((term) => (
          <a
            key={term.id}
            href={`#${term.id}`}
            className="rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent"
          >
            {term.term.replace(/ \(.*\)$/, "")}
          </a>
        ))}
      </nav>
    </PageHero>

    <Section>
      <dl className="grid border-t">
        {terms.map((term) => (
          <div
            key={term.id}
            id={term.id}
            className="grid scroll-mt-24 gap-3 border-b py-8 md:grid-cols-[18rem_1fr] md:gap-12"
          >
            <dt className="font-heading text-2xl">{term.term}</dt>
            <dd className="flex flex-col gap-3">
              <p className="text-lg text-muted-foreground">{term.definition}</p>
              {term.link && (
                <Link
                  href={term.link.href}
                  className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
                >
                  {term.link.title}
                  <ArrowRight className="size-4" />
                </Link>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>

    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "DefinedTermSet",
        name: "Software development glossary",
        url: absoluteUrl(paths.glossary),
        hasDefinedTerm: terms.map((term) => ({
          "@type": "DefinedTerm",
          "@id": `${absoluteUrl(paths.glossary)}#${term.id}`,
          name: term.term,
          description: term.definition,
          url: `${absoluteUrl(paths.glossary)}#${term.id}`,
        })),
      }}
    />
  </>
);

export default GlossaryPage;
