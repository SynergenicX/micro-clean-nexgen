import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/assets";
import { headerCta, navigation, shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/mobile-menu";

/**
 * `activeHref` marks the current route in the nav. Passed in per page rather
 * than read from usePathname() so the header stays a server component.
 */
export function SiteHeader({ activeHref = "/" }: { activeHref?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-grey-5 bg-white">
      <div
        className={`${shell} flex h-16 items-center justify-between gap-6 sm:h-18 xl:h-22`}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="NexGen Robotics — home"
        >
          <Image
            src={brand.wordmark}
            alt=""
            loading="eager"
            sizes="272px"
            className="h-auto w-[200px] sm:w-[240px] xl:w-[272px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {navigation.map(({ label, href }) => {
              const active = href === activeHref;
              return (
                <li key={label}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative text-base transition-colors after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-green after:transition-transform after:duration-300 ${
                      active
                        ? "font-semibold text-brand-primary after:scale-x-100"
                        : "text-grey-3 after:scale-x-0 hover:text-brand-primary hover:after:scale-x-100"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Wrapped rather than given `hidden xl:inline-flex`: the button's own
            `inline-flex` would win the display conflict and show it on mobile. */}
        <div className="hidden shrink-0 xl:block">
          <ButtonLink href={headerCta.href} variant="solidLime">
            {headerCta.label}
          </ButtonLink>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
