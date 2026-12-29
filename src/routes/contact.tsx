import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { FormEvent } from "react";

import { PageHeader } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { company, contact, contactRows } from "@/lib/company";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo(
      "Contact Krupal Engineering Ahmedabad",
      "Contact our Ahmedabad team about CNC and VMC machining and precision industrial components.",
    ),
  component: Contact,
});

const ICONS = [MapPin, Phone, Mail, Clock];

function InquiryForm() {
  if (!contact.email) {
    return (
      <p role="alert" className="text-muted-foreground">
        Email enquiries are not configured. Please call us using the number listed above.
      </p>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const value = (name: string) => String(formData.get(name) ?? "").trim();
    const optionalLines = [
      ["Company", value("company")],
      ["Phone", value("phone")],
      ["Quantity", value("quantity")],
      ["Material", value("material")],
      ["Requirements", value("requirements")],
    ]
      .filter(([, fieldValue]) => fieldValue)
      .map(([label, fieldValue]) => `${label}: ${fieldValue}`);
    const body = [
      `Name: ${value("name")}`,
      `Work email: ${value("email")}`,
      `Component: ${value("component")}`,
      ...optionalLines,
    ].join("\n");
    const subject = `Machining enquiry: ${value("component")}`;

    window.location.href = `mailto:${contact.email}?${new URLSearchParams({ subject, body })}`;
  };

  const inputClassName =
    "h-12 w-full rounded-md border border-input bg-background px-3 text-base font-normal text-foreground placeholder:text-muted-foreground";
  const labelClassName = "grid gap-2 text-sm font-semibold";

  return (
    <form
      aria-label="Machining enquiry"
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={handleSubmit}
    >
      <label className={labelClassName}>
        Name
        <input
          required
          autoComplete="name"
          className={inputClassName}
          maxLength={120}
          name="name"
        />
      </label>
      <label className={labelClassName}>
        Work email
        <input
          required
          autoComplete="email"
          className={inputClassName}
          maxLength={254}
          name="email"
          type="email"
        />
      </label>
      <label className={labelClassName}>
        Company <span className="font-normal text-muted-foreground">Optional</span>
        <input
          autoComplete="organization"
          className={inputClassName}
          maxLength={120}
          name="company"
        />
      </label>
      <label className={labelClassName}>
        Phone <span className="font-normal text-muted-foreground">Optional</span>
        <input
          autoComplete="tel"
          className={inputClassName}
          maxLength={40}
          name="phone"
          type="tel"
        />
      </label>
      <label className={labelClassName}>
        Component or part
        <input required className={inputClassName} maxLength={160} name="component" />
      </label>
      <label className={labelClassName}>
        Quantity <span className="font-normal text-muted-foreground">Optional</span>
        <input className={inputClassName} maxLength={80} name="quantity" />
      </label>
      <label className={labelClassName}>
        Material <span className="font-normal text-muted-foreground">Optional</span>
        <input className={inputClassName} maxLength={120} name="material" />
      </label>
      <label className={`${labelClassName} sm:col-span-2`}>
        Critical requirements or other details{" "}
        <span className="font-normal text-muted-foreground">Optional</span>
        <textarea
          className="min-h-32 w-full rounded-md border border-input bg-background px-3 py-2 text-base font-normal text-foreground placeholder:text-muted-foreground"
          maxLength={1200}
          name="requirements"
        />
      </label>
      <div className="sm:col-span-2">
        <Button type="submit" size="xl">
          Prepare email enquiry
        </Button>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          This prepares an email in your mail app; the website does not send or store these details.
          Attach drawings in your email if needed.
        </p>
      </div>
    </form>
  );
}

function Contact() {
  return (
    <>
      <PageHeader title="Talk to us about your component.">
        Get in touch about a product in the catalogue or a part for your own machine.
      </PageHeader>
      <section className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-semibold">{company.name}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{company.tagline}</p>
          <Button asChild variant="outline" size="xl" className="mt-7">
            <Link to="/products">Explore Products</Link>
          </Button>
        </div>
        <address className="not-italic">
          <dl className="grid border-t border-l border-border sm:grid-cols-2">
            {contactRows(contact).map((row, i) => {
              const Icon = ICONS[i] ?? MapPin;
              return (
                <div
                  key={row.label}
                  className="border-r border-b border-border bg-card p-5 transition-colors duration-200 hover:bg-accent md:p-6"
                >
                  <dt className="flex items-center gap-3 text-muted-foreground">
                    <Icon aria-hidden="true" className="size-5 text-signal" />
                    {row.label}
                  </dt>
                  <dd className="mt-4 font-display text-lg leading-relaxed font-medium break-words whitespace-pre-line">
                    {row.actions ? (
                      <div className="flex flex-col items-start gap-3 font-sans text-base font-semibold">
                        {row.actions.map((action) => (
                          <a
                            key={action.href}
                            href={action.href}
                            aria-label={`Call ${action.text}`}
                            className="text-signal hover:underline"
                          >
                            {action.text}
                          </a>
                        ))}
                      </div>
                    ) : (
                      row.text
                    )}
                    {row.href && (
                      <a
                        href={row.href}
                        {...(row.label === "Address" && { target: "_blank", rel: "noreferrer" })}
                        className="mt-4 flex items-center gap-2 font-sans text-sm font-semibold text-signal hover:underline"
                      >
                        {row.action}
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </address>
      </section>
      <section className="border-t border-border bg-card">
        <div className="shell grid gap-8 py-12 md:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Request a machining quote</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Share the part, quantity and any critical requirements. We’ll prepare an email draft
              for you to review and send.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
