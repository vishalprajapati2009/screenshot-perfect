import { createFileRoute, Link } from "@tanstack/react-router";

import { Drawing } from "@/components/site/drawing";
import { ContactCta, PageHeader } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "About Us | Krupal Engineering",
      "Krupal Engineering provides CNC and VMC machining for pharmaceutical, labeling and specialised industrial equipment.",
    ),
  component: About,
});

const APPROACH = [
  [
    "Start with the application",
    "We look at where a component sits, what it connects to and what it needs to do.",
  ],
  [
    "Machine for the assembly",
    "Mating faces, bores and fixing points are considered together, because that is how the part will be used.",
  ],
  [
    "Keep the conversation clear",
    "Drawings, samples and practical questions help us agree on the right part before work begins.",
  ],
] as const;

function About() {
  return (
    <>
      <PageHeader title="Engineering focused on the component.">
        Krupal Engineering provides advanced CNC and VMC machining solutions for specialised
        industrial applications.
      </PageHeader>
      <section className="shell grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2 lg:gap-24">
        <div className="overflow-hidden border border-border bg-ink">
          <Drawing className="w-full translate-x-1/4 scale-125" />
        </div>
        <div>
          <h2 className="text-3xl leading-tight font-semibold md:text-4xl">
            Parts that belong to working machines
          </h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Our catalogue covers liquid filling pumps and nozzles, volume blocks and flanges,
              labeling machine assemblies, and other precision components.
            </p>
            <p>
              Each has a specific place in a larger machine. That is why we begin with the
              application rather than the part alone.
            </p>
          </div>
          <Button asChild size="xl" className="mt-9">
            <Link to="/products">Explore Products</Link>
          </Button>
        </div>
      </section>
      <section className="bg-steel text-steel-foreground">
        <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <h2 className="text-3xl leading-tight font-semibold md:text-5xl">How we approach work</h2>
          <div className="divide-y divide-steel-line border-y border-steel-line">
            {APPROACH.map(([title, text]) => (
              <div key={title} className="py-8">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-steel-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
