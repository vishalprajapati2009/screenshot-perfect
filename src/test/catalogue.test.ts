import { describe, expect, it } from "vitest";

import { filterProducts, orderPhotos, relatedProducts, type Catalogue } from "@/lib/catalogue";
import { contactRows } from "@/lib/company";

const product = (id: string, name: string, category_id: string) => ({
  id,
  name,
  slug: id,
  description: "",
  category_id,
  is_featured: false,
  photos: [],
});
const catalogue: Catalogue = {
  categories: [
    { id: "a", name: "Pharmaceutical Products", slug: "pharma", description: "" },
    { id: "b", name: "Labeling Machine Components", slug: "labeling", description: "" },
  ],
  products: [
    product("1", "Filling Nozzle", "a"),
    product("2", "Liquid Filling Pump", "a"),
    product("3", "Support Assembly – Type 1", "b"),
  ],
};
const ids = (list: { id: string }[]) => list.map((p) => p.id);

describe("product catalogue", () => {
  it("filters by category and search together", () => {
    expect(ids(filterProducts(catalogue, { category: "pharma" }))).toEqual(["1", "2"]);
    expect(ids(filterProducts(catalogue, { q: "NOZZLE filling" }))).toEqual(["1"]);
    expect(filterProducts(catalogue, { q: "nozzle", category: "labeling" })).toEqual([]);
  });

  it("relates products from the same category only, without the current one", () => {
    expect(ids(relatedProducts(catalogue.products, catalogue.products[0]!))).toEqual(["2"]);
  });

  it("puts the chosen main photograph first", () => {
    const photo = (id: string, sort_order: number, is_main: boolean) => ({
      id,
      sort_order,
      is_main,
    });
    expect(
      ids(orderPhotos([photo("x", 1, false), photo("y", 3, true), photo("z", 2, false)])),
    ).toEqual(["y", "x", "z"]);
  });
});

describe("contact details", () => {
  it("links only the details that are configured", () => {
    const none = { address: null, phone: null, email: null, hours: null };
    expect(contactRows(none).some((row) => row.href)).toBe(false);
    expect(contactRows({ ...none, phone: "+00 (000) 11" })[1]?.href).toBe("tel:+0000011");
  });

  it("adds a separate call link for each configured phone number", () => {
    const phone = contactRows({
      address: null,
      phone: "9825763381, 7567836897",
      email: null,
      hours: null,
    })[1];

    expect(phone?.actions).toEqual([
      { text: "9825763381", href: "tel:9825763381" },
      { text: "7567836897", href: "tel:7567836897" },
    ]);
  });
});
