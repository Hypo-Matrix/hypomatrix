import { PostCard } from "@/components/site/cards";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Eyebrow, Section, SectionHeading } from "@/components/site/section";
import SocialLinks from "@/components/site/social-links";
import { Button } from "@/components/ui/button";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { departments, team } from "@/content/team";
import { absoluteUrl, pageMetadata, personJsonLd, snippet } from "@/lib/seo";
import paths from "@/router/paths";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => team.find((member) => member.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  team.map((member) => ({ slug: member.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const member = find((await params).slug);
  if (!member) return {};

  return pageMetadata({
    title: `${member.name}, ${member.role}`,
    description: snippet(member.about),
    path: paths.team.details(member.slug),
    image: member.image,
    type: "profile",
  });
};

const MemberPage = async ({ params }: Props) => {
  const member = find((await params).slug);
  if (!member) notFound();

  const department = departments.find((d) => d.id === member.department);
  const articles = posts.filter(
    (post) => post.author.memberSlug === member.slug,
  );
  // Colleagues from the same group first, then the rest, four in all.
  const colleagues = [
    ...team.filter(
      (m) => m.department === member.department && m.slug !== member.slug,
    ),
    ...team.filter((m) => m.department !== member.department),
  ].slice(0, 4);
  const url = absoluteUrl(paths.team.details(member.slug));

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Team", path: paths.team.root },
          { title: member.name, path: paths.team.details(member.slug) },
        ]}
        title={member.name}
        description={`${member.role} at ${site.name}`}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
            <Image
              src={member.image}
              alt={`${member.name}, ${member.role} at ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-center">
            {department && <Eyebrow>{department.title}</Eyebrow>}
            <h2 className="mt-5 font-heading text-title">
              About {member.name}
            </h2>
            <p className="mt-6 text-lead text-muted-foreground">
              {member.about}
            </p>

            <dl className="mt-10 border-t">
              <div className="grid gap-2 border-b py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Role
                </dt>
                <dd>{member.role}</dd>
              </div>
              <div className="grid gap-3 border-b py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Expertise
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {member.expertise.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border px-3 py-1 text-sm text-muted-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="grid items-center gap-3 border-b py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Connect
                </dt>
                <dd>
                  <SocialLinks socials={member.socials} />
                </dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={paths.contact}>
                  Work with our team <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={paths.team.root}>Meet everyone</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {articles.length > 0 && (
        <Section className="bg-secondary/50">
          <SectionHeading
            eyebrow="Writing"
            title={
              <>
                Articles by <em>{member.name}</em>
              </>
            }
          />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHeading
          eyebrow="The team"
          title={
            <>
              More people <em>at {site.name}</em>
            </>
          }
          action={
            <Button asChild variant="outline">
              <Link href={paths.team.root}>
                See the whole team <ArrowRight />
              </Link>
            </Button>
          }
        />
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {colleagues.map((colleague) => (
            <li key={colleague.slug}>
              <Link
                href={paths.team.details(colleague.slug)}
                className="group flex items-center gap-4"
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-full border bg-muted">
                  <Image
                    src={colleague.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </span>
                <span>
                  <span className="block font-heading text-xl leading-tight transition-colors group-hover:text-brand">
                    {colleague.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {colleague.role}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url,
          name: `${member.name}, ${member.role} at ${site.name}`,
          isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
          mainEntity: personJsonLd(member),
        }}
      />
    </>
  );
};

export default MemberPage;
