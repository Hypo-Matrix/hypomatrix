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
import { guides } from "@/content/guides";
import { findHirePage, hireFaqs, hirePages } from "@/content/hire";
import { pricing } from "@/content/pricing";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  hirePages.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const page = findHirePage((await params).slug);
  if (!page) return {};

  return pageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: paths.hire.details(page.slug),
  });
};

/** Engineers whose role or listed expertise matches one of the keywords. */
const matchEngineers = (keywords: string[]) =>
  team.filter(
    (member) =>
      member.department === "engineering" &&
      [member.role, ...member.expertise].some((skill) =>
        keywords.some((keyword) =>
          new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(skill)
        )
      )
  );

const HirePage = async ({ params }: Props) => {
  const page = findHirePage((await params).slug);
  if (!page) notFound();

  const engineers = matchEngineers(page.skillMatch);
  const relatedServices = services.filter((service) =>
    page.serviceSlugs.includes(service.slug)
  );
  const relatedGuides = guides.filter((guide) =>
    page.guideSlugs.includes(guide.slug)
  );
  const faqs = [...hireFaqs(page.tech), ...page.faqs];
  const models = pricing.models.filter((model) => model.title !== "Fixed-scope project");

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Hire developers", path: paths.hire.root },
          { title: page.title, path: paths.hire.details(page.slug) },
        ]}
        title={page.title}
        description={page.answer}
      >
        <div className="flex flex-wrap gap-3">
          <BookLink size="lg" arrow>
            Talk to us about your team
          </BookLink>
          <Button asChild size="lg" variant="outline">
            <Link href={paths.pricing.root}>See all prices</Link>
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="Ways to hire"
          title={
            <>
              Clear, published <em>rates</em>
            </>
          }
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {models.map((model) => (
            <li key={model.title} className="flex flex-col gap-3 rounded-2xl border p-7">
              <model.icon className="size-5 text-brand" />
              <h2 className="mt-2 font-heading text-2xl">{model.title}</h2>
              <p className="font-heading text-xl">{model.price}</p>
              <p className="text-sm text-muted-foreground">{model.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-secondary/50">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="What they build"
              title={
                <>
                  Work our {page.tech} developers <em>do</em>
                </>
              }
              className="mb-8 md:mb-8"
            />
            <ul className="flex flex-col gap-3">
              {page.builds.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Technology" title="Tools we use" className="mb-8 md:mb-8" />
            <ul className="flex flex-wrap gap-2">
              {page.stack.map((tech) => (
                <li key={tech} className="rounded-full border bg-background px-4 py-1.5 text-sm">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {engineers.length > 0 && (
        <Section>
          <SectionHeading
            eyebrow="The team"
            title={
              <>
                Engineers with these <em>skills</em>
              </>
            }
            action={
              <Button asChild variant="outline">
                <Link href={paths.team.root}>Meet the whole team</Link>
              </Button>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engineers.map((member) => (
              <li key={member.slug}>
                <Link
                  href={paths.team.details(member.slug)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border transition-colors hover:bg-accent"
                >
                  <div className="relative aspect-[4/5] bg-muted">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-1 p-5">
                    <span className="font-heading text-xl">{member.name}</span>
                    <span className="text-sm text-muted-foreground">{member.role}</span>
                    <span className="mt-2 text-xs text-muted-foreground">
                      {member.expertise.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="faq" className="scroll-mt-16 bg-secondary/50">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Hiring <em>questions</em>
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

      <Section>
        <SectionHeading eyebrow="Related" title="Keep reading" />
        <ul className="grid border-l border-t sm:grid-cols-2 lg:grid-cols-4">
          {[
            ...relatedServices.map((service) => ({
              href: paths.services.details(service.slug),
              title: service.title,
              note: "Service",
            })),
            ...relatedGuides.map((guide) => ({
              href: paths.guides.details(guide.slug),
              title: guide.title,
              note: "Guide",
            })),
          ].map((item) => (
            <li key={item.href} className="border-b border-r">
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-3 p-7 transition-colors hover:bg-accent"
              >
                <span className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {item.note}
                  <ArrowUpRight className="size-4 transition-colors group-hover:text-foreground" />
                </span>
                <span className="font-heading text-xl">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.title,
          serviceType: `${page.tech} development`,
          description: page.seoDescription,
          url: absoluteUrl(paths.hire.details(page.slug)),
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
};

export default HirePage;
