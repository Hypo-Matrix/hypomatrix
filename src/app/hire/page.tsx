import BookLink from "@/components/site/book-link";
import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { hirePages } from "@/content/hire";
import { formatUsd, pricing } from "@/content/pricing";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const rate = formatUsd(pricing.hourlyRate);
const monthly = formatUsd(pricing.hourlyRate * pricing.hoursPerMonth);

export const metadata = pageMetadata({
  title: "Hire Developers: React Native, Next.js & AI",
  description: `Hire React Native, Next.js, Node.js, AI and full-stack developers from HypoMatrix at ${rate}/hour or ${monthly}/month for a dedicated developer.`,
  path: paths.hire.root,
});

const HireIndexPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Hire developers", path: paths.hire.root }]}
      title={
        <>
          Hire <em>developers</em>
        </>
      }
      description={`Add our engineers to your product at ${rate} an hour, or ${monthly} a month for a full-time developer who works only for you.`}
    >
      <BookLink size="lg" arrow>
        Talk to us about your team
      </BookLink>
    </PageHero>

    <Section>
      <ul className="grid border-l border-t sm:grid-cols-2 lg:grid-cols-3">
        {hirePages.map((page) => (
          <li key={page.slug} className="border-b border-r">
            <Link
              href={paths.hire.details(page.slug)}
              className="group flex h-full flex-col gap-4 p-8 transition-colors hover:bg-accent"
            >
              <span className="flex items-start justify-between gap-6">
                <span className="font-heading text-2xl">{page.title}</span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
              </span>
              <span className="text-sm text-muted-foreground">
                {page.builds.slice(0, 2).join(". ")}.
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  </>
);

export default HireIndexPage;
