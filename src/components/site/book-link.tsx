import { Button } from "@/components/ui/button";
import { CALENDLY_LINK } from "@/config/env";
import { MEETING_MODAL_KEY } from "@/config/keys";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ComponentProps, ReactNode } from "react";

type Props = {
  children?: ReactNode;
  arrow?: boolean;
} & Pick<ComponentProps<typeof Button>, "variant" | "size" | "className">;

/** Opens the Calendly pop-up; without a Calendly link it goes to the contact page. */
const BookLink = ({ children = "Let's talk", arrow, ...button }: Props) => (
  <Button asChild {...button}>
    <Link
      href={CALENDLY_LINK ? `?${MEETING_MODAL_KEY}=true` : "/contact"}
      scroll={!CALENDLY_LINK}
    >
      {children}
      {arrow && <ArrowRight />}
    </Link>
  </Button>
);

export default BookLink;
