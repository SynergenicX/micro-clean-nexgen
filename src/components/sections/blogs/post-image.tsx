import Image from "next/image";
import { postImageSrc, type BlogPost } from "@/lib/blogs";

/**
 * Blog images are named by the post's JSON rather than imported, so next/image
 * cannot infer their intrinsic size the way the rest of the site's artwork
 * does. `fill` sidesteps that: the parent supplies the aspect ratio, so the box
 * is reserved before the image loads and nothing shifts either way. The muted
 * plate belongs to that parent and covers the moment before the first byte.
 *
 * The optimiser still rewrites these to AVIF/WebP at the requested width and
 * serves them immutably, so referencing by path costs nothing at runtime.
 */
export function PostImage({
  post,
  sizes,
  priority = false,
}: {
  post: BlogPost;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={postImageSrc(post)}
      alt={post.imageAlt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
    />
  );
}

/**
 * The credit strip under every card image. It sits below the photo rather than
 * over it: the design's block measures 16:9 plus 36px, which is exactly the
 * image plus this bar, and a solid strip keeps the credit legible against any
 * photograph a post ships with.
 */
export function AuthorBar({ author }: { author: string }) {
  return (
    <p className="flex h-9 items-center justify-end gap-1.5 bg-grey-4 px-4 text-[13px] text-grey-1">
      Author :<span className="font-semibold text-black-2">{author}</span>
    </p>
  );
}
