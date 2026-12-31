import { ProductCard } from "@/components/shop/ProductCard"
import { SectionHeading } from "@/components/landing/SectionHeading"
import type { Product } from "@/lib/shop"

type MaterialsProps = {
  products: Product[]
  loading: boolean
  error: boolean
  onAdd: (product: Product) => void
  onDetails: (product: Product) => void
}

export const Materials = ({
  products,
  loading,
  error,
  onAdd,
  onDetails,
}: MaterialsProps) => {
  const individualProducts = products.filter(
    (product) => product.id !== 6,
  )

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

        {!loading && !error && individualProducts.length === 0 && (
          <p>Nenhum material disponível no momento.</p>
        )}

        {!loading && !error && individualProducts.length > 0 && (
          <div className="products-grid">
            {individualProducts.map((product) => (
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