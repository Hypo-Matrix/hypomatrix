import BookLink from "@/components/site/book-link";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import Stats from "@/components/sections/stats";
import ProjectCover from "@/components/site/project-cover";
import Prose from "@/components/site/prose";
import { Section, SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { formatRange, pricing } from "@/content/pricing";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

/** "https://www.rivelio.it/" → "rivelio.it" */
const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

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
    image: project.confidential ? undefined : project.image,
  });
};

const ProjectPage = async ({ params }: Props) => {
  const project = find((await params).slug);
  if (!project) notFound();

  const usedServices = services.filter((service) =>
    service.relatedProjects.includes(project.slug)
  );
  const showPublicly = !project.confidential;

  const facts = [
    (project.confidential || project.client) && {
      label: "Client",
      value: project.confidential ? "Confidential client" : project.client,
    },
    { label: "Industry", value: project.industry },
    { label: "Our role", value: project.role },
    project.period && { label: "Timeline", value: project.period },
    project.stack?.length && {
      label: "Technology",
      value: project.stack.join(", "),
    },
    project.previewLink &&
      !project.confidential && {
        label: "Live site",
        value: hostOf(project.previewLink),
        href: project.previewLink,
      },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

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
        {project.previewLink && !project.confidential && (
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
        {project.confidential && (
          <BookLink size="lg" arrow>
            Ask for a private walkthrough
          </BookLink>
        )}
      </PageHero>

      <Section>
        <ProjectCover
          project={project}
          priority
          className={
            project.image && !project.confidential
              ? "aspect-[16/9] rounded-2xl"
              : "aspect-[21/7] rounded-2xl"
          }
          sizes="(min-width: 1240px) 1180px, 100vw"
        />
        {project.stats && <Stats items={project.stats} className="mt-10" />}
        <div className="mt-16 grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
          <dl className="h-fit border-t">
            {facts.map((fact) => (
              <div key={fact.label} className="border-b py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1.5">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-brand/60 underline-offset-4 hover:text-brand"
                    >
                      {fact.value} <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <Prose html={project.content} />
        </div>
        {project.gallery &&
          project.gallery.length > 0 &&
          !project.confidential && (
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
          genre: project.category,
          ...(project.tags?.length ? { keywords: project.tags.join(", ") } : {}),
          ...(showPublicly && project.image ? { image: absoluteUrl(project.image) } : {}),
          ...(showPublicly && project.previewLink ? { sameAs: project.previewLink } : {}),
          creator: { "@id": organizationId(), "@type": "Organization", name: site.name },
        }}
      />
    </>
  );
};

export default ProjectPage;
