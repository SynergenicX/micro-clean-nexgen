/**
 * Copy for the legal pages, verbatim from the V2 design.
 *
 * Paragraph strings support two inline marks:
 *   **bold**            → <strong>
 *   [label](href)       → link (internal path, https:// or mailto:)
 * Section `id`s are the URL anchors (e.g. /privacy-policy#cookies) — keep them
 * stable once published, since other pages link to them.
 */

export type LegalBlock =
  string | { type: "contact" } | { type: "email"; email: string };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalDocument = {
  title: string;
  /** ISO date; shown as "Last Updated: 29 November 2026". */
  updated: string;
  intro: string[];
  sections: LegalSection[];
};

const LEGAL_EMAIL = "info@microcleannexgen.com";

export const legalEntity = {
  company: ["Micro Clean NexGen Limited", "Operating as NexGen Robotics"],
  address: [
    "Flat C, 7/F, Tsuen Tung Factory Building",
    "38–40 Chai Wan Kok Street",
    "Tsuen Wan, Hong Kong",
  ],
  email: LEGAL_EMAIL,
};

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  updated: "2026-11-29",
  intro: [
    "Micro Clean NexGen Limited, operating under the brand **NexGen Robotics**, respects your privacy and is committed to handling personal information responsibly.",
    "This Privacy Policy explains what information we collect through our website, how we use it, and the choices available to you.",
  ],
  sections: [
    { id: "who-we-are", title: "Who We Are", blocks: [{ type: "contact" }] },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      blocks: [
        "We may collect information that you voluntarily provide when you contact us, submit an enquiry, request a demonstration, discuss a partnership, or subscribe to our newsletter.",
        "This may include your name, email address, telephone number, company or organisation, job title, country or region, enquiry details and any information you choose to include in your message.",
        "Our website may also collect limited technical information such as your IP address, browser type, device information, pages visited and website interactions through cookies and similar technologies.",
      ],
    },
    {
      id: "how-we-use-your-information",
      title: "How We Use Your Information",
      blocks: [
        "We use personal information mainly to respond to enquiries, provide information about our products and solutions, arrange demonstrations or business discussions, communicate about partnerships, and provide relevant support.",
        "We may also use website information to understand how visitors use our site, improve the website experience, measure marketing performance and maintain the security of our digital services.",
        "If you choose to subscribe to our newsletter, we may use your email address to send NexGen Robotics news, product updates, company announcements and related information.",
      ],
    },
    {
      id: "newsletter-and-marketing",
      title: "Newsletter and Marketing",
      blocks: [
        "Our newsletter communications may be managed using **Mailchimp**.",
        `You can unsubscribe from marketing communications at any time using the unsubscribe link included in our emails or by contacting us at **${LEGAL_EMAIL}**.`,
        "Submitting a general enquiry does not automatically mean that you will be subscribed to marketing communications.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Similar Technologies",
      blocks: [
        "Our website may use cookies and similar technologies to support essential website functionality and understand how visitors interact with the site.",
        "These technologies may collect limited technical information such as browser type, device information, pages visited and website interactions.",
        "Where non-essential cookies are used, visitors may be provided with controls to manage their preferences.",
        "You can also manage or disable cookies through your browser settings, although some website features may not function correctly as a result.",
      ],
    },
    {
      id: "how-we-share-information",
      title: "How We Share Information",
      blocks: [
        "We do not sell personal information.",
        "We may share information only where necessary with service providers that support our website, communications or marketing activities, including platforms such as Mailchimp and LinkedIn.",
        "We may also disclose information where required by applicable law or regulatory authorities.",
      ],
    },
    {
      id: "data-storage-and-security",
      title: "Data Storage and Security",
      blocks: [
        "Website enquiries are currently received through our authorised company email account.",
        "We take reasonable technical and organisational measures to protect personal information against unauthorised access, loss, misuse or disclosure.",
        "We retain personal information only for as long as reasonably required for the purpose for which it was collected or where necessary to meet legal or business requirements.",
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights",
      blocks: [
        "Subject to applicable Hong Kong privacy law, you may request access to or correction of personal information that we hold about you.",
        "You may also contact us to update your details, change your communication preferences or ask us to stop sending marketing communications.",
        "Requests can be sent to:",
        { type: "email", email: LEGAL_EMAIL },
      ],
    },
    {
      id: "third-party-links",
      title: "Third-Party Links",
      blocks: [
        "Our website may contain links to external websites or services. NexGen Robotics is not responsible for the privacy practices or content of third-party websites.",
        "We recommend reviewing their privacy policies before providing personal information.",
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to This Policy",
      blocks: [
        "We may update this Privacy Policy from time to time to reflect changes in our website, services, technology or legal requirements.",
        "Any updated version will be published on this page with a revised **Last Updated** date.",
      ],
    },
    {
      id: "contact-us",
      title: "Contact Us",
      blocks: [
        "For questions about this Privacy Policy or how we handle personal information, please contact:",
        { type: "contact" },
      ],
    },
  ],
};

export const termsAndConditions: LegalDocument = {
  title: "Terms & Conditions",
  updated: "2026-11-29",
  intro: [
    "These Terms & Conditions govern the use of the NexGen Robotics website.",
    "The website is operated by **Micro Clean NexGen Limited**, trading under the brand **NexGen Robotics**.",
    "By using this website, you agree to these terms.",
  ],
  sections: [
    {
      id: "about-this-website",
      title: "About This Website",
      blocks: [
        "The NexGen Robotics website provides information about our robotics technologies, autonomous hygiene solutions, SteamBot products, RaaS offerings, maintenance services, building intelligence platform, partnerships and related business activities.",
        "The information on this website is provided for general informational and business-enquiry purposes.",
        "Nothing displayed on the website constitutes a binding commercial offer or agreement.",
      ],
    },
    {
      id: "products-services-and-website-information",
      title: "Products, Services and Website Information",
      blocks: [
        "We aim to keep product and technology information accurate and current. However, NexGen Robotics operates in a developing technology environment, and product features, specifications, designs, capabilities and availability may change.",
        "The website does **not display official product, service or RaaS pricing**.",
        "Pricing and commercial terms are provided separately through quotations, proposals or agreements based on the customer's requirements, selected solution, deployment scope and other relevant factors.",
        "Website information should therefore not be treated as a formal quotation, technical guarantee or contractual commitment.",
      ],
    },
    {
      id: "enquiries-demonstrations-and-commercial-discussions",
      title: "Enquiries, Demonstrations and Commercial Discussions",
      blocks: [
        "Submitting a contact form, requesting a demonstration, discussing a pilot, or making a product, RaaS, maintenance or partnership enquiry does not create a contract between you and NexGen Robotics.",
        "Any commercial relationship will be governed by separate documentation such as a quotation, proposal, purchase agreement, service agreement, RaaS agreement, pilot agreement or partnership agreement.",
        "Where a separate written agreement exists, that agreement will govern the relevant commercial relationship.",
      ],
    },
    {
      id: "performance-information",
      title: "Performance Information",
      blocks: [
        "Our website may include information about expected product capabilities, environmental benefits, efficiency improvements or technical performance.",
        "Actual results may vary depending on the operating environment, facility type, system configuration, maintenance, usage and other conditions.",
        "Any specific performance commitment or guarantee must be confirmed separately in writing.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      blocks: [
        "Unless otherwise stated, the content of this website is owned by or licensed to Micro Clean NexGen Limited.",
        "This includes the NexGen Robotics name and logo, website content, graphics, robot designs, product images, videos, diagrams, technical descriptions, software-related content and marketing materials.",
        "You may view this content for personal or legitimate business-evaluation purposes, but you may not reproduce, modify, redistribute, commercially use or claim ownership of our materials without prior written permission.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable Use",
      blocks: [
        "You must not use this website in a way that could damage, disrupt or compromise the website, its systems or other users.",
        "This includes attempting unauthorised access, introducing malicious software, misusing our intellectual property, submitting false information or using automated systems to extract website content at unreasonable scale.",
      ],
    },
    {
      id: "third-party-links",
      title: "Third-Party Links",
      blocks: [
        "Our website may contain links to third-party websites, social media platforms, partners or external resources.",
        "These links are provided for convenience only. NexGen Robotics does not control or accept responsibility for third-party websites, their content, security, availability or privacy practices.",
      ],
    },
    {
      id: "website-availability-and-liability",
      title: "Website Availability and Liability",
      blocks: [
        "We aim to keep the website available and accurate, but we do not guarantee uninterrupted access or that all content will always be free from errors.",
        "To the extent permitted by applicable law, NexGen Robotics will not be responsible for indirect or consequential loss arising solely from the use of, inability to access, or reliance on general information provided through this website.",
        "Nothing in these terms excludes liability that cannot legally be excluded.",
      ],
    },
    {
      id: "privacy",
      title: "Privacy",
      blocks: [
        "Personal information submitted through this website is handled in accordance with our **[Privacy Policy](/privacy-policy)**.",
        "This includes information submitted through contact forms, demo requests, partnership enquiries and newsletter subscriptions.",
      ],
    },
    {
      id: "changes-to-these-terms",
      title: "Changes to These Terms",
      blocks: [
        "We may update these Terms & Conditions when our website, technology, services or legal requirements change.",
        "The latest version will be published on this page together with the updated date.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law",
      blocks: [
        "These Terms & Conditions are governed by the laws of the **Hong Kong Special Administrative Region**.",
        "Any dispute relating to the use of this website will be subject to the jurisdiction of the courts of Hong Kong, unless otherwise required by applicable law or agreed separately in writing.",
      ],
    },
    {
      id: "contact-us",
      title: "Contact Us",
      blocks: [
        "For questions about these Terms & Conditions, please contact:",
        { type: "contact" },
      ],
    },
  ],
};
