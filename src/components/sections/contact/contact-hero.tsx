import Link from "next/link";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/ui/feature-icons";

const socials = [
  { label: "Instagram", href: "#instagram", Icon: InstagramIcon },
  { label: "Telegram", href: "#telegram", Icon: TelegramIcon },
  { label: "TikTok", href: "#tiktok", Icon: TikTokIcon },
  { label: "YouTube", href: "#youtube", Icon: YouTubeIcon },
];

export function ContactHero() {
  return (
    <section aria-labelledby="contact-hero-heading" className="pt-5">
      <div className={shell}>
        <ul className="flex items-center justify-end gap-3">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <Link
                href={href}
                aria-label={label}
                className="grid size-7 place-items-center text-brand-green transition-opacity hover:opacity-70"
              >
                <Icon className="size-[22px]" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="grid-lines-light mt-4 rounded-panel bg-surface-panel px-6 py-14 text-center sm:px-12 lg:py-[68px]">
          <Eyebrow variant="outlined">Contact us</Eyebrow>
          <h1
            id="contact-hero-heading"
            className="mt-7 text-[32px] leading-[1.14] font-bold tracking-[-0.02em] text-grey-1 sm:text-[42px] lg:text-[50px]"
          >
            How Can We Help?
          </h1>
          <p className="mx-auto mt-5 max-w-[720px] text-[15px] leading-[26px] text-grey-3">
            Choose the type of enquiry below and send the relevant details to
            our team.
          </p>
        </div>
      </div>
    </section>
  );
}
