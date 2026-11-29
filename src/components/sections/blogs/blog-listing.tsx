import { getFeaturedPost, getPage, getPageCount } from "@/lib/blogs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BlogFeatured } from "@/components/sections/blogs/blog-featured";
import { BlogGrid } from "@/components/sections/blogs/blog-grid";
import { BlogHero } from "@/components/sections/blogs/blog-hero";
import { BlogNewsletter } from "@/components/sections/blogs/blog-newsletter";

/** Shared by /blogs and /blogs/page/N — only the page number differs. */
export function BlogListing({ page }: { page: number }) {
  const featured = getFeaturedPost();

  return (
    <>
      <SiteHeader activeHref="/blogs" />
      <main id="main" className="flex-1">
        <BlogHero />
        {featured && <BlogFeatured post={featured} />}
        <BlogGrid
          posts={getPage(page)}
          page={page}
          pageCount={getPageCount()}
        />
        <BlogNewsletter />
      </main>
      <SiteFooter />
    </>
  );
}
