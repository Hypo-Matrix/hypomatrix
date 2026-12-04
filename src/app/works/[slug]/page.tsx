import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import BookLink from "@/components/site/book-link";
import JsonLd from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { formatRange, pricing } from "@/content/pricing";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { formatDate } from "@/lib/content";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map((project) => ({ slug: project.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const project = find((await params).slug);
  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: paths.works.details(project.slug),
    image: project.image,
  });
};

const ProjectPage = async ({ params }: Props) => {
  const project = find((await params).slug);
  if (!project) notFound();

  const usedServices = services.filter((service) =>
    service.relatedProjects.includes(project.slug)
  );

  const facts = [
    { label: "Category", value: project.category },
    project.startDate && {
      label: "Started",
      value: formatDate(project.startDate),
    },
    project.endDate && { label: "Finished", value: formatDate(project.endDate) },
    project.tags?.length && { label: "Tags", value: project.tags.join(", ") },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Works", path: paths.works.root },
          { title: project.title, path: paths.works.details(project.slug) },
        ]}
        title={project.title}
        description={project.description}
      >
        {project.previewLink && (
          <Button asChild size="lg">
            <a
              href={project.previewLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit the project <ArrowUpRight />
            </a>
          </Button>
        )}
      </PageHero>

      <Section>
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border bg-muted">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="(min-width: 1240px) 1180px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
          <dl className="h-fit border-t">
            {facts.map((fact) => (
              <div key={fact.label} className="border-b py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1.5">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Prose html={project.content} />
        </div>
        {project.gallery && project.gallery.length > 0 && (
          <ul className="mt-16 grid gap-6 md:grid-cols-2">
            {project.gallery.map((image) => (
              <li
                key={image}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-muted"
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 600px, 100vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        )}
      </Section>

      {usedServices.length > 0 && (
        <Section className="bg-secondary/50">
          <SectionHeading
            eyebrow="Services behind this project"
            title={
              <>
                Want something <em>similar</em>?
              </>
            }
            action={<BookLink arrow>Talk to us</BookLink>}
          />
          <ul className="grid border-l border-t sm:grid-cols-2 lg:grid-cols-3">
            {usedServices.map((service) => {
              const price = pricing.projects.find(
                (item) => item.serviceSlug === service.slug
              );
              return (
                <li key={service.slug} className="border-b border-r bg-background">
                  <div className="flex h-full flex-col gap-3 p-7">
                    <service.icon className="size-5 text-brand" />
                    <Link
                      href={paths.services.details(service.slug)}
                      className="mt-4 font-heading text-2xl underline-offset-4 hover:underline"
                    >
                      {service.title}
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {service.description}
                    </p>
                    {price && (
                      <Link
                        href={paths.guides.details(price.guideSlug)}
                        className="mt-auto inline-flex items-center gap-1 pt-3 text-sm underline-offset-4 hover:underline"
                      >
                        Typical cost {formatRange(price.min, price.max)}
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: absoluteUrl(paths.works.details(project.slug)),
          image: absoluteUrl(project.image),
          genre: project.category,
          keywords: project.tags?.join(", "),
          ...(project.previewLink ? { sameAs: project.previewLink } : {}),
          creator: { "@id": organizationId(), "@type": "Organization", name: site.name },
        }}
      />
    </>
  );
};

export default ProjectPage;
