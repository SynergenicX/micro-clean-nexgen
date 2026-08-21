import Image from "next/image";
import Link from "next/link";
import { logoMark } from "@/lib/assets";
import { navigation, shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-grey-5 bg-white">
      <div
        className={`${shell} flex h-[72px] items-center justify-between gap-6 xl:h-[88px]`}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Micro Clean NexGen — home"
        >
          <Image
            src={logoMark}
            alt=""
            width={32}
            height={30}
            priority
            className="h-[30px] w-auto"
          />
          <span className="text-[15px] font-bold tracking-[0.02em] text-black-1 sm:text-[17px]">
            MICRO CLEAN NEXGEN
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {navigation.map(({ label, href }, i) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-current={i === 0 ? "page" : undefined}
                  className={
                    i === 0
                      ? "text-base font-bold text-brand-primary"
                      : "text-base text-grey-3 transition-colors hover:text-brand-primary"
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Wrapped rather than given `hidden lg:inline-flex`: the button's own
            `inline-flex` would win the display conflict and show it on mobile. */}
        <div className="hidden shrink-0 xl:block">
          <ButtonLink href="#contact" variant="solidLime">
            Book a Site Assessment
          </ButtonLink>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
