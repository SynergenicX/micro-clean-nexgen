import type { ComponentType, SVGProps } from "react";
import {
  CartIcon,
  ChatIcon,
  EnvelopeIcon,
  LeafIcon,
  PhoneIcon,
  PinIcon,
  StarsIcon,
} from "@/components/ui/icons";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

/**
 * Country / Region is a plain text input on every form. The mockups draw it as
 * a select on two of the four, but a fixed country list is a maintenance
 * burden and a dead end for anyone outside it.
 */
export type Field =
  | {
      kind: "text";
      name: string;
      label: string;
      placeholder: string;
      type?: "text" | "email" | "tel";
      required?: boolean;
      full?: boolean;
    }
  | {
      kind: "select";
      name: string;
      label: string;
      options: readonly string[];
      required?: boolean;
      full?: boolean;
    }
  | {
      kind: "textarea";
      name: string;
      label: string;
      placeholder: string;
      required?: boolean;
    };

export type EnquiryTab = {
  id: string;
  label: string;
  icon: IconType;
  title: string;
  blurb: string;
  submitLabel: string;
  fields: Field[];
};

const fullName: Field = {
  kind: "text",
  name: "fullName",
  label: "Full Name",
  placeholder: "Enter your full name",
  required: true,
};
const company = (required: boolean): Field => ({
  kind: "text",
  name: "company",
  label: "Company / Organisation",
  placeholder: "Enter company or organisation name",
  required,
});
const phone: Field = {
  kind: "text",
  name: "phone",
  label: "Phone Number",
  placeholder: "Enter your phone number",
  type: "tel",
};
const country: Field = {
  kind: "text",
  name: "country",
  label: "Country / Region",
  placeholder: "Enter your country or region",
  required: true,
};
const workEmail: Field = {
  kind: "text",
  name: "email",
  label: "Work Email",
  placeholder: "Enter your work email",
  type: "email",
  required: true,
};

export const enquiryTabs: EnquiryTab[] = [
  {
    id: "general",
    label: "General Contact",
    icon: ChatIcon,
    title: "Send Us a General Enquiry",
    blurb:
      "For general questions, company information or enquiries that do not fit another category.",
    submitLabel: "Send Enquiry",
    fields: [
      fullName,
      {
        kind: "text",
        name: "email",
        label: "Email Address",
        placeholder: "Enter your email address",
        type: "email",
        required: true,
      },
      company(false),
      phone,
      {
        kind: "text",
        name: "subject",
        label: "Subject",
        placeholder: "Enter enquiry subject",
        required: true,
        full: true,
      },
      {
        kind: "textarea",
        name: "message",
        label: "Message",
        placeholder: "How can we help?",
        required: true,
      },
    ],
  },
  {
    id: "product",
    label: "Product Enquiry",
    icon: CartIcon,
    title: "Tell Us About Your Product Requirements",
    blurb:
      "Explore MCN robots, professional steam-cleaning machines and related technology.",
    submitLabel: "Submit Product Enquiry",
    fields: [
      fullName,
      workEmail,
      company(true),
      phone,
      country,
      {
        kind: "select",
        name: "product",
        label: "Product of Interest",
        required: true,
        options: [
          "Steam Window Robots",
          "HEPA Steam Robots",
          "UV-C+ Steam Robots",
          "HEPA Steam Cleaner",
          "Steam Dust Suppression",
          "Precision Pro Steam Cleaner",
          "Not Sure / Need Recommendation",
        ],
      },
      {
        kind: "select",
        name: "environment",
        label: "Operating Environment",
        required: true,
        options: [
          "Healthcare",
          "Commercial Property",
          "Transport / Terminal",
          "Government / Municipal",
          "Construction",
          "Industrial",
          "Other",
        ],
      },
      {
        kind: "select",
        name: "lookingFor",
        label: "What Are You Looking For?",
        required: true,
        options: [
          "Product Information",
          "Product Recommendation",
          "Product Demo",
          "Site Assessment",
          "Technical Discussion",
          "Deployment Enquiry",
          "Other",
        ],
      },
      {
        kind: "textarea",
        name: "details",
        label: "Project / Requirement Details",
        placeholder:
          "Tell us about your site, intended application and requirements.",
        required: true,
      },
    ],
  },
  {
    id: "cleaning",
    label: "Cleaning Services",
    icon: LeafIcon,
    title: "Tell Us About Your Cleaning Requirements",
    blurb:
      "Professional steam-cleaning services for commercial, public-sector and industrial environments.",
    submitLabel: "Request Cleaning Service",
    fields: [
      fullName,
      workEmail,
      company(true),
      phone,
      country,
      {
        kind: "select",
        name: "serviceEnvironment",
        label: "Service Environment",
        required: true,
        options: [
          "Commercial & Managed Property",
          "Public / Municipal Facility",
          "Healthcare / Controlled Environment",
          "Construction Site",
          "Industrial Facility",
          "Transport / High-Footfall Facility",
          "Other",
        ],
      },
      {
        kind: "text",
        name: "facilityType",
        label: "Site / Facility Type",
        placeholder: "e.g. office, shopping centre, factory, public facility",
        required: true,
      },
      {
        kind: "text",
        name: "siteSize",
        label: "Approximate Site Size",
        placeholder: "Enter approximate area if known",
      },
      {
        kind: "select",
        name: "cleaningRequirement",
        label: "Cleaning Requirement",
        required: true,
        options: [
          "Routine Cleaning",
          "Deep Cleaning",
          "Heavy-Duty Cleaning",
          "Grease / Residue Removal",
          "Dust Management",
          "Specialised Cleaning",
          "Not Sure",
        ],
      },
      {
        kind: "select",
        name: "timing",
        label: "Preferred Timing",
        options: [
          "As Soon as Possible",
          "Within 1 Month",
          "Within 1–3 Months",
          "Future Planning",
          "Flexible",
        ],
      },
      {
        kind: "textarea",
        name: "details",
        label: "Requirement Details",
        placeholder:
          "Describe the areas, surfaces, cleaning issues and any site requirements.",
        required: true,
      },
    ],
  },
  {
    id: "partnerships",
    label: "Partnerships",
    icon: StarsIcon,
    title: "Explore a Partnership With MCN",
    blurb:
      "For pilot programmes, technology collaboration, commercial deployment and strategic partnership opportunities.",
    submitLabel: "Submit Partnership Enquiry",
    fields: [
      fullName,
      workEmail,
      company(true),
      {
        kind: "text",
        name: "role",
        label: "Job Title / Role",
        placeholder: "Enter your role",
        required: true,
      },
      phone,
      country,
      {
        kind: "select",
        name: "organisationType",
        label: "Organisation Type",
        required: true,
        options: [
          "Government / Public Sector",
          "Commercial Organisation",
          "Technology Company",
          "Research / Academic Institution",
          "Innovation Ecosystem",
          "Sustainability / ESG Organisation",
          "Investor / Strategic Partner",
          "Other",
        ],
      },
      {
        kind: "select",
        name: "partnershipType",
        label: "Partnership Type",
        required: true,
        options: [
          "Public-Sector Pilot",
          "Commercial Deployment",
          "Technology Collaboration",
          "Product Development",
          "Sustainability / ESG Collaboration",
          "Research & Innovation",
          "Distribution / Market Collaboration",
          "Other",
        ],
      },
      {
        kind: "select",
        name: "stage",
        label: "Opportunity / Project Stage",
        options: [
          "Initial Discussion",
          "Exploring Opportunities",
          "Pilot Planning",
          "Active Project",
          "Commercial Deployment",
          "Long-Term Strategic Partnership",
        ],
      },
      {
        kind: "textarea",
        name: "details",
        label: "Partnership Details",
        placeholder:
          "Tell us about the opportunity, organisation and type of collaboration you would like to explore.",
        required: true,
      },
    ],
  },
];

/** Reproduced from the design; see the note on contactDetails in sections.ts. */
export const contactChannels = [
  {
    icon: EnvelopeIcon,
    title: "General Inquiries",
    value: "microcleannexgen.lk",
    href: "https://microcleannexgen.lk",
    note: "Response within 24–48 hours",
  },
  {
    icon: PhoneIcon,
    title: "Call Us",
    value: "+94 11 234 5678",
    href: "tel:+94112345678",
    note: "Monday – Friday | 8:30 AM – 5:00 PM",
  },
  {
    icon: PinIcon,
    title: "Head Office",
    value: "3787 Jerry Dove Drive, Florence,\nSouth Carolina, 29501, United States.",
    note: null,
  },
];
