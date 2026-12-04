import ClientLogos from "@/components/sections/client-logos";
import LatestPosts from "@/components/sections/latest-posts";
import ServicesList from "@/components/sections/services-list";
import Stats from "@/components/sections/stats";
import PageHero from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import Image from "next/image";

export const metadata = pageMetadata({
  title: "Software Development Services: AI, SaaS, Web & Mobile",
  description:
    "AI app development, SaaS development, MVPs, websites, mobile apps and desktop software from HypoMatrix: strategy, design, engineering and launch by one team.",
  path: paths.services.root,
});

const ServicesPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Services", path: paths.services.root }]}
      title={
        <>
          Software development <em>services</em>
        </>
      }
      description="AI-powered applications, SaaS products, MVPs, websites, mobile apps and desktop software, taken from first idea to launch by one team."
    />

    <Section>
      <SectionHeading eyebrow="Our services" title="What we build" />
      <ServicesList />
    </Section>

    <Section className="bg-secondary/50">
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
          <Image
            src="/images/team/sagar-dey-v3.jpg"
            alt="Sagar Dey, Principal of HypoMatrix"
            fill
            sizes="(min-width: 1024px) 460px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Why choose us"
            title={
              <>
                Your trusted partner for <em>success &amp; innovation</em>
              </>
            }
            description="At HypoMatrix, we specialize in delivering strategic growth solutions tailored to elevate your business to new heights. By combining innovative strategies, data-driven insights, and creativity."
            className="mb-10 md:mb-10"
          />
          <Stats items={site.stats.slice(0, 2)} className="bg-background" />
        </div>
      </div>
    </Section>

    <ClientLogos title="Trusted industry leader" />

    <LatestPosts
      eyebrow="Latest blogs"
      title={
        <>
          Expert insights and news, <em>stay ahead with us</em>
        </>
      }
      description="Explore expert insights, industry trends, and the latest digital news to keep your business informed and ahead of the competition."
    />
  </>
);

export default ServicesPage;
