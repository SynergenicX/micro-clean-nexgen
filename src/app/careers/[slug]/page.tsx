import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOpenJobs, getJob, schemaEmploymentType } from "@/lib/careers";
import { contactDetails } from "@/lib/content";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ApplyDialogProvider } from "@/components/sections/careers/apply-dialog";
import { JobDetail } from "@/components/sections/careers/job-detail";

/* Only open roles are generated; a closed or unknown slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getOpenJobs().map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return {};
  return {
    title: `${job.title} — Careers at NexGen Robotics`,
    description: job.summary,
    alternates: { canonical: `/careers/${job.slug}` },
    openGraph: {
      type: "website",
      siteName: "NexGen Robotics",
      title: `${job.title} — NexGen Robotics`,
      description: job.summary,
    },
  };
}

/** Parses "$40000-$42000" style ranges for JobPosting.baseSalary. */
function salaryRange(salary?: string) {
  const nums = salary
    ?.replace(/,/g, "")
    .match(/\d+(?:\.\d+)?/g)
    ?.map(Number);
  if (!nums?.length) return undefined;
  const [min, max = nums[0]] = nums;
  return {
    "@type": "MonetaryAmount",
    currency: "USD",
    value: {
      "@type": "QuantitativeValue",
      minValue: min,
      maxValue: max,
      unitText: "YEAR",
    },
  };
}

function escapeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function JobPage({
  params,
}: PageProps<"/careers/[slug]">) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job || job.status !== "open") notFound();

  const description = [
    job.summary,
    ...(job.about ?? []),
    job.responsibilities?.length
      ? `Key responsibilities: ${job.responsibilities.map((r) => `${r.title} — ${r.text}`).join(" ")}`
      : "",
    job.requirements?.length
      ? `What we're looking for: ${job.requirements.join(" ")}`
      : "",
    `Ideal profile: ${job.idealProfile}`,
  ]
    .filter(Boolean)
    .map(
      (p) =>
        `<p>${p.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]!)}</p>`,
    )
    .join("");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description,
    datePosted: job.postedAt,
    ...(job.validThrough && { validThrough: job.validThrough }),
    employmentType: schemaEmploymentType(job.employmentType),
    hiringOrganization: {
      "@type": "Organization",
      name: "NexGen Robotics",
      legalName: "Micro Clean NexGen Limited",
      sameAs: `https://${contactDetails.website}`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Flat C, 7/F, Tsuen Tung Factory Building, 38–40 Chai Wan Kok Street",
        addressLocality: "Tsuen Wan",
        addressRegion: "New Territories",
        addressCountry: "HK",
      },
    },
    ...(salaryRange(job.salary) && { baseSalary: salaryRange(job.salary) }),
    directApply: true,
  };

  const positions = getOpenJobs().map(({ slug: s, title }) => ({
    slug: s,
    title,
  }));

  return (
    <>
      <SiteHeader activeHref="/careers" />
      <main id="main" className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: escapeJsonLd(jsonLd) }}
        />
        <ApplyDialogProvider positions={positions}>
          <JobDetail job={job} />
        </ApplyDialogProvider>
      </main>
      <SiteFooter />
    </>
  );
}
