import { cn } from "@/lib/utils";

/** Rich text from our own content files (never from visitors). */
const Prose = ({ html, className }: { html: string; className?: string }) => (
  <div
    className={cn("prose prose-site prose-lg", className)}
    dangerouslySetInnerHTML={{ __html: html }}
  />
);

export default Prose;
