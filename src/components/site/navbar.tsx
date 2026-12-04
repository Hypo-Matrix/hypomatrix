import { site } from "@/content/site";
import Link from "next/link";
import BookLink from "./book-link";
import Logo from "./logo";
import MobileNav from "./mobile-nav";

const Navbar = () => (
  <header className="ink sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
    <div className="container flex h-16 items-center justify-between gap-6">
      <Logo />

      <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
        {site.nav.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {link.title}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href="/contact"
          className="hidden rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
        >
          Contact
        </Link>
        <BookLink size="sm" className="h-9 px-4" />
        <MobileNav />
      </div>
    </div>
  </header>
);

export default Navbar;
