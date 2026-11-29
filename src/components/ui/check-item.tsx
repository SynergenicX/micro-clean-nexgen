type Tone = "green" | "red" | "grey";

const tones: Record<Tone, string> = {
  green: "text-brand-green",
  red: "text-error",
  grey: "text-grey-4",
};

/** Filled circle with a tick — the list marker used across five sections. */
export function CheckIcon({
  tone = "green",
  className = "size-[18px]",
}: {
  tone?: Tone;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
      className={`shrink-0 ${tones[tone]} ${className}`}
    >
      <path d="M10 .8a9.2 9.2 0 1 0 0 18.4A9.2 9.2 0 0 0 10 .8Zm4.5 7-5.2 5.6a1 1 0 0 1-1.5 0L5.5 11a1 1 0 0 1 1.4-1.4l1.6 1.7 4.5-4.9a1 1 0 0 1 1.5 1.4Z" />
    </svg>
  );
}
