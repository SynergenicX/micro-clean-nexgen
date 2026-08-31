import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageCount } from "@/lib/blogs";
import { BlogListing } from "@/components/sections/blogs/blog-listing";

/* Page 1 lives at /blogs, so this route only covers 2..N — and only those.
   With dynamicParams off, /blogs/page/99 is a 404 at the edge rather than a
   request-time render of an empty grid. */
export const dynamicParams = false;

export function generateStaticParams() {
  const count = getPageCount();
  return Array.from({ length: Math.max(0, count - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blogs — page ${page}`,
    description:
      "Insights from Micro Clean NexGen on steam-cleaning technology, intelligent automation, sustainable operations and the future of professional hygiene.",
    robots: { index: false, follow: true },
  };
}

export default async function BlogsPaginatedPage({
  params,
}: PageProps<"/blogs/page/[page]">) {
  const { page } = await params;
  const current = Number(page);

  if (!Number.isInteger(current) || current < 2 || current > getPageCount()) {
    notFound();
  }

  return <BlogListing page={current} />;
}
