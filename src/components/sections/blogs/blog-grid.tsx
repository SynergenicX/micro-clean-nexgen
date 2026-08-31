import type { BlogPost } from "@/lib/blogs";
import { shell } from "@/lib/content";
import { BlogCard } from "@/components/sections/blogs/blog-card";
import { BlogPagination } from "@/components/sections/blogs/blog-pagination";
import { Eyebrow } from "@/components/ui/eyebrow";

export function BlogGrid({
  posts,
  page,
  pageCount,
}: {
  posts: BlogPost[];
  page: number;
  pageCount: number;
}) {
  return (
    <section aria-labelledby="latest-heading" className="pt-16 lg:pt-[160px]">
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Latest from MCN</Eyebrow>
          <h2
            id="latest-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Explore Our Latest Insights
          </h2>
        </div>

        {posts.length > 0 ? (
          /* Uneven gaps are as drawn: 24px between columns, 40px between rows. */
          <ul className="mt-11 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <li key={post.slug} className="flex">
                {/* The first row is above the fold on a laptop, so those images
                    are worth fetching eagerly. */}
                <BlogCard post={post} priority={page === 1 && i < 3} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-11 text-center text-[15px] text-grey-3">
            There is nothing else to show here yet — the featured article above
            is our most recent piece.
          </p>
        )}

        <BlogPagination current={page} total={pageCount} />
      </div>
    </section>
  );
}
