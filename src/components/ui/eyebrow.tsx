import { SparkleIcon } from "@/components/ui/icons";

/** The small pill that labels each section ("WHO WE ARE", "THE CHALLENGE", …). */
export function Eyebrow({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-grey-5 bg-white px-4 py-2.5 shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
      <SparkleIcon className="size-4 text-brand-green" />
      <span className="text-[13px] font-semibold tracking-[0.08em] text-grey-3 uppercase">
        {children}
      </span>
    </span>
  );
}
