"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/content/site";
import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import SocialLinks from "./social-links";

const links = [...site.nav, { title: "Contact", href: "/contact" }];

const MobileNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-9 lg:hidden"
          aria-label="Open menu"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="mobile-drawer ink w-full border-l p-6 sm:max-w-sm">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav className="mt-10 flex flex-col" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b py-4 font-heading text-3xl"
            >
              {link.title}
            </Link>
          ))}
        </nav>
        <SocialLinks socials={site.socials} className="mt-auto" />
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
