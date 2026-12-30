import { ProductCard } from "@/components/shop/ProductCard"
import { SectionHeading } from "@/components/landing/SectionHeading"
import { products, type Product } from "@/lib/shop"

type MaterialsProps = {
  onAdd: (product: Product) => void
  onDetails: (product: Product) => void
}

export const Materials = ({ onAdd, onDetails }: MaterialsProps) => {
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
        <p className="catalog-note">
          Produtos e valores ilustrativos. O catálogo definitivo será
          disponibilizado pelo profissional.
        </p>
      </div>
    </section>
  )
}
