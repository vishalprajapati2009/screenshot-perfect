import { Link } from "@tanstack/react-router";

import { company, contact, contactRows } from "@/lib/company";

import { Logo } from "./logo";
import { NAV_LINKS } from "./site-header";

const linkClass = "text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-ink">
      <div className="shell grid gap-8 py-12 md:grid-cols-[1.4fr_0.7fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            {company.positioning}
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base font-semibold tracking-normal">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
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
          <dl className="mt-4 space-y-2 text-sm">
            {contactRows(contact).map((row) => (
              <div key={row.label}>
                <dt className="sr-only">{row.label}</dt>
                <dd className="break-words text-muted-foreground">
                  {row.actions ? (
                    <div className="flex flex-col items-start gap-1">
                      {row.actions.map((action) => (
                        <a
                          key={action.href}
                          href={action.href}
                          aria-label={`Call ${action.text}`}
                          className={linkClass}
                        >
                          {action.text}
                        </a>
                      ))}
                    </div>
                  ) : row.href ? (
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
