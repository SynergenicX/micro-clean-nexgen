import Link from "next/link";
import { formatCardDate, type BlogPost } from "@/lib/blogs";
import { CategoryChip } from "@/components/sections/blogs/category-chip";
import { AuthorBar, PostImage } from "@/components/sections/blogs/post-image";
import { ArrowUpRightIcon } from "@/components/ui/icons";

/* Three columns inside the 1240px content column, so a card is ~397px wide and
   its image ~349px. Doubled for retina, that lands on the 750 candidate. */
const CARD_SIZES =
  "(max-width: 639px) calc(100vw - 88px), (max-width: 1023px) calc(50vw - 60px), 350px";

export function BlogCard({
  post,
  priority = false,
}: {
  post: BlogPost;
  priority?: boolean;
}) {
  return (
    <article className="relative flex w-full flex-col rounded-panel border border-hairline bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-shadow duration-200 hover:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.18)]">
      <div className="overflow-hidden rounded-card">
        <div className="relative aspect-[16/9] bg-surface-muted">
          <PostImage post={post} sizes={CARD_SIZES} priority={priority} />
        </div>
        <AuthorBar author={post.author} />
      </div>

      <hr className="mt-4 border-hairline" />

      <p className="mt-4 text-[15px] font-semibold text-accent-blue">
        {formatCardDate(post.publishedAt)} • {post.readMinutes} min read
      </p>

      {/* The heading carries the link and stretches it over the whole card, so
          the card is clickable everywhere while the accessible name stays the
          article title rather than "read more". */}
      <h3 className="mt-2.5 flex items-start justify-between gap-4 text-[22px] leading-[28px] font-bold text-black-2">
        <Link
          href={`/blogs/${post.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {post.title}
        </Link>
        <ArrowUpRightIcon className="mt-1 size-[22px] shrink-0 text-black-2" />
      </h3>

      <p className="mt-3 text-[15px] leading-[22px] text-grey-3">
        {post.excerpt}
      </p>

      {/* mt-auto pins the chip to the foot so cards in a row line up on it even
          when their titles wrap to different depths. */}
      <div className="mt-auto pt-7">
        <CategoryChip category={post.category} />
      </div>
    </article>
  );
}
