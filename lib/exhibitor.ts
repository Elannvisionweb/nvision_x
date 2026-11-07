/**
 * Exhibitor expression-of-interest form — shared schema + validation.
 * Used by the client form (instant feedback) and the API route (authoritative).
 * Fields follow "Suggested Registration Form Fields" in the content document.
 */

export const ORGANISATION_TYPES = [
  "Company",
  "Startup",
  "Research organisation",
  "Other",
] as const;

export type ExhibitorFieldName =
  | "organisationName"
  | "organisationType"
  | "contactName"
  | "designation"
  | "email"
  | "phone"
  | "website"
  | "profile"
  | "showcase"
  | "requirements"
  | "additional"
  | "consent";

export type ExhibitorField = {
  name: ExhibitorFieldName;
  label: string;
  kind: "text" | "email" | "tel" | "url" | "select" | "textarea" | "checkbox";
  required: boolean;
  autoComplete?: string;
  hint?: string;
  maxLength: number;
  /** Visual grouping in the form. */
  group: "organisation" | "contact" | "showcase";
  half?: boolean;
};

export const EXHIBITOR_FIELDS: ExhibitorField[] = [
  { name: "organisationName", label: "Organisation name", kind: "text", required: true, autoComplete: "organization", maxLength: 160, group: "organisation", half: true },
  { name: "organisationType", label: "Organisation type", kind: "select", required: true, maxLength: 60, group: "organisation", half: true },
  { name: "website", label: "Organisation website", kind: "url", required: false, autoComplete: "url", hint: "Optional", maxLength: 200, group: "organisation" },
  { name: "profile", label: "Brief organisation profile", kind: "textarea", required: true, maxLength: 1200, group: "organisation" },
  { name: "contactName", label: "Contact person’s name", kind: "text", required: true, autoComplete: "name", maxLength: 120, group: "contact", half: true },
  { name: "designation", label: "Designation", kind: "text", required: true, autoComplete: "organization-title", maxLength: 120, group: "contact", half: true },
  { name: "email", label: "Official email address", kind: "email", required: true, autoComplete: "email", maxLength: 160, group: "contact", half: true },
  { name: "phone", label: "Phone number", kind: "tel", required: true, autoComplete: "tel", maxLength: 24, group: "contact", half: true },
  { name: "showcase", label: "Products, technologies or research to be showcased", kind: "textarea", required: true, maxLength: 1200, group: "showcase" },
  { name: "requirements", label: "Demonstration or space requirements", kind: "textarea", required: false, hint: "Optional — describe any demonstrations you plan", maxLength: 1000, group: "showcase" },
  { name: "additional", label: "Additional information or specific requests", kind: "textarea", required: false, hint: "Optional", maxLength: 1000, group: "showcase" },
  { name: "consent", label: "I agree to be contacted by the nVisionX organising team about this expression of interest.", kind: "checkbox", required: true, maxLength: 5, group: "showcase" },
];

export const FIELD_GROUPS: { id: ExhibitorField["group"]; label: string }[] = [
  { id: "organisation", label: "Organisation" },
  { id: "contact", label: "Contact person" },
  { id: "showcase", label: "Showcase" },
];

export type ExhibitorValues = Record<ExhibitorFieldName, string>;
export type ExhibitorErrors = Partial<Record<ExhibitorFieldName, string>>;

export const emptyExhibitorValues = (): ExhibitorValues =>
  Object.fromEntries(EXHIBITOR_FIELDS.map((f) => [f.name, ""])) as ExhibitorValues;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s\-().]{7,22}$/;

export function normaliseWebsite(value: string): string {
  const v = value.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export function validateField(field: ExhibitorField, raw: string): string | undefined {
  const value = raw.trim();
  if (field.kind === "checkbox") {
    return field.required && value !== "yes" ? "Please confirm to continue." : undefined;
  }
  if (!value) {
    return field.required ? requiredMessage(field) : undefined;
  }
  if (value.length > field.maxLength) {
    return `Please keep this under ${field.maxLength} characters.`;
  }
  switch (field.kind) {
    case "email":
      return EMAIL_RE.test(value) ? undefined : "Please enter a valid email address, like name@organisation.com.";
    case "tel": {
      const digits = value.replace(/\D/g, "");
      return PHONE_RE.test(value) && digits.length >= 7 && digits.length <= 15
        ? undefined
        : "Please enter a valid phone number, including the country code if outside India.";
    }
    case "url":
      try {
        const url = new URL(normaliseWebsite(value));
        return url.hostname.includes(".") ? undefined : "Please enter a valid website address.";
      } catch {
        return "Please enter a valid website address.";
      }
    case "select":
      return (ORGANISATION_TYPES as readonly string[]).includes(value)
        ? undefined
        : "Please choose an organisation type.";
    default:
      return undefined;
  }
}

export function validateExhibitor(values: Partial<ExhibitorValues>): ExhibitorErrors {
  const errors: ExhibitorErrors = {};
  for (const field of EXHIBITOR_FIELDS) {
    const message = validateField(field, String(values[field.name] ?? ""));
    if (message) errors[field.name] = message;
  }
  return errors;
}

const REQUIRED_MESSAGES: Partial<Record<ExhibitorFieldName, string>> = {
  organisationName: "Please enter your organisation’s name.",
  organisationType: "Please choose an organisation type.",
  profile: "Please add a brief profile of your organisation.",
  contactName: "Please enter the contact person’s name.",
  designation: "Please enter the contact person’s designation.",
  email: "Please enter an official email address.",
  phone: "Please enter a phone number.",
  showcase: "Please tell us what you would like to showcase.",
};

function requiredMessage(field: ExhibitorField): string {
  return REQUIRED_MESSAGES[field.name] ?? "This field is required.";
}
