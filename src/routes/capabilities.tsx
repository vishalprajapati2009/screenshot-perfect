import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ContactCta, Loading, LoadError, NotFound, PageHeader } from "@/components/site/sections";
import { catalogueQuery } from "@/lib/catalogue-queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/capabilities")({
  head: () =>
    seo(
      "CNC and VMC Machining Capabilities | Krupal Engineering",
      "CNC machining, VMC machining and specialised component manufacturing for industrial applications.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogueQuery),
  pendingComponent: Loading,
  errorComponent: LoadError,
  notFoundComponent: NotFound,
  component: Capabilities,
});

const Turned = () => (
  <svg viewBox="0 0 480 300" fill="none" aria-hidden="true" className="w-full stroke-steel">
    <path d="M70 80h90v-28h120v28h130v140H280v28H160v-28H70z" strokeWidth="2" />
    <path d="M160 80v140M280 80v140M70 122h340M70 178h340" opacity=".45" />
    <path d="M30 150h420" strokeDasharray="24 6 5 6" opacity=".6" />
    <path d="M160 32h120M160 24v16M280 24v16" className="stroke-signal" strokeWidth="2" />
  </svg>
);
const Milled = () => (
  <svg viewBox="0 0 480 300" fill="none" aria-hidden="true" className="w-full stroke-steel">
    <rect x="80" y="50" width="320" height="200" strokeWidth="2" />
    <rect x="150" y="95" width="180" height="110" rx="24" strokeWidth="2" />
    <rect x="162" y="107" width="156" height="86" rx="16" opacity=".45" />
    {[110, 370].flatMap((x) =>
      [80, 220].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="13" strokeWidth="1.5" />),
    )}
    <circle cx="240" cy="150" r="26" strokeWidth="2" className="stroke-signal" />
    <path d="M240 28v244M56 150h368" strokeDasharray="24 6 5 6" opacity=".6" />
  </svg>
);

function Capabilities() {
  const { data } = useSuspenseQuery(catalogueQuery);
  return (
    <>
      <PageHeader title="CNC and VMC machining for specialised parts.">
        The right process depends on the geometry. We match the machining approach to the shape and
        purpose of the component.
      </PageHeader>
      <div className="shell divide-y divide-border">
        <section className="grid items-center gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-24">
          <div className="bg-ink p-6 md:p-12">
            <Turned />
          </div>
          <div>
            <h2 className="text-3xl font-semibold md:text-5xl">CNC machining</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Programmed tool paths help keep a feature consistent from one part to the next. It
              suits components whose diameters, bores, shoulders and mating faces must work
              together.
            </p>
          </div>
        </section>
        <section className="grid items-center gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-24">
          <div className="lg:order-2 bg-ink p-6 md:p-12">
            <Milled />
          </div>
          <div>
            <h2 className="text-3xl font-semibold md:text-5xl">VMC machining</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Vertical machining is used for flat faces, pockets, slots and hole patterns. It suits
              blocks, flanges, holders and support parts where position matters as much as size.
            </p>
          </div>
        </section>
      </div>
      <section className="bg-steel text-steel-foreground">
        <div className="shell py-20 md:py-28">
          <h2 className="max-w-2xl text-3xl leading-tight font-semibold md:text-5xl">
            Where our components are used
          </h2>
          <ul className="mt-12 grid border-t border-l border-steel-line sm:grid-cols-2">
            {data.categories.map((category) => (
              <li key={category.id} className="border-r border-b border-steel-line">
                <Link
                  to="/products"
                  search={{ category: category.slug }}
                  className="group flex h-full flex-col p-7 transition-colors hover:bg-foreground md:p-10"
                >
                  <h3 className="text-xl font-semibold md:text-2xl">{category.name}</h3>
                  <p className="mt-3 mb-8 max-w-sm leading-relaxed text-steel-muted">
                    {category.description}
                  </p>
                  <ArrowRight className="mt-auto size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
