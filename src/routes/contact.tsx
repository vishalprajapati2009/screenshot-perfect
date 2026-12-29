import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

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
    </>
  );
}
