import ProjectGrid from "@/components/sections/project-grid";
import BookLink from "@/components/site/book-link";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) =>
  services.find((service) => service.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  services.map((service) => ({ slug: service.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const service = find((await params).slug);
  if (!service) return {};

  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: paths.services.details(service.slug),
    image: service.image,
  });
};

const label =
  "font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground";

const ServicePage = async ({ params }: Props) => {
  const service = find((await params).slug);
  if (!service) notFound();

  const related = service.relatedProjects
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);
  const others = services.filter((s) => s.slug !== service.slug);
  const url = absoluteUrl(paths.services.details(service.slug));

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Services", path: paths.services.root },
          { title: service.title, path: paths.services.details(service.slug) },
        ]}
        title={service.title}
        description={service.intro}
      >
        <div className="flex flex-wrap gap-3">
          <BookLink size="lg" arrow>
            Talk to us about your project
          </BookLink>
          <Button asChild size="lg" variant="outline">
            <a href="#faq">Questions &amp; answers</a>
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border bg-muted">
          <Image
            src={service.image}
            alt={`${service.title} by ${site.name}`}
            fill
            priority
            sizes="(min-width: 1240px) 1180px, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[20rem_1fr] lg:gap-20">
          {/* At a glance: who it's for, how long, how we work, with what. */}
          <aside className="h-fit lg:sticky lg:top-24">
            <h2 className={label}>At a glance</h2>
            <dl className="mt-4 border-t">
              <div className="border-b py-5">
                <dt className={label}>Who it&apos;s for</dt>
                <dd className="mt-3">
                  <ul className="space-y-2.5">
                    {service.audience.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="border-b py-5">
                <dt className={label}>Typical timeline</dt>
                <dd className="mt-2 text-sm">{service.timeline}</dd>
              </div>
              <div className="border-b py-5">
                <dt className={label}>How we work</dt>
                <dd className="mt-2 text-sm">{service.engagement}</dd>
              </div>
              <div className="border-b py-5">
                <dt className={label}>Technology</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            <BookLink className="mt-6 w-full" arrow>
              Get a free estimate
            </BookLink>
          </aside>

          <Prose html={service.content} className="min-w-0" />
        </div>
      </Section>

      <Section className="bg-secondary/50">
        <SectionHeading
          eyebrow="How we do it"
          title={
            <>
              From first call to <em>launch day</em>
            </>
          }
        />
        <ol className="border-t">
          {service.steps.map((step, index) => (
            <li key={step.title} className="border-b">
              <Reveal className="grid items-center gap-6 py-8 md:grid-cols-[4rem_1fr_1.2fr_auto] md:gap-10">
                <span className="font-mono text-sm text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="font-heading text-subtitle">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                {step.image && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border md:w-44">
                    <Image
                      src={step.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 176px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {related.length > 0 && (
        <Section>
          <SectionHeading
            eyebrow="Our work"
            title={
              <>
                Products we&apos;ve <em>built</em>
              </>
            }
          />
          <ProjectGrid projects={related} />
        </Section>
      )}

      <Section id="faq" className="scroll-mt-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                {service.title}: <em>questions &amp; answers</em>
              </>
            }
            className="mb-0 md:mb-0"
          />
          <Accordion type="single" collapsible defaultValue="faq-0">
            {service.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <Section className="bg-secondary/50">
        <SectionHeading eyebrow="Also from HypoMatrix" title="Other services" />
        <ul className="grid border-l border-t sm:grid-cols-2 lg:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug} className="border-b border-r">
              <Link
                href={paths.services.details(other.slug)}
                className="group flex h-full flex-col gap-3 p-7 transition-colors hover:bg-accent"
              >
                <span className="flex items-center justify-between">
                  <other.icon className="size-5 text-brand" />
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </span>
                <span className="mt-6 font-heading text-2xl">{other.title}</span>
                <span className="line-clamp-2 text-sm text-muted-foreground">
                  {other.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          serviceType: service.title,
          description: service.seoDescription,
          url,
          image: absoluteUrl(service.image),
          areaServed: "Worldwide",
          provider: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
    </>
  );
};

export default ServicePage;
