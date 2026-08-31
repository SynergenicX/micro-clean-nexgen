import type { Metadata } from "next";
import { BlogListing } from "@/components/sections/blogs/blog-listing";

export const metadata: Metadata = {
  title: "Blogs — Ideas, Technology and Insights for Smarter Cleaning",
  description:
    "Insights from Micro Clean NexGen on steam-cleaning technology, intelligent automation, sustainable operations and the future of professional hygiene.",
  openGraph: {
    type: "website",
    siteName: "Micro Clean NexGen",
    title: "Ideas, Technology and Insights for Smarter Cleaning",
    description:
      "Articles on AI-Edge intelligence, chemical-free steam, Carbon IQ and deploying connected cleaning technology.",
  },
};

export default function BlogsPage() {
  return <BlogListing page={1} />;
}
