import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { formatRange, formatUsd, pricing } from "@/content/pricing";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { Download } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const rate = formatUsd(pricing.hourlyRate);
const founder = team.find((member) => member.slug === "sagar-dey");
const leadership = team.filter((member) => member.department === "leadership");

const longDescription = `${site.name} is a software development company based in ${site.address}, founded by ${founder?.name ?? "Sagar Dey"}. It designs and builds websites, web apps, mobile apps, SaaS products, desktop software and AI-powered products for startups and growing businesses worldwide. ${site.name} works on fixed-scope projects, with dedicated developers billed monthly, or hourly at ${rate} an hour, and is ${pricing.proof.upwork}.`;

export const metadata = pageMetadata({
  title: "Company Facts & Press Kit",
  description: `Facts about HypoMatrix: founder Sagar Dey, based in Bangladesh, services, published prices from ${rate}/hour, official profiles and logo files.`,
  path: paths.company,
});

const facts: { label: string; value: ReactNode }[] = [
  { label: "Name", value: site.name },
  { label: "What we do", value: "Software development: web, mobile, SaaS, desktop and AI products" },
  {
    label: "Founder",
    value: founder ? (
      <Link href={paths.team.details(founder.slug)} className="underline">
        {founder.name}
      </Link>
    ) : (
      "Sagar Dey"
    ),
  },
  { label: "Based in", value: site.address },
  { label: "Clients", value: "Startups and growing businesses worldwide" },
  { label: "Services", value: services.map((service) => service.title).join(", ") },
  {
    label: "Prices",
    value: (
      <>
        {pricing.projects
          .map((project) => `${project.title}: ${formatRange(project.min, project.max)}`)
          .join("; ")}
        . Hourly: {rate}.{" "}
        <Link href={paths.pricing.root} className="underline">
          Full pricing
        </Link>
      </>
    ),
  },
  { label: "Ways of working", value: pricing.models.map((model) => model.title).join(", ") },
  { label: "Upwork", value: pricing.proof.upwork },
  { label: "Team", value: `${team.length} people` },
  ...site.stats.map((stat) => ({ label: stat.label, value: stat.value })),
  {
    label: "Contact",
    value: (
      <>
        <a href={`mailto:${site.email}`} className="underline">
          {site.email}
        </a>{" "}
        · {site.phone}
      </>
    ),
  },
  {
    label: "Website",
    value: (
      <a href={site.url} className="underline">
        {site.url.replace(/^https?:\/\//, "")}
      </a>
    ),
  },
];

const label =
  "font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground";

const profileName = (href: string) =>
  ({
    linkedin: "LinkedIn",
    x: "X (Twitter)",
    facebook: "Facebook",
    instagram: "Instagram",
    youtube: "YouTube",
    github: "GitHub",
  })[site.socials.find((social) => social.href === href)?.icon ?? "linkedin"];

const CompanyPage = () => (
  <>
    <PageHero
      crumbs={[
        { title: "About", path: paths.about },
        { title: "Company facts", path: paths.company },
      ]}
      title={
        <>
          {site.name} <em>at a glance</em>
        </>
      }
      description={longDescription}
    />

    <Section>
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          eyebrow="Facts"
          title={
            <>
              The <em>essentials</em>
            </>
          }
          className="mb-0 md:mb-0"
        />
        <dl className="divide-y rounded-2xl border">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className={label}>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>

    <Section className="bg-secondary/50">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="Describing us" title="In one line" className="mb-6 md:mb-6" />
          <p className="rounded-2xl border bg-background p-6">{site.description}</p>
        </div>
        <div>
          <SectionHeading eyebrow="Describing us" title="In a paragraph" className="mb-6 md:mb-6" />
          <p className="rounded-2xl border bg-background p-6">{longDescription}</p>
        </div>
      </div>
    </Section>

    <Section>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="People" title="Leadership" className="mb-6 md:mb-6" />
          <ul className="divide-y rounded-2xl border">
            {leadership.map((member) => (
              <li key={member.slug}>
                <Link
                  href={paths.team.details(member.slug)}
                  className="flex flex-col gap-1 px-6 py-4 transition-colors hover:bg-accent"
                >
                  <span className="font-heading text-xl">{member.name}</span>
                  <span className="text-sm text-muted-foreground">{member.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="Official" title="Profiles" className="mb-6 md:mb-6" />
          <ul className="divide-y rounded-2xl border">
            {site.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  rel="me noopener"
                  target="_blank"
                  className="flex justify-between gap-4 px-6 py-4 transition-colors hover:bg-accent"
                >
                  <span>{profileName(social.href)}</span>
                  <span className="truncate text-sm text-muted-foreground">
                    {social.href.replace(/^https?:\/\/(www\.)?/, "")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>

    <Section className="bg-secondary/50">
      <SectionHeading eyebrow="Brand" title="Logo files" />
      <div className="flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <a href="/brand/trademark.svg" download>
            <Download /> Logo (SVG)
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href="/web-app-manifest-512x512.png" download>
            <Download /> Icon (PNG, 512 px)
          </a>
        </Button>
      </div>
    </Section>

    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: `${site.name} company facts`,
        url: absoluteUrl(paths.company),
        description: longDescription,
        mainEntity: { "@id": organizationId() },
      }}
    />
  </>
);

export default CompanyPage;
