import { clients } from "@/content/testimonials";
import type { Client } from "@/content/types";
import { cn } from "@/lib/utils";
import Image from "next/image";

type Props = { title?: string };

/** One client logo in white; an icon-only logo gets the name beside it. */
export const ClientMark = ({
  client,
  hidden,
  className,
}: {
  client: Client;
  /** Repeated copies in a scrolling row: hide from screen readers. */
  hidden?: boolean;
  className?: string;
}) =>
  client.icon ? (
    <span className={cn("flex items-center gap-2.5", className)} aria-hidden={hidden || undefined}>
      <Image
        src={client.logo}
        alt=""
        width={32}
        height={32}
        className={cn(
          "size-7 object-contain",
          client.icon === "invert" ? "grayscale invert" : "brightness-0 invert"
        )}
      />
      <span className="font-sans text-base font-semibold tracking-tight text-white">{client.name}</span>
    </span>
  ) : (
    <Image
      src={client.logo}
      alt={hidden ? "" : client.name}
      width={160}
      height={60}
      className={cn("max-h-10 w-auto max-w-[130px] object-contain brightness-0 invert", className)}
    />
  );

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
              className="opacity-55 transition duration-300 hover:opacity-100"
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ClientLogos;
