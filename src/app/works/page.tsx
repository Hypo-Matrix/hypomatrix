import ProjectGrid from "@/components/sections/project-grid";
import BookLink from "@/components/site/book-link";
import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Websites, mobile apps and desktop software HypoMatrix has designed and built for clients around the world.",
  path: paths.works.root,
});

const WorksPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Works", path: paths.works.root }]}
      title={
        <>
          Products we&apos;ve <em>designed and built</em>
        </>
      }
      description="A look at the products we have designed, built and launched."
    />

    <Section>
      {projects.length > 0 ? (
        <ProjectGrid projects={projects} />
      ) : (
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-dashed border-input px-8 py-16 text-center">
          <h2 className="font-heading text-subtitle">
            Case studies are on their way
          </h2>
          <p className="mt-3 text-muted-foreground">
            We are writing up our recent work. Until then, we are happy to walk
            you through relevant projects on a call.
          </p>
          <BookLink className="mt-7" arrow>
            Ask for examples
          </BookLink>
        </div>
      )}
    </Section>
  </>
);

export default WorksPage;
