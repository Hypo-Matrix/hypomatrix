import HomeHero from "@/components/sections/home-hero";
import LatestPosts from "@/components/sections/latest-posts";
import Process from "@/components/sections/process";
import ProjectMarquee from "@/components/sections/project-marquee";
import ServicesList from "@/components/sections/services-list";
import Stats from "@/components/sections/stats";
import TeamPowerTree from "@/components/sections/team-power-tree";
import Testimonials from "@/components/sections/testimonials";
import { WordReveal } from "@/components/site/reveal";
import { Eyebrow, Section, SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import paths from "@/router/paths";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const HomePage = () => {
  const featured = projects.filter((project) => project.featured);
  const shownProjects = featured.length ? featured : projects;

  return (
    <>
      <HomeHero />

      <Section>
        <SectionHeading
          eyebrow="Our services"
          title={
            <>
              Software development, <em>end to end</em>
            </>
          }
          description="Strategy, design, engineering and launch for AI-powered applications, SaaS products, MVPs, websites, mobile apps and desktop software."
        />
        <ServicesList />
      </Section>

      <Section ink innerClassName="py-24 md:py-36">
        <Eyebrow>Company</Eyebrow>
        <WordReveal
          className="mt-8 max-w-5xl font-heading text-[clamp(2rem,4.6vw,4rem)] leading-[1.1] tracking-[-0.015em]"
          text="HypoMatrix is a software development agency. We design, build and launch websites, mobile apps, desktop software and AI-powered products, and stay with them after launch."
        />
        <Stats items={site.stats} className="mt-16" />
      </Section>

      {shownProjects.length > 0 && (
        <Section>
          <SectionHeading
            eyebrow="Case studies"
            title={
              <>
                Platforms we&apos;ve <em>designed and built</em>
              </>
            }
            description="Job platforms, startup communities, SaaS, marketplaces, sports data and AI products, for clients around the world."
            action={
              <Button asChild variant="outline">
                <Link href={paths.works.root}>
                  All case studies <ArrowRight />
                </Link>
              </Button>
            }
          />
          <ProjectMarquee projects={shownProjects} />
        </Section>
      )}

      <Process />

      <Section>
        <SectionHeading
          eyebrow="Our team"
          title={
            <>
              Meet our talented, <em>skillful team</em>
            </>
          }
          action={
            <Button asChild variant="outline">
              <Link href={paths.team.root}>
                Meet everyone <ArrowRight />
              </Link>
            </Button>
          }
        />
        <TeamPowerTree />
      </Section>

      <Testimonials />
      <LatestPosts />
    </>
  );
};

export default HomePage;
