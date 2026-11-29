/**
 * Shared page gutter. 1304px cap minus the 32px inset resolves to exactly the
 * 1240px content column of the design, with its 100px gutters at 1440px wide.
 */
export const shell = "mx-auto w-full max-w-[1304px] px-5 sm:px-8";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/blogs" },
] as const;

/** The header's call to action, shared with the mobile menu. */
export const headerCta = { label: "Contact Us", href: "/contact" } as const;

export const footerColumns = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "What We Do", href: "/what-we-do" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Insights", href: "/blogs" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "SteamBot Property", href: "/#products" },
      { label: "SteamBot Health", href: "/#products" },
      { label: "SteamBot Glass", href: "/#products" },
      { label: "Building Intelligence", href: "/#building-intelligence" },
      { label: "RaaS & Services", href: "/#what-we-do" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Cookie Policy", href: "/privacy-policy#cookies" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
];

/** As drawn in the V2 footer. The design leaves the phone number blank. */
export const contactDetails = {
  office:
    "Flat C, 7/F, Tsuen Tung Factory Building, 38-40 Chai Wan Kok Street, Tsuen Wan",
  emails: ["info@microcleannexgen.com", "sanjeewa@microcleannexgen.com"],
  website: "www.microcleannexgen.com",
  linkedin: "#linkedin",
};
