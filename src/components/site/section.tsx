import { cn } from "@/lib/utils";
import { ComponentProps, ReactNode } from "react";

/** The small spaced label above a heading. */
export const Eyebrow = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p
    className={cn(
      "flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground",
      className
    )}
  >
    <span className="size-1.5 rounded-full bg-warm" aria-hidden />
    {children}
  </p>
);

type SectionProps = {
  /** Dark surface. */
  ink?: boolean;
  /** Classes for the inner container. */
  innerClassName?: string;
} & ComponentProps<"section">;

/** A full-width band with a hairline under it. */
export const Section = ({
  ink,
  className,
  innerClassName,
  children,
  ...props
}: SectionProps) => (
  <section className={cn("border-b", ink && "ink", className)} {...props}>
    <div className={cn("container py-20 md:py-28", innerClassName)}>
      {children}
    </div>
  </section>
);

type HeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Something on the right of the heading, e.g. a "view all" link. */
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
}: HeadingProps) => (
  <div
    className={cn(
      "mb-12 flex flex-col gap-6 md:mb-16",
      align === "center"
        ? "items-center text-center"
        : "md:flex-row md:items-end md:justify-between",
      className
    )}
  >
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-5",
        align === "center" && "items-center"
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-heading text-title">{title}</h2>
      {description && (
        <p className="max-w-xl text-lead text-muted-foreground">
          {description}
        </p>
      )}
    </div>
    {action}
  </div>
);
