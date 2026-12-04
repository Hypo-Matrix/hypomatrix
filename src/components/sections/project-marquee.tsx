import { ProjectCard } from "@/components/sections/project-grid";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

/** One row of case studies, repeated so the loop never shows a gap. */
const Row = ({
  projects,
  reverse,
  duration,
}: {
  projects: Project[];
  reverse?: boolean;
  duration: string;
}) => (
  <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
    <ul
      className={cn(
        "flex w-max items-start gap-6 group-hover:[animation-play-state:paused]",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
      )}
      style={{ animationDuration: duration }}
    >
      {[...projects, ...projects, ...projects].map((project, index) => {
        // The first copy is the real list; the rest only fill the loop.
        const copy = index >= projects.length;
        return (
          <li
            key={`${project.slug}-${index}`}
            className="w-[18rem] shrink-0 sm:w-[22rem]"
            aria-hidden={copy || undefined}
            // Copies stay out of the tab order.
            inert={copy || undefined}
          >
            <ProjectCard project={project} />
          </li>
        );
      })}
    </ul>
  </div>
);

/** The best case studies in two rows drifting in opposite directions; hover pauses a row. */
const ProjectMarquee = ({ projects }: { projects: Project[] }) => {
  const half = Math.ceil(projects.length / 2);
  return (
    <div className="flex flex-col gap-12">
      <Row projects={projects.slice(0, half)} duration="80s" />
      <Row projects={projects.slice(half)} duration="90s" reverse />
    </div>
  );
};

export default ProjectMarquee;
