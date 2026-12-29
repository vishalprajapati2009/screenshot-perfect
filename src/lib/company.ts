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
  address: "65, Mahadev Estate, Part-3, Nr. Ramol Police Station, CTM to Ramol Road, Ahmedabad",
  phone: "9825763381, 7567836897, 6355070946",
  email: "krupal.eng@gmail.com",
  hours: null,
};

export type ContactAction = { text: string; href: string };
export type ContactRow = {
  label: string;
  text: string;
  href?: string;
  action?: string;
  actions?: ContactAction[];
};

/** Builds the contact rows. A link appears only once its value is set. */
export function contactRows(values: ContactValues): ContactRow[] {
  const phoneActions =
    values.phone
      ?.split(/[;,]/)
      .map((number) => number.trim())
      .filter(Boolean)
      .flatMap((number) => {
        const href = `tel:${number.replace(/[^\d+]/g, "")}`;
        return href === "tel:" ? [] : [{ text: number, href }];
      }) ?? [];
  const phoneRow: ContactRow =
    phoneActions.length > 1
      ? { label: "Phone", text: values.phone ?? "", actions: phoneActions }
      : phoneActions[0]
        ? {
            label: "Phone",
            text: phoneActions[0].text,
            href: phoneActions[0].href,
            action: "Call us",
          }
        : { label: "Phone", text: values.phone ?? "9825763381, 7567836897, 6355070946" };

  return [
    values.address
      ? {
          label: "Address",
          text: values.address,
          href: "https://www.google.com/maps/search/?api=1&query=22.991539001464844%2C72.64373779296875",
          action: "Open in Google Maps",
        }
      : { label: "Address", text: "[ADD COMPANY ADDRESS]" },
    phoneRow,
    values.email
      ? {
          label: "Email",
          text: values.email,
          href: `mailto:${values.email}`,
          action: "Send an email",
        }
      : { label: "Email", text: "krupal.eng@gmail.com" },
    { label: "Business hours", text: values.hours ?? "8 AM - 8 PM" },
  ];
}
