"use client";

import BookLink from "@/components/site/book-link";
import { Button } from "@/components/ui/button";
import {
  formatRange,
  pricing,
  scopeRange,
  scopes,
  type ProjectType,
  type Scope,
} from "@/content/pricing";
import { cn } from "@/lib/utils";
import paths from "@/router/paths";
import Link from "next/link";
import { useState } from "react";

const label =
  "font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground";

const Choice = ({
  active,
  onClick,
  title,
  description,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  description: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={cn(
      "flex h-full flex-col gap-1.5 rounded-xl border p-5 text-left transition-colors hover:bg-accent",
      active && "border-brand bg-accent"
    )}
  >
    <span className="font-heading text-lg">{title}</span>
    <span className="text-sm text-muted-foreground">{description}</span>
  </button>
);

/** Pick a project type and a scope; see the price range we would quote. */
const CostEstimator = () => {
  const [type, setType] = useState<ProjectType>("mvp");
  const [scope, setScope] = useState<Scope>("standard");

  const project = pricing.projects.find((item) => item.id === type)!;
  const band = scopeRange(project, scope);
  const hours = `${Math.round(band.min / pricing.hourlyRate)}–${Math.round(band.max / pricing.hourlyRate)}`;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <div className="flex flex-col gap-10">
        <fieldset>
          <legend className={label}>1. What are you building?</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {pricing.projects.map((item) => (
              <Choice
                key={item.id}
                active={item.id === type}
                onClick={() => setType(item.id)}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={label}>2. How big is it?</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {scopes.map((item) => (
              <Choice
                key={item.id}
                active={item.id === scope}
                onClick={() => setScope(item.id)}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </fieldset>
      </div>

      <div
        className="ink h-fit rounded-2xl p-8 lg:sticky lg:top-24"
        aria-live="polite"
      >
        <p className={label}>Your estimate</p>
        <p className="mt-4 font-heading text-[clamp(2.25rem,4vw,3.25rem)] leading-none">
          {formatRange(band.min, band.max)}
        </p>
        <p className="mt-4 text-muted-foreground">
          {project.title}, {scopes.find((item) => item.id === scope)!.title.toLowerCase()} scope.
          About {hours} hours at ${pricing.hourlyRate} an hour.
          {project.timeline && ` Typical timeline: ${project.timeline}.`} Our full range
          for this kind of project is {formatRange(project.min, project.max)}.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          This is a starting estimate, not a quote. We confirm a fixed price
          after a free call about your idea.
        </p>
        <div className="mt-7 flex flex-col gap-3">
          <BookLink arrow>Get an exact quote</BookLink>
          <Button asChild variant="outline">
            <Link href={paths.guides.details(project.guideSlug)}>
              Read the {project.title.split(" (")[0]} cost guide
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CostEstimator;
