import type { Post, Testimonial } from "@/content/types";
import { categoryTitle, formatDate } from "@/lib/content";
import paths from "@/router/paths";
import Image from "next/image";
import Link from "next/link";

export const PostCard = ({ post }: { post: Post }) => (
  <article className="group relative flex flex-col gap-5">
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
      <Image
        src={post.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    </div>
    <div className="flex flex-col gap-3">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {categoryTitle(post.category) && (
          <>
            <span className="text-foreground">
              {categoryTitle(post.category)}
            </span>
            <span aria-hidden>·</span>
          </>
        )}
        <time dateTime={post.publishDate}>{formatDate(post.publishDate)}</time>
      </p>
      <h3 className="font-heading text-subtitle">
        <Link
          href={paths.blog.details(post.slug)}
          className="after:absolute after:inset-0"
        >
          {post.title}
        </Link>
      </h3>
      <p className="line-clamp-2 text-muted-foreground">{post.description}</p>
    </div>
  </article>
);

export const TestimonialCard = ({ item }: { item: Testimonial }) => (
  <figure className="flex flex-col gap-6 rounded-xl border bg-card p-7 transition-colors hover:border-foreground/25">
    <blockquote className="font-heading text-lg leading-snug sm:text-xl">
      “{item.quote}”
    </blockquote>
    <figcaption className="flex items-center gap-3">
      <Image
        src={item.image}
        alt=""
        width={44}
        height={44}
        className="size-11 rounded-full object-cover"
      />
      <div className="text-sm">
        <p className="font-medium">{item.name}</p>
        <p className="text-muted-foreground">
          {item.position}, {item.company}
        </p>
      </div>
    </figcaption>
  </figure>
);
