import {
  formatRange,
  pricing,
  scopeRange,
  scopes,
  type ProjectPrice,
} from "@/content/pricing";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const label =
  "font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground";

/** Every project type with its confirmed price range. */
export const PriceTable = () => (
  <div className="overflow-x-auto rounded-2xl border">
    <table className="w-full text-left">
      <caption className="sr-only">
        HypoMatrix project prices in US dollars
      </caption>
      <thead className="border-b bg-secondary/50">
        <tr>
          <th scope="col" className={`px-6 py-4 ${label}`}>
            Project
          </th>
          <th scope="col" className={`px-6 py-4 ${label}`}>
            Typical price
          </th>
          <th scope="col" className={`hidden px-6 py-4 sm:table-cell ${label}`}>
            Cost guide
          </th>
        </tr>
      </thead>
      <tbody>
        {pricing.projects.map((project) => (
          <tr key={project.id} className="border-b last:border-b-0">
            <th scope="row" className="px-4 py-5 align-top font-normal sm:px-6">
              <Link
                href={paths.guides.details(project.guideSlug)}
                className="block font-heading text-xl underline-offset-4 hover:underline"
              >
                {project.title}
              </Link>
              <span className="mt-1 block text-sm text-muted-foreground">
                {project.description}
                {project.timeline && ` Typically ${project.timeline}.`}
              </span>
            </th>
            <td className="px-4 py-5 align-top font-heading text-lg sm:whitespace-nowrap sm:px-6 sm:text-xl">
              {formatRange(project.min, project.max)}
            </td>
            <td className="hidden px-6 py-5 align-top sm:table-cell">
              <Link
                href={paths.guides.details(project.guideSlug)}
                className="inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline"
              >
                Read the guide <ArrowUpRight className="size-3.5" />
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** One project type's range split by scope. */
export const ScopeTable = ({ project }: { project: ProjectPrice }) => (
  <div className="overflow-x-auto rounded-2xl border">
    <table className="w-full text-left">
      <caption className="sr-only">
        {project.title} price by scope, in US dollars
      </caption>
      <thead className="border-b bg-secondary/50">
        <tr>
          <th scope="col" className={`px-6 py-4 ${label}`}>
            Scope
          </th>
          <th scope="col" className={`hidden px-6 py-4 sm:table-cell ${label}`}>
            What it usually means
          </th>
          <th scope="col" className={`px-6 py-4 ${label}`}>
            Estimate
          </th>
        </tr>
      </thead>
      <tbody>
        {scopes.map((scope) => {
          const band = scopeRange(project, scope.id);
          return (
            <tr key={scope.id} className="border-b last:border-b-0">
              <th scope="row" className="px-4 py-5 align-top font-normal sm:px-6">
                <span className="block font-heading text-lg">{scope.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground sm:hidden">
                  {scope.description}
                </span>
              </th>
              <td className="hidden px-6 py-5 align-top text-sm text-muted-foreground sm:table-cell">
                {scope.description}
              </td>
              <td className="px-4 py-5 align-top font-heading text-lg sm:whitespace-nowrap sm:px-6">
                {formatRange(band.min, band.max)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
