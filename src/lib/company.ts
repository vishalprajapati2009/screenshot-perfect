/** Company details shown across the site. Set a value to replace its placeholder. */
export const company = {
  name: "Krupal Engineering",
  tagline: "Precision Engineering. Advanced Manufacturing.",
  positioning: "Advanced CNC and VMC machining solutions for specialised industrial applications.",
};

export type ContactValues = {
  address: string | null;
  phone: string | null;
  email: string | null;
  hours: string | null;
};

export const contact: ContactValues = {
  address: null,
  phone: null,
  email: null,
  hours: null,
};

export type ContactRow = { label: string; text: string; href?: string; action?: string };

/** Builds the contact rows. A link appears only once its value is set. */
export function contactRows(values: ContactValues): ContactRow[] {
  return [
    values.address
      ? {
          label: "Address",
          text: values.address,
          href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(values.address)}`,
          action: "Open in Google Maps",
        }
      : { label: "Address", text: "[ADD COMPANY ADDRESS]" },
    values.phone
      ? {
          label: "Phone",
          text: values.phone,
          href: `tel:${values.phone.replace(/[^\d+]/g, "")}`,
          action: "Call us",
        }
      : { label: "Phone", text: "[ADD PHONE NUMBER]" },
    values.email
      ? {
          label: "Email",
          text: values.email,
          href: `mailto:${values.email}`,
          action: "Send an email",
        }
      : { label: "Email", text: "[ADD BUSINESS EMAIL]" },
    { label: "Business hours", text: values.hours ?? "[ADD BUSINESS HOURS]" },
  ];
}
