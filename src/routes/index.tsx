import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Drawing } from "@/components/site/drawing";
import { ProductCard } from "@/components/site/product-card";
import { PumpAssemblyScene } from "@/components/site/pump-assembly-scene";
import { ContactCta, Loading, LoadError, NotFound } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { catalogueQuery } from "@/lib/catalogue-queries";
import { company } from "@/lib/company";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Krupal Engineering Ahmedabad | CNC and VMC Machining",
      "CNC and VMC precision machining and specialised industrial machine components in Ahmedabad, India.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogueQuery),
  pendingComponent: Loading,
  errorComponent: LoadError,
  notFoundComponent: NotFound,
  component: Home,
});

function Home() {
  const { data } = useSuspenseQuery(catalogueQuery);
  const featured = data.products.filter((p) => p.is_featured).slice(0, 4);
  const categoryName = (id: string) => data.categories.find((c) => c.id === id)?.name ?? "";

  return (
    <>
      <section className="hero-section relative overflow-hidden bg-ink">
        <div className="hero-copy shell relative z-10 pt-8 pb-6 md:pt-16 md:pb-10 lg:flex lg:min-h-[32rem] lg:flex-col lg:justify-center lg:py-10">
          <div className="hero-copy-content lg:max-w-[50%]">
            <p className="font-display text-base font-medium text-signal md:text-lg">
              {company.tagline}
            </p>
            <h1 className="mt-4 max-w-3xl text-[2.25rem] leading-[1.03] font-semibold sm:text-6xl lg:text-6xl xl:text-7xl 2xl:text-[5.5rem]">
              Precision in Every Component.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {company.positioning} Based in Ahmedabad, India.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="xl">
                <Link to="/products">Explore Products</Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="hero-art relative isolate flex h-[min(22rem,80vw)] items-center justify-center overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[48%]">
          <PumpAssemblyScene className="relative z-10 mx-auto w-[min(23rem,96vw)] max-w-none sm:w-[min(36rem,48vw)] lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[min(40rem,48vw)] lg:-translate-x-1/2 lg:-translate-y-1/2" />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="shell grid gap-8 py-12 md:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <h2 className="text-3xl leading-[1.2] font-medium md:text-[2.75rem]">
            We machine components for equipment where fit, alignment and repeatability matter.
          </h2>
          <div className="lg:pt-3">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Krupal Engineering works with CNC and VMC machining to produce parts for liquid
              filling, labeling and other specialised industrial machines.
            </p>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 font-semibold hover:text-signal"
            >
              About Krupal Engineering
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card" aria-labelledby="categories">
        <div className="shell py-12 md:py-16">
          <h2 id="categories" className="text-3xl font-semibold md:text-5xl">
            Product categories
          </h2>
          <ul className="mt-8 border-t border-border">
            {data.categories.map((category) => (
              <li key={category.id} className="border-b border-border">
                <Link
                  to="/products"
                  search={{ category: category.slug }}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-5 lg:grid-cols-[1.2fr_1fr_auto]"
                >
                  <h3 className="text-xl font-medium transition-colors group-hover:text-signal md:text-2xl">
                    {category.name}
                  </h3>
                  <p className="col-start-1 text-muted-foreground lg:col-start-2">
                    {category.description}
                  </p>
                  <ArrowRight
                    aria-hidden="true"
                    className="col-start-2 row-span-2 row-start-1 size-6 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-signal lg:col-start-3 lg:row-span-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="border-t border-border" aria-labelledby="featured">
          <div className="shell py-12 md:py-16">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="featured" className="text-3xl font-semibold md:text-5xl">
                Featured products
              </h2>
              <Button asChild variant="outline" size="lg">
                <Link to="/products">View all products</Link>
              </Button>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {featured.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} categoryName={categoryName(product.category_id)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-steel text-steel-foreground">
        <div className="shell py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <h2 className="text-3xl leading-tight font-semibold md:text-5xl">
                Manufacturing capabilities
              </h2>
              <Link
                to="/capabilities"
                className="group mt-8 inline-flex items-center gap-2 font-semibold underline decoration-steel-line underline-offset-8 hover:decoration-steel-foreground"
              >
                See our capabilities
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="divide-y divide-steel-line border-y border-steel-line">
              {[
                ["CNC machining", "Computer-controlled machining for accurate, repeatable parts."],
                [
                  "VMC machining",
                  "Vertical machining for milled faces, pockets, bores and hole patterns.",
                ],
                [
                  "Specialised components",
                  "Parts and assemblies made around the machine they belong to.",
                ],
              ].map(([title, text]) => (
                <div key={title} className="grid gap-2 py-5 md:grid-cols-2 md:gap-8">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="leading-relaxed text-steel-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Drawing className="absolute top-1/2 -left-72 hidden w-[42rem] -translate-y-1/2 opacity-50 lg:block" />
        <div className="shell relative py-16 md:py-20 lg:pl-[36%]">
          <h2 className="text-3xl leading-tight font-semibold md:text-5xl">
            Quality starts with understanding the part.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A component is only right when it does its job in the assembly. We pay attention to the
            details that decide it: the features that locate, seal, align and move.
          </p>
          <Button asChild variant="outline" size="xl" className="mt-7">
            <Link to="/quality">Our quality commitment</Link>
          </Button>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
