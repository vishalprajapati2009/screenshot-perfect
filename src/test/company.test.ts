import { describe, expect, it } from "vitest";

import { contact, contactRows } from "@/lib/company";

describe("contact rows", () => {
  it("omits business hours when they are not configured", () => {
    expect(contactRows(contact).some((row) => row.label === "Business hours")).toBe(false);
  });

  it("includes configured business hours", () => {
    expect(contactRows({ ...contact, hours: "9 AM - 5 PM" }).at(-1)).toEqual({
      label: "Business hours",
      text: "9 AM - 5 PM",
    });
  });
});
