import { categoryTone, type CategoryTone } from "@/lib/blogs";

/* Every pairing clears 4.5:1 against its own tint, so the label stays readable
   at chip size rather than only at a glance. */
const tones: Record<CategoryTone, string> = {
  blue: "bg-accent-blue-soft text-accent-blue",
  green: "bg-accent-green-soft text-accent-green",
  violet: "bg-accent-violet-soft text-accent-violet",
  amber: "bg-accent-amber-soft text-accent-amber",
  teal: "bg-accent-teal-soft text-accent-teal",
};

export function CategoryChip({ category }: { category: string }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-[13px] leading-[14px] font-medium ${tones[categoryTone(category)]}`}
    >
      {category}
    </span>
  );
}
