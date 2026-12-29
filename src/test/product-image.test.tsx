import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProductImage } from "@/components/site/product-image";

const photo = {
  id: "photo-1",
  storage_path: "product-1/photo.webp",
  is_main: true,
  sort_order: 0,
};

describe("product images", () => {
  it("shows a product-specific fallback when its photo cannot load", () => {
    render(<ProductImage photo={photo} alt="Filling pump" />);

    fireEvent.error(screen.getByRole("img", { name: "Filling pump" }));

    expect(screen.getByText("Product photo unavailable.")).toBeInTheDocument();
  });
});
