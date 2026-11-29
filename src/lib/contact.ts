import type { ComponentType, SVGProps } from "react";
import { CartIcon, ChatIcon, StarsIcon } from "@/components/ui/icons";

/**
 * The V2 contact page: three enquiry forms, their fields and the one
 * validation routine both the browser and the server action run, so the two
 * can never disagree about what a valid enquiry is.
 */

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

type Base = {
  name: string;
  label: string;
  required?: boolean;
  /** Span both columns of the two-column grid. */
  full?: boolean;
};

export type Field =
  | (Base & {
      kind: "text";
      placeholder: string;
      type?: "text" | "email" | "tel";
      autoComplete?: string;
      /** Offered as a datalist: suggestions, not a closed list. */
      suggestions?: readonly string[];
      maxLength?: number;
    })
  | (Base & {
      kind: "select";
      placeholder: string;
      options: readonly string[];
    })
  | (Base & {
      kind: "textarea";
      placeholder: string;
      maxLength?: number;
    });

export type EnquiryTab = {
  id: "general" | "facility" | "partnerships";
  label: string;
  icon: IconType;
  title: string;
  blurb: string;
  submitLabel: string;
  fields: Field[];
};

/* -- Dropdown values (from the V2 Figma "Dropdown List" frames) ----------- */

const productOptions = [
  "SteamBot Property",
  "SteamBot Health",
  "SteamBot Glass",
  "Not Sure / Need Recommendation",
] as const;

const environmentOptions = [
  "Commercial Buildings & Offices",
  "Shopping Malls",
  "Healthcare Facilities",
  "Airports",
  "Transport Terminals",
  "Hospitality",
  "Education",
  "Government Buildings",
  "Smart Cities / Exterior Facilities",
  "Others",
] as const;

const lookingForOptions = [
  "Product Information",
  "Product Recommendation",
  "Product Demonstration",
  "Site Assessment",
  "Commercial Deployment",
  "Robotics-as-a-Service (RaaS)",
  "Technical Consultation",
  "Other",
] as const;

const organisationTypeOptions = [
  "Government / Public-Sector Organisation",
  "Commercial Property / Facility Operator",
  "Healthcare Organisation",
  "Technology / Engineering Company",
  "Research / Academic Institution",
  "Innovation / Startup Ecosystem",
  "Distributor / Regional Partner",
  "Investor / Strategic Advisor",
  "Other",
] as const;

const partnershipInterestOptions = [
  "Government / Institutional Pilot",
  "Commercial Deployment",
  "Technology Development",
  "Distribution / Market Expansion",
  "Manufacturing Collaboration",
  "Investment / Strategic Partnership",
  "Other",
] as const;

const collaborationStageOptions = [
  "Initial Discussion",
  "Exploring Collaboration",
  "Pilot / Validation Planning",
  "Active Pilot / Project",
  "Commercial Deployment Planning",
  "Existing Deployment / Expansion",
  "Long-Term Strategic Collaboration",
] as const;

/**
 * Country / Region stays free text — a closed list is a dead end for anyone
 * outside it — but offers the markets NexGen works in as suggestions.
 */
const regionSuggestions = [
  "Hong Kong SAR",
  "Mainland China",
  "Macau SAR",
  "Singapore",
  "Malaysia",
  "Philippines",
  "Thailand",
  "Vietnam",
  "Indonesia",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Sri Lanka",
  "India",
  "Australia",
  "United Kingdom",
  "United States",
] as const;

/* -- Shared fields --------------------------------------------------------- */

const fullName: Field = {
  kind: "text",
  name: "fullName",
  label: "Full Name",
  placeholder: "Enter your full name",
  autoComplete: "name",
  required: true,
};
const workEmail: Field = {
  kind: "text",
  name: "email",
  label: "Work Email",
  placeholder: "Enter your work email",
  type: "email",
  autoComplete: "email",
  required: true,
};
const company = (required: boolean): Field => ({
  kind: "text",
  name: "company",
  label: "Company / Organisation",
  placeholder: "Enter company or organisation name",
  autoComplete: "organization",
  required,
});
const phone: Field = {
  kind: "text",
  name: "phone",
  label: "Phone Number",
  placeholder: "Enter your phone number",
  type: "tel",
  autoComplete: "tel",
};
const country: Field = {
  kind: "text",
  name: "country",
  label: "Country / Region",
  placeholder: "Select country or region",
  autoComplete: "country-name",
  suggestions: regionSuggestions,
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
        autoComplete: "email",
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
    id: "facility",
    label: "Facility Enquiry",
    icon: CartIcon,
    title: "Tell Us About Your Facility Requirements",
    blurb:
      "Explore NexGen’s autonomous hygiene solutions for cleaning, sterilization, air quality and facility operations.",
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
        placeholder: "Select Product",
        options: productOptions,
        required: true,
      },
      {
        kind: "select",
        name: "environment",
        label: "Operating Environment",
        placeholder: "Select",
        options: environmentOptions,
        required: true,
      },
      {
        kind: "select",
        name: "lookingFor",
        label: "What Are You Looking For?",
        placeholder: "Select",
        options: lookingForOptions,
        required: true,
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
    id: "partnerships",
    label: "Partnerships",
    icon: StarsIcon,
    title: "Explore a Partnership With NexGen",
    blurb:
      "Connect with us about commercial deployment, technology collaboration, distribution and regional growth opportunities.",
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
        autoComplete: "organization-title",
        required: true,
      },
      phone,
      country,
      {
        kind: "select",
        name: "organisationType",
        label: "Organisation Type",
        placeholder: "Select organisation type",
        options: organisationTypeOptions,
        required: true,
      },
      {
        kind: "select",
        name: "partnershipInterest",
        label: "Partnership Interest",
        placeholder: "Select Partnership Interest",
        options: partnershipInterestOptions,
        required: true,
      },
      {
        kind: "select",
        name: "stage",
        label: "Collaboration Stage",
        placeholder: "Select current stage",
        options: collaborationStageOptions,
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

export type EnquiryId = EnquiryTab["id"];

export function isEnquiryId(value: string): value is EnquiryId {
  return enquiryTabs.some((tab) => tab.id === value);
}

/* -- Validation (shared by the form and the server action) ---------------- */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()./-]{6,24}$/;
const TEXT_MAX = 200;
const TEXTAREA_MAX = 5000;

export type FieldErrors = Record<string, string>;

export type ValidationResult =
  | { ok: true; values: Record<string, string> }
  | { ok: false; errors: FieldErrors };

/**
 * Checks one submission against its form's fields. Unknown keys are dropped,
 * values are trimmed, and every message is written for the visitor.
 */
export function validateEnquiry(
  enquiryType: string,
  raw: Record<string, unknown>,
): ValidationResult {
  const tab = enquiryTabs.find((t) => t.id === enquiryType);
  if (!tab) return { ok: false, errors: { form: "Unknown enquiry type." } };

  const values: Record<string, string> = {};
  const errors: FieldErrors = {};

  for (const field of tab.fields) {
    const input = raw[field.name];
    const value = typeof input === "string" ? input.trim() : "";
    const label = field.label.toLowerCase();

    if (!value) {
      if (field.required) {
        errors[field.name] =
          field.kind === "select"
            ? label.startsWith("what")
              ? "Please select an option."
              : `Please select ${/^[aeiou]/.test(label) ? "an" : "a"} ${label}.`
            : `Please enter your ${label.replace("your ", "")}.`;
      }
      continue;
    }

    if (field.kind === "select" && !field.options.includes(value)) {
      errors[field.name] = "Please choose one of the listed options.";
    } else if (
      field.kind === "text" &&
      field.type === "email" &&
      !EMAIL.test(value)
    ) {
      errors[field.name] = "Please enter a valid email address.";
    } else if (
      field.kind === "text" &&
      field.type === "tel" &&
      !PHONE.test(value)
    ) {
      errors[field.name] = "Please enter a valid phone number.";
    } else if (field.kind === "textarea" && value.length < 10) {
      errors[field.name] =
        "Please add a little more detail (at least 10 characters).";
    } else {
      const max =
        field.kind === "textarea"
          ? (field.maxLength ?? TEXTAREA_MAX)
          : field.kind === "text"
            ? (field.maxLength ?? TEXT_MAX)
            : TEXT_MAX;
      if (value.length > max) {
        errors[field.name] =
          `Please keep this under ${max.toLocaleString("en")} characters.`;
      }
    }

    values[field.name] = value;
  }

  return Object.keys(errors).length
    ? { ok: false, errors }
    : { ok: true, values };
}

/* -- Ways to reach us ------------------------------------------------------ */

export const contactHours = "Monday – Friday | 8:30 AM – 5:00 PM";
export const responseTime = "Response within 24–48 hours";
