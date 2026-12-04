import BlogLayout from "@/components/sections/blog-layout";
import { PostCard } from "@/components/site/cards";
import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { posts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "HypoMatrix specializes in website and web application development, offering AI-integrated solutions for scalable digital experiences.",
  path: paths.blog.root,
});

const BlogPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "Blog", path: paths.blog.root }]}
      title={
        <>
          Expert insights <em>and news</em>
        </>
      }
      description="Explore expert insights, industry trends, and the latest digital news to keep your business informed and ahead of the competition."
    />
    <Section>
      <BlogLayout>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </BlogLayout>
    </Section>
  </>
);

export default BlogPage;
