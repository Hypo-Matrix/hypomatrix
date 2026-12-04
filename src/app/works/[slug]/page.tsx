import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";
import ProjectCover from "@/components/site/project-cover";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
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
    </>
  );
};

export default ProjectPage;
