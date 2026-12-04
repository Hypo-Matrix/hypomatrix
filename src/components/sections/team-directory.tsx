import { Reveal } from "@/components/site/reveal";
import SocialLinks from "@/components/site/social-links";
import { departments, team } from "@/content/team";
import type { Member } from "@/content/types";
import { cn } from "@/lib/utils";
import paths from "@/router/paths";
import Image from "next/image";
import Link from "next/link";

const PersonCard = ({ member, large }: { member: Member; large?: boolean }) => (
  <article className="group relative flex h-full flex-col">
    <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted">
      <Image
        src={member.image}
        alt={`${member.name}, ${member.role} at HypoMatrix`}
        fill
        sizes={
          large
            ? "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            : "(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
        }
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </div>
    <div className="mt-5 flex flex-1 flex-col">
      <h3
        className={cn(
          "font-heading leading-tight",
          large ? "text-3xl" : "text-xl sm:text-2xl",
        )}
      >
        <Link
          href={paths.team.details(member.slug)}
          className="after:absolute after:inset-0 hover:text-brand"
        >
          {member.name}
        </Link>
      </h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{member.role}</p>
      {large && (
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {member.about}
        </p>
      )}
      {/* Above the card's link so the icons stay clickable. */}
      <SocialLinks
        socials={member.socials.filter((s) => s.icon === "linkedin")}
        className="relative z-10 mt-4"
      />
    </div>
  </article>
);

/** Everyone, grouped by department, each group with its own heading. */
const TeamDirectory = () => (
  <>
    <nav
      aria-label="Departments"
      className="mb-16 flex flex-wrap gap-2 border-b pb-8"
    >
      {departments.map((dep) => (
        <a
          key={dep.id}
          href={`#${dep.id}`}
          className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          {dep.title}
          <span className="font-mono text-xs text-brand">
            {String(
              team.filter((m) => m.department === dep.id).length,
            ).padStart(2, "0")}
          </span>
        </a>
      ))}
    </nav>

    <div className="flex flex-col gap-24">
      {departments.map((dep) => {
        const members = team.filter((m) => m.department === dep.id);
        const large = dep.id === "leadership";
        if (!members.length) return null;

        return (
          <section
            key={dep.id}
            id={dep.id}
            aria-labelledby={`${dep.id}-title`}
            className="scroll-mt-24"
          >
            <div className="mb-10 grid gap-4 md:grid-cols-[1fr_1.2fr] md:items-end md:gap-12">
              <h2 id={`${dep.id}-title`} className="font-heading text-title">
                {dep.title}
              </h2>
              <p className="text-muted-foreground md:text-lead">
                {dep.description}
              </p>
            </div>
            <ul
              className={cn(
                "grid gap-y-12 sm:grid-cols-2 sm:gap-x-6",
                "lg:grid-cols-3",
                !large && "grid-cols-2 gap-x-4",
              )}
            >
              {members.map((member, index) => (
                <li key={member.slug}>
                  <Reveal delay={(index % 4) * 0.06} className="h-full">
                    <PersonCard member={member} large={large} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  </>
);

export default TeamDirectory;
