import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="page-header border-b border-border bg-ink">
      <div className="shell grid gap-5 py-12 md:gap-6 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
        <h1 className="text-4xl leading-[1.08] font-semibold md:text-6xl">{title}</h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section className="border-t border-border">
      <div className="shell flex flex-col items-start justify-between gap-8 py-12 md:py-16 lg:flex-row lg:items-center">
        <div>
          <h2 className="max-w-3xl text-3xl leading-tight font-semibold md:text-5xl">
            Have a component in mind? Let’s talk about it.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Tell us about the part, the machine it belongs to and how it will be used.
          </p>
        </div>
        <Button asChild size="xl">
          <Link to="/contact">Contact Us</Link>
        </Button>
      </div>
    </section>
  );
}

export function Loading({ label = "Loading products" }: { label?: string }) {
  return (
    <div role="status" className="shell grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((i) => (
        <div key={i} className="aspect-[4/3] animate-pulse bg-card" />
      ))}
    </div>
  );
}

export function LoadError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);
  return (
    <section role="alert" className="shell py-16">
      <h1 className="text-3xl font-semibold">The catalogue didn’t load</h1>
      <p className="mt-3 text-muted-foreground">Please check your connection and try again.</p>
      <Button
        size="xl"
        className="mt-6"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="shell py-16">
      <h1 className="text-3xl font-semibold md:text-5xl">We couldn’t find that product</h1>
      <p className="mt-3 text-muted-foreground">It may have been renamed or removed.</p>
      <Button asChild size="xl" className="mt-6">
        <Link to="/products">View all products</Link>
      </Button>
    </section>
  );
}
