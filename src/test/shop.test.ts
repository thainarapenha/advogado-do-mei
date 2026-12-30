import { describe, expect, it } from "vitest";
import { addItem, cartTotal, setQuantity } from "@/lib/shop";
describe("Demonstration cart", () => {
  it("adds a product with quantity one", () => {
    expect(addItem([], "guia")).toEqual([{ id: "guia", quantity: 1 }]);
  });
  it("increases the quantity of a repeated product", () => {
    expect(addItem([{ id: "guia", quantity: 1 }], "guia")).toEqual([
      { id: "guia", quantity: 2 },
    ]);
  });
  it("updates subtotal from quantities and product prices", () => {
    expect(
      cartTotal([
        { id: "guia", quantity: 2 },
        { id: "planilha", quantity: 1 },
      ]),
    ).toBeCloseTo(209.7, 2);
  });
  it("allows changing quantity", () => {
    expect(setQuantity([{ id: "guia", quantity: 1 }], "guia", 3)).toEqual([
      { id: "guia", quantity: 3 },
    ]);
  });
  it("removes items when their quantity reaches zero", () => {
    expect(setQuantity([{ id: "guia", quantity: 1 }], "guia", 0)).toEqual([]);
  });
  it("shows zero total for an empty cart", () => {
    expect(cartTotal([])).toBe(0);
  });
});
