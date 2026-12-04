import type { Project } from "@/content/types";
import paths from "@/router/paths";
import Image from "next/image";
import Link from "next/link";

const ProjectGrid = ({ projects }: { projects: Project[] }) => (
  <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
    {projects.map((project) => (
      <li key={project.slug}>
        <article className="group relative flex flex-col gap-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {project.category}
            </p>
            <h3 className="mt-2 font-heading text-subtitle">
              <Link
                href={paths.works.details(project.slug)}
                className="after:absolute after:inset-0"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-2 text-muted-foreground">
              {project.description}
            </p>
          </div>
        </article>
      </li>
    ))}
  </ul>
);

export default ProjectGrid;
