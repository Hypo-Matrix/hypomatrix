import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import { Section } from "@/components/site/section";
import { legalPages } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => legalPages.find((page) => page.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  legalPages.map((page) => ({ slug: page.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const page = find((await params).slug);
  if (!page) return {};

  return pageMetadata({
    title: page.title,
    description: `${page.title} of HypoMatrix.`,
    path: `/${page.slug}`,
  });
};

/** Privacy policy, terms and any other plain text page in content/legal.ts. */
const LegalPage = async ({ params }: Props) => {
  const page = find((await params).slug);
  if (!page) notFound();

  return (
    <>
      <PageHero
        crumbs={[{ title: page.title, path: `/${page.slug}` }]}
        title={page.title}
      />
      <Section>
        <Prose html={page.content} className="mx-auto max-w-3xl" />
      </Section>
    </>
  );
};

export default LegalPage;
