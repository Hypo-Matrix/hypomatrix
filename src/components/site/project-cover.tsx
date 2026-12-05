import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";
import Image from "next/image";

type Props = {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A project's picture: its screenshot; for confidential work a blurred cover
 * under a lock; without either, a designed cover with the project's icon.
 */
const ProjectCover = ({ project, sizes, priority, className }: Props) => (
  <div
    className={cn(
      "relative overflow-hidden rounded-xl border bg-muted",
      className,
    )}
  >
    {project.image && project.confidential ? (
      <>
        {/* Already blurred on disk, so the real screenshot is never served. */}
        <Image
          src={project.image}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className="scale-110 object-cover transition-transform duration-700 group-hover:scale-[1.15]"
        />
        <span className="absolute inset-0 bg-black/35" />
        <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/15 bg-black/40 text-white/90 backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
          <Lock className="size-6" strokeWidth={1.75} />
        </span>
      </>
    ) : project.image ? (
      <Image
        src={project.image}
        alt={`${project.title}${project.client ? `, built for ${project.client}` : ""}`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
    ) : (
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_10%,rgb(62_129_254/0.28),transparent_55%),radial-gradient(90%_80%_at_95%_100%,rgb(255_138_76/0.22),transparent_60%)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
          {project.icon && (
            <span className="flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-brand transition-transform duration-700 group-hover:scale-105">
              <project.icon className="size-8" strokeWidth={1.5} />
            </span>
          )}
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            {project.industry}
          </span>
        </div>
      </div>
    )}
    {project.confidential && (
      <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur">
        <Lock className="size-3" /> Confidential client · NDA
      </span>
    )}
  </div>
);

export default ProjectCover;
