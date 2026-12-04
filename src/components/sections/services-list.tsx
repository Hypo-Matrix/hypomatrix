import { Reveal } from "@/components/site/reveal";
import { services } from "@/content/services";
import paths from "@/router/paths";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/** One row per service: number, name, what it is, and a way in. */
const ServicesList = () => (
  <ul className="border-t">
    {services.map((service, index) => (
      <li key={service.slug} className="border-b">
        <Reveal>
          <Link
            href={paths.services.details(service.slug)}
            className="group grid items-center gap-6 py-8 md:grid-cols-[4rem_1.1fr_1fr_auto] md:gap-10 md:py-10"
          >
            <span className="font-mono text-sm text-muted-foreground">
              0{index + 1}
            </span>
            <div>
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                <service.icon className="size-4 text-brand" />
                {service.category}
              </p>
              <h3 className="mt-3 font-heading text-title transition-colors group-hover:text-brand">
                {service.title}
              </h3>
            </div>
            <p className="text-lead text-muted-foreground">
              {service.description}
            </p>
            <div className="flex items-center gap-5">
              <div className="relative hidden aspect-[4/3] w-40 overflow-hidden rounded-lg border lg:block">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </Link>
        </Reveal>
      </li>
    ))}
  </ul>
);

export default ServicesList;
