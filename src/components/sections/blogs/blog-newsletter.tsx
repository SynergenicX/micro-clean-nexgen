"use client";

import { useId, useState, type FormEvent } from "react";
import { shell } from "@/lib/content";
import { subscribeToNewsletter, type SubscribeResult } from "@/lib/subscribe";
import { ChevronRightIcon } from "@/components/ui/icons";

export function BlogNewsletter() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<SubscribeResult | null>(null);
  const emailId = useId();
  const statusId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const email = new FormData(event.currentTarget).get("email");
    setPending(true);
    setResult(null);
    try {
      setResult(await subscribeToNewsletter(String(email ?? "")));
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="pt-16 pb-16 lg:pt-[160px] lg:pb-20"
    >
      <div className={shell}>
        <div className="rounded-panel cta-mesh-blue px-6 pt-14 pb-12 text-center sm:px-12 lg:pt-[88px] lg:pb-14">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-4 py-2.5">
            <span aria-hidden className="size-2 rounded-full bg-brand-lime" />
            <span className="text-[13px] font-semibold tracking-[0.08em] text-white uppercase">
              Stay updated
            </span>
          </span>

          <h2
            id="newsletter-heading"
            className="mt-6 text-[32px] leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[60px]"
          >
            Follow the Future of Smart Hygiene
          </h2>

          <p className="mx-auto mt-5 max-w-[820px] text-[17px] leading-[1.6] text-white/90 sm:text-[19px] lg:text-[21px] lg:leading-[36px]">
            Receive the latest Micro Clean NexGen insights, technology updates,
            product developments and company news.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-[524px] flex-col gap-3 sm:flex-row sm:items-center sm:gap-[17px]"
          >
            <label htmlFor={emailId} className="sr-only">
              Email address
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email"
              aria-describedby={result ? statusId : undefined}
              className="h-12 min-w-0 flex-1 rounded-btn bg-white px-4 text-[15px] text-grey-1 placeholder:text-grey-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
            />
            <button
              type="submit"
              disabled={pending}
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-btn bg-brand-lime px-6 text-[15px] font-semibold text-black-3 transition-colors duration-200 hover:bg-[#8ae63f] disabled:opacity-70"
            >
              {pending ? "Subscribing…" : "Subscribe"}
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </form>

          {result && (
            <p
              id={statusId}
              role="status"
              className={`mx-auto mt-5 max-w-[640px] text-[14px] leading-[22px] ${
                result.ok ? "text-brand-lime" : "text-[#ffc7c7]"
              }`}
            >
              {result.message}
            </p>
          )}

          <p className="mx-auto mt-7 max-w-[720px] text-[12px] leading-[18px] text-white/60">
            By subscribing, you agree to receive updates from Micro Clean
            NexGen. You can unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
