import { Link } from "@tanstack/react-router";

import { company, contact, contactRows } from "@/lib/company";

import { Logo } from "./logo";
import { NAV_LINKS } from "./site-header";

const linkClass = "text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-ink">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_0.7fr_1fr] lg:gap-20 lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            {company.positioning}
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base font-semibold tracking-normal">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-semibold tracking-normal">
            <Link to="/contact">Contact</Link>
          </h2>
          <dl className="mt-5 space-y-3 text-sm">
            {contactRows(contact).map((row) => (
              <div key={row.label}>
                <dt className="sr-only">{row.label}</dt>
                <dd className="break-words text-muted-foreground">
                  {row.href ? (
                    <a href={row.href} className={linkClass}>
                      {row.text}
                    </a>
                  ) : (
                    row.text
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-sm text-muted-foreground">
          <p>© Krupal Engineering. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link to="/admin" className={linkClass}>
              Administrator
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
