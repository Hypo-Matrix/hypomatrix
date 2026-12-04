import { TestimonialCard } from "@/components/site/cards";
import { Section, SectionHeading } from "@/components/site/section";
import { testimonials } from "@/content/testimonials";
import type { Testimonial } from "@/content/types";
import { cn } from "@/lib/utils";

/** One row of quotes, repeated so the loop never shows a gap. */
const Row = ({
  items,
  reverse,
  duration,
}: {
  items: Testimonial[];
  reverse?: boolean;
  duration: string;
}) => (
  <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
    <ul
      className={cn(
        "flex w-max items-start gap-5 py-1 group-hover:[animation-play-state:paused]",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
      )}
      style={{ animationDuration: duration }}
    >
      {[...items, ...items, ...items, ...items].map((item, index) => {
        // The first copy is the real list; the rest only fill the loop.
        const copy = index >= items.length;
        return (
          <li
            key={`${item.name}-${index}`}
            className="w-[17.5rem] shrink-0 sm:w-[26rem]"
            aria-hidden={copy || undefined}
          >
            <TestimonialCard item={item} />
          </li>
        );
      })}
    </ul>
  </div>
);

/** Two rows of quotes drifting in opposite directions; hovering a row pauses it. */
const Testimonials = () => {
  const half = Math.ceil(testimonials.length / 2);
  return (
    <Section className="overflow-hidden bg-secondary/50">
      <SectionHeading
        eyebrow="Testimonials"
        title={
          <>
            Success stories from <em>around the globe</em>
          </>
        }
      />
      <div className="flex flex-col gap-5">
        <Row items={testimonials.slice(0, half)} duration="70s" />
        <Row items={testimonials.slice(half)} duration="80s" reverse />
      </div>
    </Section>
  );
};

export default Testimonials;
