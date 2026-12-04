import BlogLayout from "@/components/sections/blog-layout";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import Prose from "@/components/site/prose";
import { Section } from "@/components/site/section";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { categoryTitle, formatDate } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiFacebook, SiX } from "react-icons/si";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => posts.find((post) => post.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  posts.map((post) => ({ slug: post.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const post = find((await params).slug);
  if (!post) return {};

  return {
    ...pageMetadata({
      title: post.title,
      description: post.description,
      path: paths.blog.details(post.slug),
      image: post.image,
      type: "article",
    }),
    keywords: post.tags,
    authors: [{ name: post.author.name }],
  };
};

const PostPage = async ({ params }: Props) => {
  const post = find((await params).slug);
  if (!post) notFound();

  const url = absoluteUrl(paths.blog.details(post.slug));
  const shareUrl = encodeURIComponent(url);
  const share = [
    {
      label: "Share on Facebook",
      icon: SiFacebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    },
    {
      label: "Share on X",
      icon: SiX,
      href: `https://twitter.com/intent/tweet?url=${shareUrl}`,
    },
    {
      label: "Share on LinkedIn",
      icon: FaLinkedinIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    },
  ];
  const category = categoryTitle(post.category);

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Blog", path: paths.blog.root },
          { title: "Article", path: paths.blog.details(post.slug) },
        ]}
        title={post.title}
        description={post.description}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {post.author.memberSlug ? (
            <Link
              href={paths.team.details(post.author.memberSlug)}
              className="text-foreground underline decoration-border underline-offset-4 hover:decoration-brand"
            >
              {post.author.name}
            </Link>
          ) : (
            <span className="text-foreground">{post.author.name}</span>
          )}
          <span aria-hidden>·</span>
          <time dateTime={post.publishDate}>{formatDate(post.publishDate)}</time>
          {category && post.category && (
            <>
              <span aria-hidden>·</span>
              <Link
                href={paths.blog.category(post.category)}
                className="hover:text-foreground"
              >
                {category}
              </Link>
            </>
          )}
        </p>
      </PageHero>

      <Section>
        <BlogLayout activeCategory={post.category ?? undefined}>
          <article>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border bg-muted">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(min-width: 1024px) 820px, 100vw"
                className="object-cover"
              />
            </div>
            <Prose html={post.content} className="mt-12" />

            <footer className="mt-12 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <ul className="flex shrink-0 items-center gap-2">
                <li className="mr-1 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Share
                </li>
                {share.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    >
                      <item.icon className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </footer>
          </article>
        </BlogLayout>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: absoluteUrl(post.image),
          datePublished: post.publishDate,
          dateModified: post.publishDate,
          keywords: post.tags.join(", "),
          mainEntityOfPage: url,
          author: post.author.memberSlug
            ? {
                "@type": "Person",
                name: post.author.name,
                url: absoluteUrl(paths.team.details(post.author.memberSlug)),
              }
            : { "@type": "Organization", name: site.name, url: site.url },
          publisher: {
            "@type": "Organization",
            name: site.name,
            logo: {
              "@type": "ImageObject",
              url: absoluteUrl("/web-app-manifest-512x512.png"),
            },
          },
        }}
      />
    </>
  );
};

export default PostPage;
