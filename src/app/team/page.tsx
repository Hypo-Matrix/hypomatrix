import JoinTeam from "@/components/sections/join-team";
import Stats from "@/components/sections/stats";
import TeamDirectory from "@/components/sections/team-directory";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { site } from "@/content/site";
import { departments, team } from "@/content/team";
import { absoluteUrl, pageMetadata, personJsonLd } from "@/lib/seo";
import paths from "@/router/paths";

const description = `Meet the ${team.length} people behind HypoMatrix: software engineers, designers, marketers and advisors who build websites, mobile apps, desktop software and AI-powered products.`;

export const metadata = pageMetadata({
  title: "Our Team: Engineers, Designers & Advisors",
  description,
  path: paths.team.root,
});

const TeamPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Team", path: paths.team.root }]}
      title={
        <>
          The people behind <em>HypoMatrix</em>
        </>
      }
      description="Engineers, designers, marketers and advisors who take products from first idea to launch, and stay with them after."
    />

    <Section>
      <Stats
        className="mb-20"
        items={[
          {
            value: String(team.length).padStart(2, "0"),
            label: "Team members",
          },
          {
            value: String(departments.length).padStart(2, "0"),
            label: "Disciplines under one roof",
          },
          ...site.stats.slice(2),
        ]}
      />
      <TeamDirectory />
    </Section>

    <JoinTeam />

    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `The ${site.name} team`,
        description,
        url: absoluteUrl(paths.team.root),
        isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
        about: { "@type": "Organization", name: site.name, url: site.url },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: team.length,
          itemListElement: team.map((member, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: personJsonLd(member),
          })),
        },
      }}
    />
  </>
);

export default TeamPage;
