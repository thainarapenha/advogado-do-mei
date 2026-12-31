import { describe, expect, it } from "vitest"

import { addItem, cartTotal, removeItem } from "@/lib/shop"
import type { CartItem, Product } from "@/types/catalog"

const products: Record<number, Product> = {
  1: {
    id: 1,
    name: "Documento 1",
    slug: "documento-1",
    category: "Documentos",
    description: "Documento individual",
    price: 10,
    cover: "book",
    format: "Digital",
    bundleComponentIds: [],
  },
  4: {
    id: 4,
    name: "Documento 4",
    slug: "documento-4",
    category: "Documentos",
    description: "Documento individual",
    price: 20,
    cover: "spreadsheet",
    format: "Digital",
    bundleComponentIds: [],
  },
  5: {
    id: 5,
    name: "Documento 5",
    slug: "documento-5",
    category: "Documentos",
    description: "Documento individual",
    price: 30,
    cover: "spreadsheet",
    format: "Digital",
    bundleComponentIds: [],
  },
  6: {
    id: 6,
    name: "Kit de Documentos para MEI",
    slug: "kit-documentos-mei",
    category: "Kits",
    description: "Kit completo",
    price: 50,
    cover: "combo",
    format: "Digital",
    bundleComponentIds: [1, 4, 5],
  },
  7: {
    id: 7,
    name: "Produto independente",
    slug: "produto-independente",
    category: "Outros",
    description: "Sem relação com o kit",
    price: 15,
    cover: "book",
    format: "Digital",
    bundleComponentIds: [],
  },
}

const cart = (...productIds: number[]): CartItem[] =>
  productIds.map((productId) => ({ productId }))

const product = (productId: number): Product => {
  const result = products[productId]
  if (!result) throw new Error(`Produto de teste ${productId} não encontrado`)
  return result
}

describe("cart business rules", () => {
  it("adds a product without duplicating it", () => {
    const first = addItem([], product(1))
    const duplicate = addItem(first.items, product(1))

    expect(first.items).toEqual(cart(1))
    expect(duplicate.items).toEqual(cart(1))
    expect(duplicate.error).toBe("Este produto já está no carrinho.")
  })

  it("does not add the kit when one of its components is already in the cart", () => {
    const result = addItem(cart(1), product(6))

    expect(result.items).toEqual(cart(1))
    expect(result.error).toContain("kit não pode ser comprado")
  })

  it("does not add a component when the kit is already in the cart", () => {
    const result = addItem(cart(6), product(4))

    expect(result.items).toEqual(cart(6))
    expect(result.error).toContain("incluído no kit")
  })

  it("allows unrelated products alongside the kit or its components", () => {
    expect(addItem(cart(6), product(7)).items).toEqual(cart(6, 7))
    expect(addItem(cart(1), product(7)).items).toEqual(cart(1, 7))
  })

  it("removes one product and calculates the total from loaded products", () => {
    const items = removeItem(cart(1, 7), 1)

    expect(items).toEqual(cart(7))
    expect(cartTotal(items, products)).toBe(15)
  })
})
