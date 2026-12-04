import BlogLayout from "@/components/sections/blog-layout";
import { PostCard } from "@/components/site/cards";
import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { postCategories } from "@/content/blog";
import { postsInCategory } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) =>
  postCategories.find((category) => category.slug === slug);

export const dynamicParams = false;

export const generateStaticParams = () =>
  postCategories.map((category) => ({ slug: category.slug }));

export const generateMetadata = async ({ params }: Props) => {
  const category = find((await params).slug);
  if (!category) return {};

  return pageMetadata({
    title: `${category.title} articles`,
    description: `Articles about ${category.title} from the HypoMatrix team.`,
    path: paths.blog.category(category.slug),
    // An empty category has nothing for a search engine to index.
    noindex: postsInCategory(category.slug).length === 0,
  });
};

const CategoryPage = async ({ params }: Props) => {
  const category = find((await params).slug);
  if (!category) notFound();

  const posts = postsInCategory(category.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { title: "Blog", path: paths.blog.root },
          { title: category.title, path: paths.blog.category(category.slug) },
        ]}
        title={category.title}
        description={`Articles about ${category.title} from the HypoMatrix team.`}
      />
      <Section>
        <BlogLayout activeCategory={category.slug}>
          {posts.length > 0 ? (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-input px-8 py-16 text-center">
              <h2 className="font-heading text-subtitle">No posts yet</h2>
              <p className="mt-3 text-muted-foreground">
                There are no posts to display right now. Please check back
                later for new content.
              </p>
            </div>
          )}
        </BlogLayout>
      </Section>
    </>
  );
};

export default CategoryPage;
