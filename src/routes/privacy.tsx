import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo(
      "Privacy Policy | Krupal Engineering",
      "How the Krupal Engineering website handles visitor and administrator information.",
    ),
  component: Privacy,
});

const externalLinkClass = "text-signal underline underline-offset-4";

const SECTIONS: { title: string; content: ReactNode }[] = [
  {
    title: "Information you provide",
    content:
      "The public website does not have visitor accounts. The contact-page enquiry form prepares an email draft in your mail app; the website does not send or store the form fields. If you choose to send the email, Krupal Engineering and your email provider receive the information you included so your enquiry can be answered.",
  },
  {
    title: "Information processed when you visit",
    content:
      "Our hosting platform may process technical request details, such as your IP address, browser information, requested pages, timestamps and diagnostic or security logs, to deliver and protect the website. The website does not create a separate visitor profile.",
  },
  {
    title: "Product catalogue and photographs",
    content:
      "The catalogue and published product photographs are served using Supabase. Public requests use signed-out access, so visitors can only receive content made public by the catalogue access rules. These requests may be processed by Supabase and the hosting platform as part of delivering the site.",
  },
  {
    title: "Administrator sign-in",
    content:
      "Administrators sign in with an email address and password through Supabase Auth. Supabase handles authentication; the application uses the signed-in account details to check administrator access. The sign-in session is kept in browser storage so an administrator can stay signed in. Passwords are not stored in the product catalogue.",
  },
  {
    title: "Cookies, storage and analytics",
    content:
      "The public pages do not use advertising or analytics tracking. They do not need a visitor sign-in. Browser storage is used for the administrator authentication session; signing out ends that session.",
  },
  {
    title: "Third-party services",
    content: (
      <>
        Google Fonts is loaded from Google, so your browser makes requests to Google to display site
        fonts. The contact page can open Google Maps if you choose its map link. Supabase provides
        the catalogue, photograph delivery and administrator authentication. These providers process
        information under their own practices; see{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noreferrer"
          className={externalLinkClass}
        >
          Google’s Privacy Policy
        </a>{" "}
        and{" "}
        <a
          href="https://supabase.com/privacy"
          target="_blank"
          rel="noreferrer"
          className={externalLinkClass}
        >
          Supabase’s Privacy Policy
        </a>
        .
      </>
    ),
  },
  {
    title: "Retention and questions",
    content: (
      <>
        The website does not set a separate retention period for hosting logs or Supabase records;
        those depend on the relevant service and project settings. For questions or requests about
        information you have shared with us, contact Krupal Engineering using the details on our{" "}
        <Link to="/contact" className={externalLinkClass}>
          Contact Us
        </Link>{" "}
        page.
      </>
    ),
  },
];

function Privacy() {
  return (
    <>
      <PageHeader title="Privacy Policy">
        What information this website handles, why it is needed, and how to contact us with a
        question.
      </PageHeader>
      <div className="shell py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="mb-8 text-sm text-muted-foreground">Last updated: December 29, 2026</p>
          <div className="space-y-8">
            {SECTIONS.map(({ title, content }) => (
              <section key={title}>
                <h2 className="text-2xl font-semibold">{title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{content}</p>
              </section>
            ))}
            <section>
              <h2 className="text-2xl font-semibold">Policy updates</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                We will update this page if the website’s information practices change. Please check
                this page for the current version.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
