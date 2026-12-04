import Glow from "@/components/site/glow";
import { Eyebrow } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const NotFound = () => (
  <section className="ink relative overflow-hidden border-b">
    <Glow />
    <div className="container relative flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Eyebrow>Error 404</Eyebrow>
      <h1 className="mt-6 font-heading text-display">
        This page <em>isn&apos;t here.</em>
      </h1>
      <p className="mt-6 max-w-md text-lead text-muted-foreground">
        The link may be old, or the page may have moved.
      </p>
      <Button asChild size="lg" className="mt-9">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  </section>
);

export default NotFound;
