import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatByline, getAllPosts, getPost, postImageSrc } from "@/lib/blogs";
import { shell } from "@/lib/content";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ArticleBody } from "@/components/sections/blogs/article-body";
import { BlogNewsletter } from "@/components/sections/blogs/blog-newsletter";
import { PostImage } from "@/components/sections/blogs/post-image";
import { ChevronLeftIcon } from "@/components/ui/icons";

/* Every post is known at build time, so the whole set prerenders and an unknown
   slug is a 404 rather than a request-time miss. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} — Micro Clean NexGen`,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      siteName: "Micro Clean NexGen",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: postImageSrc(post) }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader activeHref="/blogs" />
      <main id="main" className="flex-1">
        <article className="pt-10 lg:pt-[80px]">
          <div className={shell}>
            <Link
              href="/blogs"
              /* grey-3 on this plate is 4.1:1, just under AA for a 15px label, so the
                 label takes the next step down. */
              className="inline-flex h-9 items-center gap-2 rounded-btn bg-[#eeeeee] pr-4 pl-3 text-[15px] text-grey-2 transition-colors hover:bg-grey-5 hover:text-grey-1"
            >
              <ChevronLeftIcon className="size-4" />
              Back
            </Link>

            <p className="mt-8 text-[15px] font-semibold text-accent-blue">
              {post.author} • {formatByline(post.publishedAt)}
            </p>

            <h1 className="mt-8 text-[28px] leading-[1.22] font-bold tracking-[-0.01em] text-black-1 sm:text-[32px] lg:text-[36px] lg:leading-[45px]">
              {post.title}
            </h1>

            {/* The design letterboxes the cover on desktop. Narrow screens get
                the image's own 16:9 instead, where 2.9:1 would be a sliver. */}
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-card bg-surface-muted lg:aspect-[1240/426]">
              <PostImage
                post={post}
                sizes="(max-width: 1023px) calc(100vw - 40px), 1240px"
                priority
              />
            </div>

            <ArticleBody blocks={post.body} />
          </div>
        </article>

        <BlogNewsletter />
      </main>
      <SiteFooter />
    </>
  );
}
