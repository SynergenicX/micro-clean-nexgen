import Image from "next/image";
import { partnerLogos } from "@/lib/assets";

/**
 * Edge-to-edge logo rail. The track renders the set twice and slides by -50%,
 * so the loop is seamless; it is a pure CSS transform animation, so it costs no
 * JavaScript and stays on the compositor. Honours `prefers-reduced-motion`.
 */
export function PartnerRail() {
  return (
    <section
      aria-label="Partners and institutions"
      id="partnerships"
      className="border-t border-grey-5 py-6"
    >
      <div className="group relative overflow-hidden">
        <ul className="flex w-max animate-marquee items-center gap-14 pr-14 sm:gap-24 sm:pr-24 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...partnerLogos, ...partnerLogos].map(({ src, alt }, i) => (
            <li key={i} className="shrink-0">
              <Image
                src={src}
                alt={i < partnerLogos.length ? alt : ""}
                aria-hidden={i >= partnerLogos.length}
                height={48}
                className="h-12 w-auto"
                loading="lazy"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
