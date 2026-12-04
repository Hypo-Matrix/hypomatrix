"use client";

import SocialLinks from "@/components/site/social-links";
import { team } from "@/content/team";
import { cn } from "@/lib/utils";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * The team as a roster: names in a ruled list, and one large portrait that
 * changes to whoever you point at. On phones, a plain two-column grid.
 * Every photo is square, shown whole, never cropped.
 */
const TeamRoster = () => {
  const [active, setActive] = useState(0);
  // Load every portrait once the roster is near the screen, so pointing at a
  // name never shows an empty frame while that photo downloads.
  const [warm, setWarm] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = team[active];

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWarm(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Phones and tablets: a grid of square photos. */}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:hidden">
        {team.map((member) => (
          <li key={member.slug}>
            <Link href={paths.team.details(member.slug)} className="group block">
              <span className="relative block aspect-square overflow-hidden rounded-xl border bg-muted">
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role} at HypoMatrix`}
                  fill
                  sizes="(min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </span>
              <span className="mt-3 block font-heading text-xl leading-tight">
                {member.name}
              </span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                {member.role}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop: the roster. */}
      <div
        ref={ref}
        className="hidden gap-16 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
      >
        <div className="sticky top-24 h-fit">
          <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
            {team.map((member, index) =>
              warm || index === active ? (
                <Image
                  key={member.slug}
                  src={member.image}
                  alt={index === active ? `${member.name}, ${member.role}` : ""}
                  fill
                  sizes="480px"
                  loading={warm ? "eager" : undefined}
                  className={cn(
                    "object-cover transition-opacity duration-300 ease-out",
                    index === active ? "opacity-100" : "opacity-0"
                  )}
                />
              ) : null
            )}
          </div>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(team.length).padStart(2, "0")}
              </p>
              <p className="mt-2 font-heading text-3xl leading-none">
                {current.name}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {current.role}
              </p>
            </div>
            <SocialLinks
              socials={current.socials.slice(0, 3)}
              className="shrink-0"
            />
          </div>
        </div>

        <ol className="border-t">
          {team.map((member, index) => (
            <li key={member.slug} className="border-b">
              <Link
                href={paths.team.details(member.slug)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                aria-current={index === active ? "true" : undefined}
                className="group grid grid-cols-[3rem_1fr_auto_2.25rem] items-center gap-4 py-4"
              >
                <span
                  className={cn(
                    "font-mono text-sm transition-colors",
                    index === active ? "text-brand" : "text-muted-foreground"
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-heading text-[1.75rem] leading-tight transition-colors",
                    index === active
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {member.name}
                </span>
                <span className="text-right text-sm text-muted-foreground">
                  {member.role}
                </span>
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full border transition-colors",
                    index === active &&
                      "border-brand bg-brand text-brand-foreground"
                  )}
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
};

export default TeamRoster;
