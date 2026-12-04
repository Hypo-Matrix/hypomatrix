import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";
import { formatDate } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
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
    </>
  );
};

export default ProjectPage;
