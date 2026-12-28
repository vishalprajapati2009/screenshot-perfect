import { createFileRoute } from "@tanstack/react-router";

import { ContactCta, PageHeader } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/quality")({
  head: () =>
    seo(
      "Quality | Krupal Engineering",
      "Our commitment to accuracy, fit and consistency in precision-machined components.",
    ),
  component: Quality,
});

const PRINCIPLES = [
  [
    "Clear requirements",
    "Good parts begin with a clear brief. Drawings, samples and details of the application help define what matters most.",
  ],
  [
    "Attention to critical features",
    "Not every surface does the same work. Features that locate, seal or guide deserve the closest attention.",
  ],
  [
    "Consistency",
    "A replacement should fit like the part before it. Repeatability is as important as accuracy on a single component.",
  ],
  [
    "Fit in the assembly",
    "A dimension has meaning in relation to the parts around it. We think about the component in its working position.",
  ],
] as const;

function Quality() {
  return (
    <>
      <PageHeader title="Quality you can measure in the fit.">
        Our commitment is to components that suit the drawing, the assembly and the work they are
        meant to do.
      </PageHeader>
      <section className="shell grid gap-x-20 py-20 md:grid-cols-2 md:py-28">
        {PRINCIPLES.map(([title, text]) => (
          <div key={title} className="border-t border-border py-10 md:min-h-64">
            <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>
      <section className="bg-steel text-steel-foreground">
        <div className="shell py-20 md:py-28">
          <h2 className="text-3xl font-semibold md:text-5xl">Help us get the details right</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel-muted">
            When you contact us, it helps to have these ready.
          </p>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {[
              "A drawing, sample or photograph of the part",
              "The machine or assembly it belongs to",
              "The dimensions that matter most",
              "The material and quantity you need",
            ].map((item) => (
              <li key={item} className="border-t border-steel-line py-6 text-lg font-semibold">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
