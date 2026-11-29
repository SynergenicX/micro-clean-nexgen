import Link from "next/link";
import type { ReactNode } from "react";
import { shell } from "@/lib/content";
import { type LegalBlock, type LegalDocument, legalEntity } from "@/lib/legal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LegalToc } from "@/components/sections/legal/legal-toc";

const pad = (n: number) => String(n).padStart(2, "0");

/** Renders **bold** and [label](href) inside a copy string. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern =
    /\*\*(\[([^\]]+)\]\(([^)]+)\)|[^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  const link = (label: string, href: string, key: number, bold = false) => {
    const cls = `text-[#14876f] underline decoration-[#14876f]/30 underline-offset-2 hover:decoration-[#14876f] ${bold ? "font-medium" : ""}`;
    return href.startsWith("/") ? (
      <Link key={key} href={href} className={cls}>
        {label}
      </Link>
    ) : (
      <a key={key} href={href} className={cls}>
        {label}
      </a>
    );
  };
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const key = match.index;
    if (match[2])
      out.push(
        <strong key={key} className="font-medium text-black-1">
          {link(match[2], match[3], key, true)}
        </strong>,
      );
    else if (match[1])
      out.push(
        <strong key={key} className="font-medium text-black-1">
          {match[1]}
        </strong>,
      );
    else out.push(link(match[4], match[5], key));
    last = pattern.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function ContactCard() {
  const row = "grid gap-1 sm:grid-cols-[156px_1fr] sm:gap-4";
  return (
    <dl className="space-y-4 rounded-[20px] bg-[#f1fde8] p-6 text-[16px] leading-[1.5] sm:text-[17px]">
      <div className={row}>
        <dt className="font-medium text-brand-primary">Company</dt>
        <dd className="text-black-2">
          {legalEntity.company.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </dd>
      </div>
      <div className={row}>
        <dt className="font-medium text-brand-primary">Address</dt>
        <dd className="text-black-2">
          <address className="not-italic">
            {legalEntity.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </dd>
      </div>
      <div className={row}>
        <dt className="font-medium text-brand-primary">Email</dt>
        <dd>
          <a
            href={`mailto:${legalEntity.email}`}
            className="break-all text-[#14876f] underline-offset-2 hover:underline"
          >
            {legalEntity.email}
          </a>
        </dd>
      </div>
    </dl>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{inline(block)}</p>;
  if (block.type === "contact") return <ContactCard />;
  return (
    <a
      href={`mailto:${block.email}`}
      className="inline-flex items-center gap-3 rounded-[10px] bg-[#f1fde8] px-4 py-3 font-medium text-brand-primary transition-colors hover:bg-[#e4fbd2]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="size-5 text-brand-green"
      >
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
      {block.email}
    </a>
  );
}

export function LegalPage({ doc }: { doc: LegalDocument }) {
  const updated = new Date(`${doc.updated}T00:00:00`).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <>
      <section
        aria-labelledby="legal-heading"
        className="pt-8 sm:pt-14 lg:pt-20"
      >
        <div className={shell}>
          <div className="relative isolate overflow-hidden rounded-panel bg-linear-to-b from-[#f3f3f3] to-surface-alt px-5 py-14 text-center sm:px-12 sm:py-16 lg:rounded-[24px]">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 grid-lines-light"
            />
            <div className="reveal">
              <Eyebrow variant="outlined">Legal</Eyebrow>
            </div>
            <h1
              id="legal-heading"
              className="reveal mt-6 text-[36px] leading-[1.15] font-bold tracking-[-0.01em] text-grey-1 sm:text-[48px] lg:text-[52px]"
            >
              {doc.title}
            </h1>
            <p className="reveal mt-5 text-[16px] text-grey-2 sm:text-[17px]">
              Last Updated: <time dateTime={doc.updated}>{updated}</time>
            </p>
          </div>
        </div>
      </section>

      <div className={`${shell} py-12 sm:py-16 lg:py-[120px]`}>
        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-[60px]">
          <aside className="lg:self-stretch">
            <LegalToc
              items={doc.sections.map(({ id, title }) => ({ id, title }))}
            />
          </aside>

          <article className="min-w-0">
            <div className="space-y-4 text-[17px] leading-[1.75] text-black-2 sm:text-[19px]">
              {doc.intro.map((p) => (
                <p key={p}>{inline(p)}</p>
              ))}
            </div>

            {doc.sections.map(({ id, title, blocks }, i) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="mt-10 scroll-mt-28 border-t border-grey-5 pt-10"
              >
                <h2
                  id={`${id}-heading`}
                  className="flex items-center gap-4 text-[22px] leading-tight font-medium text-black-1 sm:text-[26px]"
                >
                  <span
                    aria-hidden
                    className="grid h-[34px] min-w-[42px] shrink-0 place-items-center rounded-full border border-brand-lime bg-[#f6fff0] px-2 text-[14px] font-medium text-[#14876f] tabular-nums"
                  >
                    {pad(i + 1)}
                  </span>
                  {title}
                </h2>
                <div className="mt-5 space-y-4 text-[16px] leading-[1.6] text-grey-2 sm:text-[17px]">
                  {blocks.map((block, j) => (
                    <Block key={j} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}
