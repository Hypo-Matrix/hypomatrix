import { clients } from "@/content/testimonials";
import Image from "next/image";

type Props = { title?: string };

/** The dashed grid of company logos. */
const ClientLogos = ({
  title = "Trusted by founders and teams around the world",
}: Props) => (
  <section className="border-b">
    <div className="container py-14 md:py-20">
      <p className="text-center text-muted-foreground">{title}</p>
      <ul className="mt-8 grid grid-cols-2 border-l border-t border-dashed border-input sm:grid-cols-3 lg:grid-cols-6">
        {clients.map((client) => (
          <li
            key={client.name}
            className="flex h-28 items-center justify-center border-b border-r border-dashed border-input px-6"
          >
            <Image
              src={client.logo}
              alt={client.name}
              width={160}
              height={60}
              className="max-h-10 w-auto max-w-[130px] object-contain opacity-55 brightness-0 invert transition duration-300 hover:opacity-100"
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ClientLogos;
