import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import { Logo } from "./logo";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/capabilities", label: "Capabilities" },
  { to: "/quality", label: "Quality" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl transition-colors duration-300"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="shell flex h-20 items-center justify-between gap-6">
        <Link to="/" onClick={close} aria-label="Krupal Engineering, home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/", includeSearch: false }}
              className="border-b-2 border-transparent py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:border-signal data-[status=active]:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild size="lg" className="px-6">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </nav>
        <Button
          variant="ghost"
          className="size-11 lg:hidden [&_svg]:size-6"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="site-mobile-menu absolute inset-x-0 top-full h-[calc(100dvh_-_5rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <ul className="shell py-6">
            {[...NAV_LINKS, { to: "/contact", label: "Contact Us" } as const].map((link) => (
              <li key={link.to} className="border-b border-border">
                <Link
                  to={link.to}
                  onClick={close}
                  activeOptions={{ exact: link.to === "/", includeSearch: false }}
                  className="block py-4 font-display text-2xl font-medium data-[status=active]:text-signal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
