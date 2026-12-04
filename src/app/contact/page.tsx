import ContactForm from "@/components/sections/contact-form";
import PageHero from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import SocialLinks from "@/components/site/social-links";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell HypoMatrix about your website, app or product idea. Send a message, call, or book a free consultation.",
  path: paths.contact,
});

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone}` },
  { icon: MapPin, label: "Address", value: site.address },
];

const ContactPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Contact", path: paths.contact }]}
      title={
        <>
          Get started and <em>grow your business</em> now.
        </>
      }
      description="Start today to unlock opportunities and drive your business toward success."
    />

    <Section>
      <div className="grid gap-16 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Get in touch"
            title="We reply within one working day"
            className="mb-10 md:mb-10"
          />
          <ul className="border-t">
            {details.map((item) => (
              <li key={item.label} className="flex gap-4 border-b py-5">
                <item.icon className="mt-0.5 size-5 shrink-0 text-brand" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 block break-all text-lead hover:text-brand"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-lead">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Follow
          </p>
          <SocialLinks socials={site.socials} className="mt-3" />
        </div>

        <div className="rounded-2xl border bg-secondary/50 p-6 md:p-10">
          <ContactForm />
        </div>
      </div>
    </Section>

    <section className="border-b">
      <iframe
        src={site.mapEmbed}
        title={`Map: ${site.address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[420px] w-full border-0 opacity-80 grayscale invert-[0.92] contrast-[0.9]"
      />
    </section>
  </>
);

export default ContactPage;
