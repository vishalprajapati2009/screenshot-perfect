import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo(
      "Privacy Policy | Krupal Engineering",
      "How the Krupal Engineering website handles information.",
    ),
  component: Privacy,
});

const SECTIONS = [
  [
    "Information you give us",
    "This website has no enquiry form or visitor accounts. If you choose to call or email us, we receive the information you share and use it to respond to you.",
  ],
  [
    "Technical information",
    "Like most websites, our hosting service may process technical details such as your IP address, browser type and the pages requested. This is needed to deliver the website and keep it secure.",
  ],
  [
    "Browser storage",
    "The public pages do not set advertising cookies. When an administrator signs in, the browser stores what is needed to keep them signed in.",
  ],
  [
    "Administrator sign-in",
    "Administrators sign in with an email address and password. We store their email address and account identifier to control access to the product catalogue.",
  ],
  [
    "Other services",
    "Fonts on this website are loaded from Google Fonts, which receives your browser’s request. If a Google Maps link is available and you open it, Google’s own privacy policy applies.",
  ],
  [
    "Changes to this policy",
    "We may update this page when the website or our practices change. The current version is always published here.",
  ],
] as const;

function Privacy() {
  return (
    <>
      <PageHeader title="Privacy Policy">
        What this website collects, why it is needed, and how to ask us about it.
      </PageHeader>
      <div className="shell py-20 md:py-28">
        <div className="max-w-3xl space-y-12">
          {SECTIONS.map(([title, text]) => (
            <section key={title}>
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text}</p>
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-semibold">Questions</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              For questions about your information, use the details on our{" "}
              <Link to="/contact" className="text-signal underline underline-offset-4">
                Contact Us
              </Link>{" "}
              page.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
