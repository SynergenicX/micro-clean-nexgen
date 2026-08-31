import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";

/** Page 1 lives at /blogs; the rest hang off /blogs/page/N. */
export function pageHref(page: number): string {
  return page <= 1 ? "/blogs" : `/blogs/page/${page}`;
}

type Item = number | "gap";

/**
 * `1 2 3 … 8 9 10` near the ends, `1 … 4 5 6 … 10` in the middle. Seven slots
 * either way, so the row never reflows as the reader moves through it.
 */
function pageItems(current: number, total: number): Item[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 3 || current >= total - 2) {
    return [1, 2, 3, "gap", total - 2, total - 1, total];
  }
  return [1, "gap", current - 1, current, current + 1, "gap", total];
}

/* The drawn blue-grey is #79829f, which measures 3.8:1 on white — under the
   4.5:1 AA floor for 15px labels. Darkened to the lightest value that clears
   it; the hue is unchanged. */
const pageInk = "text-[#6b7490]";
const step =
  `inline-flex items-center gap-2.5 text-[15px] ${pageInk} transition-colors hover:text-grey-1`;
const number =
  "grid h-8 min-w-8 place-items-center rounded-lg px-2 text-[15px] transition-colors";

export function BlogPagination({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  if (total <= 1) return null;

  return (
    <nav
      aria-label="Blog pages"
      className="mt-14 flex items-center justify-between gap-4 border-t border-hairline pt-9"
    >
      {current > 1 ? (
        <Link href={pageHref(current - 1)} rel="prev" className={step}>
          <ArrowLeftIcon className="size-4" />
          Previous
        </Link>
      ) : (
        <span className={`${step} opacity-40`} aria-hidden>
          <ArrowLeftIcon className="size-4" />
          Previous
        </span>
      )}

      <ol className="flex items-center gap-1.5">
        {pageItems(current, total).map((item, i) =>
          item === "gap" ? (
            <li key={`gap-${i}`} aria-hidden className={`${number} ${pageInk}`}>
              …
            </li>
          ) : (
            <li key={item}>
              {item === current ? (
                <span
                  aria-current="page"
                  /* Brand green on its own tint is 2.6:1; this is the same
                     green-on-green pairing the category chips use, which
                     clears AA. */
                  className={`${number} bg-accent-green-soft font-semibold text-accent-green`}
                >
                  {item}
                </span>
              ) : (
                <Link
                  href={pageHref(item)}
                  className={`${number} ${pageInk} hover:bg-surface-muted hover:text-grey-1`}
                >
                  <span className="sr-only">Page </span>
                  {item}
                </Link>
              )}
            </li>
          ),
        )}
      </ol>

      {current < total ? (
        <Link href={pageHref(current + 1)} rel="next" className={step}>
          Next
          <ArrowRightIcon className="size-4" />
        </Link>
      ) : (
        <span className={`${step} opacity-40`} aria-hidden>
          Next
          <ArrowRightIcon className="size-4" />
        </span>
      )}
    </nav>
  );
}
