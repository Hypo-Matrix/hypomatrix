"use client";

import BookLink from "@/components/site/book-link";
import { LogoMark } from "@/components/site/logo";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { site } from "@/content/site";
import { Play } from "lucide-react";
import { useEffect, useRef } from "react";

const TITLE = "Meet HypoMatrix";

/** Plays the muted preview only while it is on screen, and never for reduced motion. */
const usePreview = () => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return ref;
};

/**
 * The intro film as a band: our mark and a short pitch in a lit panel on the
 * left, the film playing silently on the right with a "Watch the film" pill,
 * and a walkthrough offer underneath.
 */
const IntroFilm = () => {
  const preview = usePreview();

  return (
    <div className="overflow-hidden rounded-2xl border bg-background shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)]">
      <Dialog>
        <div className="grid lg:grid-cols-[1fr_1.15fr]">
          {/* The film: on top on phones, the right half on wide screens. */}
          <DialogTrigger asChild>
            <button
              type="button"
              aria-label={`Play video: ${TITLE}`}
              className="group relative aspect-video cursor-pointer overflow-hidden bg-black outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/60 lg:order-2 lg:self-center"
            >
              <video
                ref={preview}
                src={site.video.src}
                poster={site.video.poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden
                className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute inset-y-0 left-0 hidden w-[10%] bg-gradient-to-r from-background to-transparent lg:block" />
              <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white py-1.5 pl-3 pr-4 text-sm md:gap-2.5 md:py-2.5 md:pl-3.5 md:pr-5 md:text-[15px] font-medium text-black shadow-[0_12px_40px_-8px_rgb(0_0_0/0.7)] transition duration-300 group-hover:scale-105 md:bottom-6">
                <Play className="size-3.5 fill-current md:size-4" />
                Watch the film
              </span>
            </button>
          </DialogTrigger>

          {/* The pitch, in a soft blue light. */}
          <div className="relative isolate flex items-center px-6 py-10 sm:px-10 lg:py-12 lg:pl-12 lg:pr-4">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_0%_50%,rgb(62_129_254/0.14),rgb(62_129_254/0.04)_55%,transparent_80%)]"
            />
            <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-8">
              <span className="flex size-20 shrink-0 items-center justify-center rounded-[1.4rem] border border-white/[0.08] bg-white/[0.03] shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_20px_50px_-24px_rgb(62_129_254/0.35)] backdrop-blur-md sm:size-24">
                <LogoMark className="size-10 text-brand/85 sm:size-12" />
              </span>
              <div className="max-w-md">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Meet HypoMatrix
                </p>
                <h2 className="mt-3 font-heading text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.05] tracking-[-0.015em]">
                  You have the idea. <em>We build it.</em>
                </h2>
                <p className="mt-4 text-muted-foreground md:text-[17px] md:leading-relaxed">
                  Websites, mobile apps and desktop software, from first sketch
                  to launch. Watch how one team takes your product all the way.
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogContent className="w-full overflow-hidden border-0 bg-black p-0 sm:max-w-4xl">
          <DialogTitle className="sr-only">{TITLE}</DialogTitle>
          <video
            src={site.video.src}
            poster={site.video.poster}
            controls
            autoPlay
            playsInline
            className="aspect-video w-full"
          />
        </DialogContent>
      </Dialog>

      {/* The offer under the film. */}
      <div className="flex flex-col gap-5 border-t px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:pl-12">
        <div>
          <p className="text-lg font-medium">Get a personalised walkthrough</p>
          <p className="mt-1 text-muted-foreground">
            Book a call to talk through your idea and the right setup for it.
          </p>
        </div>
        <BookLink arrow className="h-11 shrink-0 px-6">
          Book a call
        </BookLink>
      </div>
    </div>
  );
};

export default IntroFilm;
