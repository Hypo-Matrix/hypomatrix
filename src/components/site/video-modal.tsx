"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Play } from "lucide-react";
import Image from "next/image";

type Props = {
  embedUrl: string;
  thumbnail: string;
  title: string;
  /** Words on the floating pill, e.g. "See how we work". */
  label?: string;
};

/** A video thumbnail that opens the player in a pop-up. */
const VideoModal = ({ embedUrl, thumbnail, title, label }: Props) => (
  <Dialog>
    <DialogTrigger asChild>
      <button
        type="button"
        aria-label={`Play video: ${title}`}
        className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-[inherit] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
      >
        <Image
          src={thumbnail}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1240px) 1140px, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.025]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
        <span className="absolute left-1/2 top-1/2 flex size-[4.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-2xl backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black md:size-24">
          <Play className="size-6 translate-x-0.5 fill-current md:size-7" />
        </span>
        {label && (
          <span className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full border border-white/15 bg-black/55 py-1.5 pl-1.5 pr-4 text-sm text-white backdrop-blur-md md:bottom-6 md:left-6">
            <span className="flex size-7 items-center justify-center rounded-full bg-white text-black">
              <Play className="size-3 translate-x-px fill-current" />
            </span>
            {label}
          </span>
        )}
      </button>
    </DialogTrigger>
    <DialogContent className="w-full overflow-hidden border-0 bg-black p-0 sm:max-w-4xl">
      <DialogTitle className="sr-only">{title}</DialogTitle>
      <iframe
        className="aspect-video w-full"
        src={`${embedUrl}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </DialogContent>
  </Dialog>
);

export default VideoModal;
