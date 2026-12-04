import { team } from "@/content/team";
import type { Member } from "@/content/types";
import { cn } from "@/lib/utils";
import paths from "@/router/paths";
import Image from "next/image";
import Link from "next/link";

/** One row of photos, repeated so the loop never shows a gap. */
const Row = ({
  members,
  reverse,
  duration,
}: {
  members: Member[];
  reverse?: boolean;
  duration: string;
}) => (
  <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
    <ul
      className={cn(
        "flex w-max gap-5 group-hover:[animation-play-state:paused]",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
      )}
      style={{ animationDuration: duration }}
    >
      {[...members, ...members, ...members, ...members].map((member, index) => {
        // The first copy is the real list; the rest only fill the loop.
        const copy = index >= members.length;
        return (
          <li
            key={`${member.slug}-${index}`}
            className="w-44 shrink-0 sm:w-52"
            aria-hidden={copy || undefined}
          >
            <Link
              href={paths.team.details(member.slug)}
              tabIndex={copy ? -1 : undefined}
              className="group/photo block"
            >
              <span className="relative block aspect-square overflow-hidden rounded-xl border bg-muted">
                <Image
                  src={member.image}
                  alt={
                    copy ? "" : `${member.name}, ${member.role} at HypoMatrix`
                  }
                  fill
                  sizes="208px"
                  className="object-cover transition-transform duration-500 group-hover/photo:scale-[1.04]"
                />
              </span>
              <span className="mt-3 block font-heading text-lg leading-tight">
                {member.name}
              </span>
              <span className="block text-xs text-muted-foreground">
                {member.role}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </div>
);

/** Everyone's photo in two rows drifting in opposite directions; hovering a row pauses it. */
const TeamPhotoStrip = () => {
  const half = Math.ceil(team.length / 2);
  return (
    <div className="flex flex-col gap-8">
      <Row members={team.slice(0, half)} duration="60s" />
      <Row members={team.slice(half)} duration="70s" reverse />
    </div>
  );
};

export default TeamPhotoStrip;
