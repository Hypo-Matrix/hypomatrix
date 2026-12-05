import { clients } from "@/content/testimonials";
import type { Client } from "@/content/types";
import { cn } from "@/lib/utils";
import Image from "next/image";

type Props = { title?: string };

/**
 * Every logo reads the same size: the height of a typical wordmark (width ÷
 * height of 6, a third of its box inked), nudged gently for a squarer shape and
 * for a heavier or lighter weight.
 */
const HEIGHT = { sm: 21, lg: 27 };
const ICON = { sm: "size-6", lg: "size-7" };
const NAME = { sm: "text-[15px]", lg: "text-[17px]" };

/** One client logo in white; an icon-only logo gets the name beside it. */
export const ClientMark = ({
  client,
  hidden,
  size = "sm",
  className,
}: {
  client: Client;
  /** Repeated copies in a scrolling row: hide from screen readers. */
  hidden?: boolean;
  size?: "sm" | "lg";
  className?: string;
}) => {
  if (client.icon)
    return (
      <span
        className={cn("flex items-center gap-2.5", className)}
        aria-hidden={hidden || undefined}
      >
        <Image
          src={client.logo}
          alt=""
          width={32}
          height={32}
          className={cn(
            ICON[size],
            "object-contain",
            client.icon === "invert" ? "grayscale invert" : "brightness-0 invert"
          )}
        />
        <span
          className={cn(
            NAME[size],
            "font-sans font-semibold leading-none tracking-tight text-white"
          )}
        >
          {client.name}
        </span>
      </span>
    );

  const ratio = client.ratio ?? 6;
  const height = Math.round(
    HEIGHT[size] *
      (6 / ratio) ** 0.3 *
      Math.min(1.15, (0.35 / (client.density ?? 0.35)) ** 0.5)
  );
  const width = Math.round(height * ratio);
  return (
    <Image
      src={client.logo}
      alt={hidden ? "" : client.name}
      width={width}
      height={height}
      style={{ width, maxWidth: "100%", height: "auto" }}
      className={cn("object-contain brightness-0 invert", className)}
    />
  );
};

/** The dashed grid of company logos. */
const ClientLogos = ({
  title = "Trusted by founders and teams around the world",
}: Props) => (
  <section className="border-b">
    <div className="container py-14 md:py-20">
      <p className="text-center text-muted-foreground">{title}</p>
      <ul className="mt-8 grid grid-cols-2 border-l border-t border-dashed border-input sm:grid-cols-3">
        {clients.map((client) => (
          <li
            key={client.name}
            className="flex h-28 items-center justify-center border-b border-r border-dashed border-input px-6"
          >
            <ClientMark
              client={client}
              size="lg"
              className="opacity-55 transition duration-300 hover:opacity-100"
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ClientLogos;
