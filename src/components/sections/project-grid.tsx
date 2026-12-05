import ProjectCover from "@/components/site/project-cover";
import type { Project } from "@/content/types";
import paths from "@/router/paths";
import { Globe } from "lucide-react";
import Link from "next/link";

/** One case study as a card: cover, client and industry, title, summary. */
export const ProjectCard = ({
  project,
  tabbable = true,
}: {
  project: Project;
  /** False for repeated copies in a scrolling row. */
  tabbable?: boolean;
}) => (
  <article className="group relative flex h-full flex-col gap-5">
    <ProjectCover
      project={project}
      className="aspect-[16/10]"
      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
    />
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
        {project.confidential
          ? project.category
          : [project.client, project.category].filter(Boolean).join(" · ")}
      </p>
      <h3 className="mt-2 font-heading text-subtitle">
        <Link
          href={paths.works.details(project.slug)}
          tabIndex={tabbable ? undefined : -1}
          className="after:absolute after:inset-0"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-muted-foreground">
        {project.description}
      </p>
      {project.stats && (
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          {project.stats.map((stat) => (
            <span key={stat.label} className="flex items-baseline gap-1.5">
              <span className="font-heading text-xl leading-none text-foreground">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </span>
          ))}
        </p>
      )}
      {project.previewLink && !project.confidential && (
        <p className="mt-3 flex items-center gap-1.5 font-mono text-xs text-brand">
          <Globe className="size-3.5" />
          {new URL(project.previewLink).hostname.replace(/^www\./, "")}
        </p>
      )}
    </div>
  </article>
);

const ProjectGrid = ({ projects }: { projects: Project[] }) => (
  <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
    {projects.map((project) => (
      <li key={project.slug}>
        <ProjectCard project={project} />
      </li>
    ))}
  </ul>
);

export default ProjectGrid;
