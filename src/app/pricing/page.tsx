import { PriceTable } from "@/components/sections/price-table";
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
import {
  formatRange,
  formatUsd,
  pricing,
  projectPrice,
  type ProjectType,
} from "@/content/pricing";
import { site } from "@/content/site";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import Link from "next/link";

const rate = formatUsd(pricing.hourlyRate);
const monthly = formatUsd(pricing.hourlyRate * pricing.hoursPerMonth);
const lowest = Math.min(...pricing.projects.map((project) => project.min));

export const metadata = pageMetadata({
  title: "Pricing: Software Development Costs & Rates",
  description: `HypoMatrix prices: MVPs from ${formatUsd(lowest)}, mobile apps, SaaS and AI apps with published ranges, ${rate}/hour, or ${monthly} per dedicated developer per month.`,
  path: paths.pricing.root,
});

const priceOf = (id: ProjectType) => {
  const project = projectPrice(id);
  return formatRange(project.min, project.max);
};

const faqs = [
  {
    question: "How much does HypoMatrix charge?",
    answer: `Our rate is ${rate} an hour. Fixed-scope projects start at ${formatUsd(lowest)}: an MVP costs ${priceOf("mvp")}, a mobile app ${priceOf("mobile")}, a SaaS product ${priceOf("saas")} and an AI app or agent ${priceOf("ai")}.`,
  },
  {
    question: "Why are your prices lower than many agencies?",
    answer: `HypoMatrix is based in ${pricing.proof.location}, where costs are lower than in the US or Western Europe. The work is not: we are ${pricing.proof.upwork}, and the same senior people who scope your project build it.`,
  },
  {
    question: "Fixed price or hourly: which should I choose?",
    answer:
      "Choose a fixed-scope project when you know what the first version needs; the price will not change unless you add to the scope. Choose hourly or a dedicated team when the work is ongoing or changes week to week.",
  },
  {
    question: "Can I hire HypoMatrix through Upwork?",
    answer:
      "Yes. We work through Upwork at the same rates if you prefer its contracts, payment protection and time tracking.",
  },
  {
    question: "How do I get an exact quote?",
    answer:
      "Book a free call or send us a message with your idea. We scope it with you and send a fixed price before any work starts.",
  },
];

const PricingPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Pricing", path: paths.pricing.root }]}
      title={
        <>
          Clear prices, <em>published</em>
        </>
      }
      description={`Fixed-scope projects from ${formatUsd(lowest)}, ${rate} an hour, or ${monthly} per dedicated developer per month. No hidden fees.`}
    >
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href={paths.pricing.estimator}>Estimate your project</Link>
        </Button>
        <BookLink size="lg" variant="outline" arrow>
          Get an exact quote
        </BookLink>
      </div>
    </PageHero>

    <Section>
      <SectionHeading
        eyebrow="Project prices"
        title={
          <>
            What a project <em>costs</em>
          </>
        }
        description={`Typical prices for fixed-scope projects, in US dollars. Last updated ${new Date(pricing.updated).toLocaleDateString("en-US", { month: "long", year: "numeric" })}.`}
      />
      <PriceTable />
      <p className="mt-6 text-sm text-muted-foreground">
        Need developers for your own team? See{" "}
        <Link
          href={paths.hire.root}
          className="underline underline-offset-4 hover:text-foreground"
        >
          hire developers
        </Link>
        . Want a range for your own idea?{" "}
        <Link
          href={paths.pricing.estimator}
          className="underline underline-offset-4 hover:text-foreground"
        >
          Try the cost estimator
        </Link>
        .
      </p>
    </Section>

    <Section className="bg-secondary/50">
      <SectionHeading
        eyebrow="Ways of working"
        title={
          <>
            Pick how you <em>pay</em>
          </>
        }
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pricing.models.map((model) => (
          <li
            key={model.title}
            className="flex flex-col gap-4 rounded-2xl border bg-background p-7"
          >
            <model.icon className="size-5 text-brand" />
            <h3 className="font-heading text-2xl">{model.title}</h3>
            <p className="font-heading text-xl">{model.price}</p>
            <p className="text-sm text-muted-foreground">{model.description}</p>
            <p className="mt-auto border-t pt-4 text-sm">
              <span className="text-muted-foreground">Best for: </span>
              {model.bestFor}
            </p>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="faq" className="scroll-mt-16">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Pricing <em>questions</em>
            </>
          }
          className="mb-0 md:mb-0"
        />
        <Accordion type="single" collapsible defaultValue="faq-0">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>

    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: `${site.name} software development pricing`,
        url: absoluteUrl(paths.pricing.root),
        itemListElement: pricing.projects.map((project) => ({
          "@type": "Offer",
          name: project.title,
          description: project.description,
          url: absoluteUrl(paths.services.details(project.serviceSlug)),
          seller: { "@id": organizationId() },
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: pricing.currency,
            minPrice: project.min,
            maxPrice: project.max,
          },
        })),
      }}
    />
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }}
    />
  </>
);

export default PricingPage;
