import { useEffect, useState } from "react"

import { ProductCard } from "@/components/shop/ProductCard"
import { SectionHeading } from "@/components/landing/SectionHeading"
import { getProducts, type Product as ApiProduct } from "@/services/productsService"
import type { Product } from "@/lib/shop"

type MaterialsProps = {
  onAdd: (product: Product) => void
  onDetails: (product: Product) => void
}

export const Materials = ({ onAdd, onDetails }: MaterialsProps) => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    getProducts()
      .then((data: ApiProduct[]) => {
        if (!active) return

        const formattedProducts: Product[] = data
          .filter((product) => product.is_active)
          .map((product) => ({
            id: String(product.id),
            name: product.title,
            category: product.product_type,
            description: product.description,
            price: Number(product.price),
            cover: product.image_url ?? "",
            format: "Digital",
          }))

        setProducts(formattedProducts)
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <section id="materiais" className="materials light-section">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="MATERIAIS DIGITAIS"
          title={
            <>
              Conhecimento que se transforma
              <br />
              em resultados.
            </>
          }
          description="Recursos pensados para acompanhar você na prática."
        />

        {loading && <p>Carregando materiais...</p>}

        {error && (
          <p role="alert">
            Não foi possível carregar os materiais. Tente novamente mais tarde.
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p>Nenhum material disponível no momento.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                product={product}
                onAdd={onAdd}
                onDetails={onDetails}
                key={product.id}
              />
            ))}
          </div>
        )}

        <p className="catalog-note">
          Materiais digitais disponíveis para aquisição.
        </p>
      </div>
    </section>
  )
}
