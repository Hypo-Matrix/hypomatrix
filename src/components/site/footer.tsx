import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import Link from "next/link";
import BookLink from "./book-link";
import Glow from "./glow";
import Logo from "./logo";
import { Eyebrow } from "./section";
import SocialLinks from "./social-links";

const linkClass =
  "text-muted-foreground transition-colors hover:text-foreground";

const Footer = () => (
  <footer className="ink relative overflow-hidden">
    {/* Closing call to action, on every page. */}
    <div className="relative border-b">
      <Glow />
      <div className="container relative flex flex-col items-center py-24 text-center md:py-32">
        <Eyebrow>Start a project</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-heading text-display">
          Have an idea? <em>Let&apos;s build it.</em>
        </h2>
        <p className="mt-6 max-w-xl text-lead text-muted-foreground">
          Book a free consultation with our experts today, and get a clear plan
          for your website, app or product.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <BookLink size="lg" arrow>
            Book a free consultation
          </BookLink>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Send a message</Link>
          </Button>
        </div>
      </div>
    </div>

    <div className="container relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
      <div className="flex flex-col gap-6">
        <Logo />
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          {site.footerNote}
        </p>
        <SocialLinks socials={site.socials} />
      </div>

      <div>
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Quick links
        </h3>
        <ul className="mt-5 space-y-3 text-sm">
          {site.footerLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Contact
        </h3>
        <ul className="mt-5 space-y-3 text-sm">
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
          </li>
          <li>
            <a href={`tel:${site.phone}`} className={linkClass}>
              {site.phone}
            </a>
          </li>
          <li className="text-muted-foreground">{site.address}</li>
        </ul>
      </div>
    </div>

    {/* The bottom: legal links over a giant, faint wordmark. */}
    <div className="relative overflow-hidden border-t bg-gradient-to-b from-transparent to-white/[0.05]">
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-[0.26em] select-none whitespace-nowrap bg-gradient-to-b from-foreground/[0.13] to-foreground/[0.03] bg-clip-text text-center font-heading text-[23vw] sm:text-[19vw] leading-none tracking-[-0.03em] text-transparent"
      >
        {site.name}
      </p>
      <div className="container relative flex flex-col gap-3 pb-[max(19vw,5rem)] pt-8 sm:pb-[13vw] text-sm text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {site.legalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          <a href={`mailto:${site.email}`} className={linkClass}>
            {site.email}
          </a>{" "}
          · © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
