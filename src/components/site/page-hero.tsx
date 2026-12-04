import { breadcrumbJsonLd } from "@/lib/seo";
import Link from "next/link";
import { ReactNode } from "react";
import Glow from "./glow";
import JsonLd from "./json-ld";

export type Crumb = { title: string; path: string };

type Props = {
  title: ReactNode;
  description?: ReactNode;
  /** The trail after Home; the last one is this page. */
  crumbs: Crumb[];
  children?: ReactNode;
};

/** The dark head of every inner page. */
const PageHero = ({ title, description, crumbs, children }: Props) => {
  const trail = [{ title: "Home", path: "/" }, ...crumbs];

  return (
    <section className="ink relative overflow-hidden border-b">
      <Glow className="opacity-60" />
      <div className="container relative pb-16 pt-14 md:pb-24 md:pt-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {trail.map((crumb, index) => {
              const last = index === trail.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-2">
                  {last ? (
                    <span className="text-foreground" aria-current="page">
                      {crumb.title}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={crumb.path}
                        className="transition-colors hover:text-foreground"
                      >
                        {crumb.title}
                      </Link>
                      <span aria-hidden>/</span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 className="mt-6 max-w-4xl font-heading text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.04] tracking-[-0.02em]">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lead text-muted-foreground">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </section>
  );
};

export default PageHero;
