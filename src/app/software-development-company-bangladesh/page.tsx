import Testimonials from "@/components/sections/testimonials";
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
import { formatRange, formatUsd, pricing, projectPrice } from "@/content/pricing";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { team } from "@/content/team";
import type { Faq } from "@/content/types";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

const rate = formatUsd(pricing.hourlyRate);
const monthly = formatUsd(pricing.hourlyRate * pricing.hoursPerMonth);
const mvp = projectPrice("mvp");
const engineers = team.filter((member) => member.department === "engineering");

const answer = `HypoMatrix is a software development company in ${site.address}. We build web apps, mobile apps, SaaS and AI products for clients around the world, at ${rate} an hour or a fixed price agreed up front, and we are ${pricing.proof.upwork}.`;

export const metadata = pageMetadata({
  title: "Software Development Company in Bangladesh",
  description: `HypoMatrix builds web, mobile, SaaS and AI products from Bangladesh for clients worldwide. ${rate}/hour, MVPs from ${formatUsd(mvp.min)}. Top Rated Plus on Upwork.`,
  path: paths.bangladesh,
});

const facts = [
  { label: "Based in", value: site.address },
  { label: "Time zone", value: "Bangladesh Standard Time, UTC+6, no daylight saving" },
  { label: "Hourly rate", value: rate },
  { label: "Dedicated developer", value: `${monthly} a month, full time` },
  { label: "MVP", value: `${formatRange(mvp.min, mvp.max)}, ${mvp.timeline}` },
  { label: "Upwork", value: pricing.proof.upwork },
  { label: "Clients", value: "Worldwide" },
];

const faqs: Faq[] = [
  {
    question: "How much does it cost to hire developers in Bangladesh?",
    answer: `At HypoMatrix, ${rate} an hour, or ${monthly} a month for a full-time developer who works only on your product. Fixed-price projects such as an MVP cost ${formatRange(mvp.min, mvp.max)}.`,
  },
  {
    question: "Why outsource software development to Bangladesh?",
    answer:
      "Rates are lower than in the US or Western Europe, and Bangladesh has a large and growing software industry. Choose a company by its shipped work and independent reviews, as you would anywhere.",
  },
  {
    question: "Where in Bangladesh is HypoMatrix?",
    answer: `In ${site.address}. We work with clients around the world remotely.`,
  },
  {
    question: "How do time zones work with a team in Bangladesh?",
    answer:
      "Bangladesh is UTC+6 all year. Our afternoon is the UK and European morning, and our evening overlaps with the start of the US East Coast day. Ask us about call times that suit you.",
  },
  {
    question: "Can I hire HypoMatrix through Upwork?",
    answer: `Yes, at the same rates. We are ${pricing.proof.upwork}, and Upwork adds contracts, time tracking and payment protection.`,
  },
];

const label =
  "font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground";

const BangladeshPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Software development company in Bangladesh", path: paths.bangladesh }]}
      title={
        <>
          Software development company in <em>Bangladesh</em>
        </>
      }
      description={answer}
    >
      <div className="flex flex-wrap gap-3">
        <BookLink size="lg" arrow>
          Book a free call
        </BookLink>
        <Button asChild size="lg" variant="outline">
          <Link href={paths.pricing.root}>See our prices</Link>
        </Button>
      </div>
    </PageHero>

    <Section>
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading
          eyebrow="At a glance"
          title={
            <>
              HypoMatrix in <em>numbers</em>
            </>
          }
          className="mb-0 md:mb-0"
        />
        <dl className="divide-y rounded-2xl border">
          {[...facts, ...site.stats.map((stat) => ({ label: stat.label, value: stat.value }))].map(
            (fact) => (
              <div key={fact.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className={label}>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            )
          )}
        </dl>
      </div>
    </Section>

    <Section className="bg-secondary/50">
      <SectionHeading
        eyebrow="Services"
        title={
          <>
            What we <em>build</em>
          </>
        }
      />
      <ul className="grid border-l border-t bg-background sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.slug} className="border-b border-r">
            <Link
              href={paths.services.details(service.slug)}
              className="group flex h-full flex-col gap-3 p-7 transition-colors hover:bg-accent"
            >
              <span className="flex items-start justify-between gap-6">
                <span className="font-heading text-xl">{service.title}</span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
              </span>
              <span className="text-sm text-muted-foreground">{service.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>

    <Section>
      <SectionHeading
        eyebrow="Offshore developers"
        title={
          <>
            Hire developers in Bangladesh, <em>your way</em>
          </>
        }
        action={
          <Button asChild variant="outline">
            <Link href={paths.hire.root}>Hire by skill</Link>
          </Button>
        }
      />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {pricing.models.map((model) => (
          <li key={model.title} className="flex flex-col gap-3 rounded-2xl border p-7">
            <model.icon className="size-5 text-brand" />
            <h3 className="mt-2 font-heading text-xl">{model.title}</h3>
            <p className="font-heading text-lg">{model.price}</p>
            <p className="text-sm text-muted-foreground">{model.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-3xl text-muted-foreground">
        Our team has {engineers.length} software engineers, plus leadership, design and growth.{" "}
        <Link href={paths.team.root} className="font-medium text-foreground underline">
          Meet the team
        </Link>
        .
      </p>
    </Section>

    <Section className="bg-secondary/50">
      <SectionHeading
        eyebrow="Work"
        title={
          <>
            Products we have <em>shipped</em>
          </>
        }
        action={
          <Button asChild variant="outline">
            <Link href={paths.works.root}>All work</Link>
          </Button>
        }
      />
      <ul className="flex flex-col gap-3">
        {projects.map((project) => (
          <li key={project.slug} className="flex gap-3">
            <Check className="mt-1 size-4 shrink-0 text-brand" />
            <span>
              <Link href={paths.works.details(project.slug)} className="font-medium underline">
                {project.title}
              </Link>
              : {project.description}
            </span>
          </li>
        ))}
      </ul>
    </Section>

    <Testimonials />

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
        "@type": "Service",
        name: "Software development in Bangladesh",
        serviceType: "Software development",
        description: answer,
        url: absoluteUrl(paths.bangladesh),
        areaServed: "Worldwide",
        provider: { "@id": organizationId(), "@type": "Organization", name: site.name },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: pricing.hourlyRate,
            priceCurrency: pricing.currency,
            unitText: "HOUR",
          },
        },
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

export default BangladeshPage;
