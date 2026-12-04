import type { Social, SocialName } from "@/content/types";
import { cn } from "@/lib/utils";
import { FaLinkedinIn } from "react-icons/fa6";
import type { IconType } from "react-icons/lib";
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
  SiX,
  SiYoutube,
} from "react-icons/si";

const icons: Record<SocialName, IconType> = {
  facebook: SiFacebook,
  x: SiX,
  linkedin: FaLinkedinIn,
  github: SiGithub,
  instagram: SiInstagram,
  youtube: SiYoutube,
};

const labels: Record<SocialName, string> = {
  facebook: "Facebook",
  x: "X",
  linkedin: "LinkedIn",
  github: "GitHub",
  instagram: "Instagram",
  youtube: "YouTube",
};

type Props = { socials: Social[]; className?: string };

const SocialLinks = ({ socials, className }: Props) => (
  <ul className={cn("flex flex-wrap gap-2", className)}>
    {socials.map((social) => {
      const Icon = icons[social.icon];
      return (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels[social.icon]}
            className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
          >
            <Icon className="size-3.5" />
          </a>
        </li>
      );
    })}
  </ul>
);

export default SocialLinks;
