import Link from "next/link";
import { formatByline, type BlogPost } from "@/lib/blogs";
import { shell } from "@/lib/content";
import { CategoryChip } from "@/components/sections/blogs/category-chip";
import { PostImage } from "@/components/sections/blogs/post-image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowUpRightIcon } from "@/components/ui/icons";

/**
 * The headline article. The panel is drawn 971px wide inside the 1240px column
 * — narrower than the grid below it on purpose — and split evenly between the
 * image and the copy.
 */
export function BlogFeatured({ post }: { post: BlogPost }) {
  return (
    <section
      aria-labelledby="featured-heading"
      className="pt-16 lg:pt-[135px]"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Featured insight</Eyebrow>
          <h2
            id="featured-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Featured Article
          </h2>
        </div>

        <article className="relative mx-auto mt-12 grid max-w-[971px] gap-6 rounded-panel border border-[#ebebeb] bg-white p-[26px] shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-shadow duration-200 hover:shadow-[0_10px_30px_-14px_rgb(0_0_0/0.2)] lg:grid-cols-2 lg:gap-[33px]">
          <div className="relative aspect-[443/319] overflow-hidden rounded-card bg-surface-muted">
            <PostImage
              post={post}
              sizes="(max-width: 1023px) calc(100vw - 92px), 443px"
              priority
            />
          </div>

          {/* Centred against the image rather than top-aligned, as drawn. */}
          <div className="flex flex-col justify-center">
            <p className="text-[15px] font-semibold text-accent-blue">
              {post.author} • {formatByline(post.publishedAt)}
            </p>

            <h3 className="mt-3 flex items-start justify-between gap-4 text-[24px] leading-[31px] font-semibold text-black-2">
              <Link
                href={`/blogs/${post.slug}`}
                className="after:absolute after:inset-0 after:content-['']"
              >
                {post.title}
              </Link>
              <ArrowUpRightIcon className="mt-1.5 size-[22px] shrink-0 text-black-2" />
            </h3>

            <p className="mt-3 text-[15px] leading-[21px] text-grey-3">
              {post.excerpt}
            </p>

            <div className="mt-5">
              <CategoryChip category={post.category} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
