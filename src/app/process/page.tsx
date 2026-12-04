import Process from "@/components/sections/process";
import BookLink from "@/components/site/book-link";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqGroups } from "@/content/faqs";
import { formatRange, pricing, projectPrice } from "@/content/pricing";
import { site } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import Link from "next/link";

const mvp = projectPrice("mvp");

export const metadata = pageMetadata({
  title: "How We Work: Our Software Development Process",
  description: `How HypoMatrix takes a product from idea to launch in four steps: discovery, strategy, implementation and launch. MVPs take ${mvp.timeline}.`,
  path: paths.process,
});

const processFaqs =
  faqGroups.find((group) => group.title === "Process & timelines")?.faqs ?? [];

const ProcessPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "How we work", path: paths.process }]}
      title={
        <>
          From first call to <em>launch day</em>
        </>
      }
      description={`Every project follows the same four steps. A typical MVP goes from kick-off to launch in ${mvp.timeline}, for ${formatRange(mvp.min, mvp.max)}.`}
    >
      <div className="flex flex-wrap gap-3">
        <BookLink size="lg" arrow>
          Start with a free call
        </BookLink>
        <Button asChild size="lg" variant="outline">
          <Link href={paths.pricing.root}>See our prices</Link>
        </Button>
      </div>
    </PageHero>

    <Process
      title={
        <>
          Four steps, <em>no surprises</em>
        </>
      }
    />

    <Section className="bg-secondary/50">
      <SectionHeading
        eyebrow="Before we start"
        title={
          <>
            Price and scope, <em>agreed first</em>
          </>
        }
        description="For a fixed-price project, the features, deliverables and price are agreed before any development starts. Anything added later is quoted separately, so the agreed price never changes silently."
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {pricing.models.slice(0, 3).map((model) => (
          <li key={model.title} className="rounded-2xl border bg-background p-7">
            <model.icon className="size-5 text-brand" />
            <h3 className="mt-4 font-heading text-2xl">{model.title}</h3>
            <p className="mt-2 font-heading text-lg">{model.price}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              {model.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>

    {processFaqs.length > 0 && (
      <Section id="faq" className="scroll-mt-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Process <em>questions</em>
              </>
            }
            className="mb-0 md:mb-0"
          />
          <Accordion type="single" collapsible defaultValue="faq-0">
            {processFaqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
    )}

    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: `How ${site.name} builds a software product`,
        url: absoluteUrl(paths.process),
        step: site.process.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.description,
        })),
      }}
    />
  </>
);

export default ProcessPage;
