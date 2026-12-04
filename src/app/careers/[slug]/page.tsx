import ApplyForm from "@/components/sections/apply-form";
import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { careers } from "@/content/careers";
import { formatDate } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowDown } from "lucide-react";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => careers.find((career) => career.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  careers.map((career) => ({ slug: career.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const career = find((await params).slug);
  if (!career) return {};

  return pageMetadata({
    title: career.title,
    description: career.seoDescription,
    path: paths.careers.details(career.slug),
  });
};

const CareerPage = async ({ params }: Props) => {
  const career = find((await params).slug);
  if (!career) notFound();

  const facts = [
    { label: "Team", value: career.sector },
    { label: "Contract", value: career.contractType },
    { label: "Location", value: career.workType },
    { label: "Apply before", value: formatDate(career.applyBefore) },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Careers", path: paths.careers.root },
          { title: career.title, path: paths.careers.details(career.slug) },
        ]}
        title={career.title}
        description={career.description}
      >
        <Button asChild size="lg">
          <a href="#apply-form">
            Apply now <ArrowDown />
          </a>
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
          <dl className="h-fit border-t lg:sticky lg:top-24">
            {facts.map((fact) => (
              <div key={fact.label} className="border-b py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1.5">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex min-w-0 flex-col gap-14">
            <Prose html={career.content} />
            <ApplyForm applyUrl={career.applyUrl} title={career.title} />
          </div>
        </div>
      </Section>
    </>
  );
};

export default CareerPage;
