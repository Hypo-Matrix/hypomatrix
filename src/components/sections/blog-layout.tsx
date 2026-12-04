import { postCategories, posts } from "@/content/blog";
import { formatDate, postsInCategory } from "@/lib/content";
import { cn } from "@/lib/utils";
import paths from "@/router/paths";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

const heading =
  "font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground";

type Props = {
  children: ReactNode;
  /** The category being viewed, to mark it in the list. */
  activeCategory?: string;
};

/** Blog pages: the content on the left, categories and latest posts on the right. */
const BlogLayout = ({ children, activeCategory }: Props) => (
  <div className="grid gap-16 lg:grid-cols-[1fr_18rem] lg:gap-20">
    <div className="min-w-0">{children}</div>

    <aside className="flex h-fit flex-col gap-12 lg:sticky lg:top-24">
      <div>
        <h2 className={heading}>Categories</h2>
        <ul className="mt-4 border-t">
          {postCategories.map((category) => (
            <li key={category.slug} className="border-b">
              <Link
                href={paths.blog.category(category.slug)}
                className={cn(
                  "flex items-center justify-between py-3 text-sm transition-colors hover:text-brand",
                  activeCategory === category.slug && "text-brand"
                )}
              >
                {category.title}
                <span className="font-mono text-xs text-muted-foreground">
                  {String(postsInCategory(category.slug).length).padStart(
                    2,
                    "0"
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className={heading}>Latest posts</h2>
        <ul className="mt-4 space-y-5">
          {posts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <Link
                href={paths.blog.details(post.slug)}
                className="group flex items-center gap-4"
              >
                <span className="relative block aspect-square w-16 shrink-0 overflow-hidden rounded-lg border bg-muted">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </span>
                <span>
                  <span className="line-clamp-2 text-sm font-medium leading-snug transition-colors group-hover:text-brand">
                    {post.title}
                  </span>
                  <span className="mt-1 block font-mono text-xs text-muted-foreground">
                    {formatDate(post.publishDate)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  </div>
);

export default BlogLayout;
