import BookLink from "@/components/site/book-link";
import { LogoMark } from "@/components/site/logo";
import VideoModal from "@/components/site/video-modal";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { clients } from "@/content/testimonials";
import paths from "@/router/paths";
import Image from "next/image";
import Link from "next/link";

/** Staggered entrance, pure CSS so the hero needs no JavaScript to appear. */
const enter =
  "animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700 ease-out";

const label =
  "whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:tracking-[0.24em]";

/** The home page's opening: a classic, centred serif headline under a ruled masthead. */
const HomeHero = () => (
  <section className="ink relative isolate overflow-hidden border-b">
    {/* One soft, warm light from above. */}
    <div
      aria-hidden
      className="absolute left-[38%] top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(62_129_254/0.16),transparent)] blur-2xl"
    />
    <div
      aria-hidden
      className="absolute left-[64%] top-0 -z-10 h-[480px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_138_76/0.12),transparent)] blur-2xl"
    />

    <div className="container pt-10 md:pt-14">
      {/* Masthead: two hairlines with the practice areas between them. */}
      <div
        className="flex items-center justify-between gap-4 border-y py-3"
      >
        <span className={label}>
          <span className="sm:hidden">Software agency</span>
          <span className="hidden sm:inline">Software development agency</span>
        </span>
        <LogoMark className="size-4 text-foreground/70" />
        <span className={label}>
          <span className="sm:hidden">AI · Web · Apps</span>
          <span className="hidden sm:inline">AI · Web · Mobile · Desktop</span>
        </span>
      </div>

      <div className="flex flex-col items-center pt-16 text-center md:pt-24">
        <h1
          className={`max-w-5xl font-heading text-[clamp(2.75rem,7.6vw,7rem)] leading-[0.95] tracking-[-0.025em]`}
        >
          We design &amp; build
          <br className="hidden sm:block" /> web, mobile &amp; <em>AI</em> apps.
        </h1>

        <div
          aria-hidden
          className="mt-9 flex items-center gap-3 text-muted-foreground"
        >
          <span className="h-px w-12 bg-border" />
          <span className="size-1 rotate-45 bg-warm" />
          <span className="h-px w-12 bg-border" />
        </div>

        <p
          className={`${enter} mt-9 max-w-xl text-lead text-muted-foreground delay-100 md:text-xl md:leading-relaxed`}
        >
          HypoMatrix is a software development agency for startups and growing
          businesses. One team takes your product from first idea to launch,
          and supports it after.
        </p>

        <div
          className={`${enter} mt-10 flex flex-col items-center gap-3 delay-200 sm:flex-row`}
        >
          <BookLink size="lg" arrow className="h-13 px-7 text-base">
            Book a free consultation
          </BookLink>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-13 px-7 text-base"
          >
            <Link href={paths.services.root}>Our services</Link>
          </Button>
        </div>
      </div>

      {/* The intro film, framed simply. */}
      <div
        className={`${enter} mx-auto mt-16 max-w-[1100px] delay-300 md:mt-24`}
      >
        <div className="overflow-hidden rounded-2xl border shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)]">
          <VideoModal
            embedUrl={site.video.embedUrl}
            thumbnail={site.video.thumbnail}
            title="HypoMatrix in two minutes"
            label="See how we work"
          />
        </div>
      </div>

      {/* Who we work with. */}
      <div className="mt-14 border-t pb-14 pt-10 text-center md:pb-20">
        <p className={label}>Trusted by founders and teams worldwide</p>
        <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-16 hover:[animation-play-state:paused]">
            {[...clients, ...clients].map((client, index) => (
              <li key={`${client.name}-${index}`} className="shrink-0">
                <Image
                  src={client.logo}
                  alt={index < clients.length ? client.name : ""}
                  width={140}
                  height={40}
                  className="h-7 w-auto max-w-[140px] object-contain opacity-55 brightness-0 invert"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default HomeHero;
