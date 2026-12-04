import { PostCard } from "@/components/site/cards";
import { Section, SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { posts } from "@/content/blog";
import paths from "@/router/paths";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type Props = { eyebrow?: string; title?: React.ReactNode; description?: string };

/** The featured posts; the newest three when none is featured. */
const LatestPosts = ({
  eyebrow = "Latest articles",
  title = (
    <>
      Stay updated with our <em>recent articles</em>
    </>
  ),
  description,
}: Props) => {
  const featured = posts.filter((post) => post.featured);
  const shown = (featured.length ? featured : posts).slice(0, 3);

  if (!shown.length) return null;

  return (
    <Section>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          <Button asChild variant="outline">
            <Link href={paths.blog.root}>
              View all articles <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  );
};

export default LatestPosts;
