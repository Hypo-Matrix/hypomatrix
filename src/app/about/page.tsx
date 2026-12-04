import ClientLogos from "@/components/sections/client-logos";
import Process from "@/components/sections/process";
import Stats from "@/components/sections/stats";
import TeamPhotoStrip from "@/components/sections/team-photo-strip";
import PageHero from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "HypoMatrix is a software development agency of engineers, designers and marketers. Learn who we are, how we work and the products we have built.",
  path: paths.about,
});

const AboutPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "About", path: paths.about }]}
      title={
        <>
          Strategic growth, <em>powered by HypoMatrix</em>
        </>
      }
      description="A software development agency of engineers, designers and marketers who take products from first idea to launch."
    />

    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <div className="flex flex-col justify-center">
          <SectionHeading
            eyebrow="About us"
            title="A team that treats your goals as its own"
            className="mb-8 md:mb-8"
          />
          <div className="space-y-5 text-lead text-muted-foreground">
            <p>
              At HypoMatrix, we specialize in delivering strategic growth
              solutions tailored to elevate your business to new heights. By
              combining innovative strategies, data-driven insights, and
              creative expertise, we help companies unlock their full
              potential.
            </p>
            <p>
              Our dedicated team works closely with clients to understand their
              unique goals, crafting customized plans that drive measurable
              results.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={paths.services.root}>
                Our services <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={site.storyVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play /> See how we did it
              </a>
            </Button>
          </div>
        </div>
        <Reveal className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
          <Image
            src="/images/team/sagar-dey-v3.jpg"
            alt="Sagar Dey, Principal of HypoMatrix"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>
      <Stats items={site.stats} className="mt-16 md:mt-24" />
    </Section>

    <Process
      title={
        <>
          How an idea becomes <em>a launched product</em>
        </>
      }
      description="Four steps, the same on every project, so you always know what happens next."
    />

    <Section>
      <SectionHeading
        eyebrow="Our experts"
        title={
          <>
            Meet the minds <em>behind the magic</em>
          </>
        }
      />
      <TeamPhotoStrip />
    </Section>

    <ClientLogos title="Trusted industry leader" />
  </>
);

export default AboutPage;
