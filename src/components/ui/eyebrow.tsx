import { SparkleIcon } from "@/components/ui/icons";

type Variant = "default" | "outlined";

/** The small pill that labels each section ("WHO WE ARE", "OUR PURPOSE", …). */
export function Eyebrow({
  children,
  variant = "default",
}: {
  children: string;
  variant?: Variant;
}) {
  /* `outlined` is the larger lime-ringed pill the About hero uses: brand-green
     border, dark green label, one step up in size. */
  const outlined = variant === "outlined";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 ${
        outlined
          ? "border border-brand-lime shadow-[0_1px_3px_rgb(19_57_48/0.06)]"
          : "border border-grey-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)]"
      }`}
    >
      <SparkleIcon className="size-4 text-brand-green" />
      <span
        className={
          outlined
            ? "text-[15px] font-medium tracking-[0.02em] text-brand-primary uppercase"
            : "text-[13px] font-semibold tracking-[0.08em] text-grey-3 uppercase"
        }
      >
        {children}
      </span>
    </span>
  );
}
