import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import Link from "next/link";

/** The mark takes the text colour, so it reads on paper and on ink. */
export const LogoMark = ({ className }: { className?: string }) => (
  <span
    aria-hidden
    className={cn("inline-block size-6 bg-current", className)}
    style={{
      mask: "url(/brand/trademark.svg) center / contain no-repeat",
      WebkitMask: "url(/brand/trademark.svg) center / contain no-repeat",
    }}
  />
);

const Logo = ({ className }: { className?: string }) => (
  <Link
    href="/"
    className={cn("flex items-center gap-2.5", className)}
    aria-label={`${site.name} home`}
  >
    <LogoMark className="size-5 text-brand sm:size-6" />
    <span className="font-heading text-[22px] leading-none sm:text-[26px]">{site.name}</span>
  </Link>
);

export default Logo;
