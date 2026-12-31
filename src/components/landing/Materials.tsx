import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, Filter } from "lucide-react"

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

const ITEMS_PER_PAGE = 3

export const Materials = ({
  products,
  loading,
  error,
  onAdd,
  onDetails,
}: MaterialsProps) => {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)

  const individualProducts = products.filter(
    (product) => product.id !== 6,
  )

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          individualProducts
            .map((product) => product.category)
            .filter((category) => category.trim() !== ""),
        ),
      ).sort((a, b) => a.localeCompare(b, "pt-BR")),
    [individualProducts],
  )

  const filteredProducts = individualProducts.filter(
    (product) =>
      selectedCategory === "all" ||
      product.category === selectedCategory,
  )

  const totalPages = Math.ceil(
    filteredProducts.length / ITEMS_PER_PAGE,
  )

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  )

  const handleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setSelectedCategory(event.target.value)
    setCurrentPage(1)
  }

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

        {!loading && !error && individualProducts.length > 0 && (
          <div className="mb-6 mt-9 flex items-end justify-between gap-4">
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-center gap-2 text-[10px] text-gray-500">
                <span className="font-semibold text-[#172b4d]">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1
                    ? "material disponível"
                    : "materiais disponíveis"}
                </span>
                <span className="text-[#b99a62]">/</span>
                <span>Explore nossos conteúdos</span>
              </div>

              <div className="flex items-center gap-2 border border-gray-200 bg-white px-3 py-2">
                <Filter
                  size={15}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#172b4d]"
                />

                <label
                  htmlFor="material-category"
                  className="whitespace-nowrap text-xs text-gray-500"
                >
                  Filtrar por
                </label>

                <select
                  id="material-category"
                  value={selectedCategory}
                  onChange={handleCategoryChange}
                  className="min-w-0 cursor-pointer border-0 bg-transparent text-xs text-[#172b4d] outline-none"
                >
                  <option value="all">Todas as categorias</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {totalPages > 1 && (
              <nav
                className="flex items-center gap-2"
                aria-label="Paginação dos materiais"
              >
                <button
                  type="button"
                  disabled={currentPage === 1}
                  aria-label="Página anterior"
                  onClick={() => setCurrentPage((page) => page - 1)}
                  className="flex h-9 w-9 items-center justify-center border border-gray-200 bg-white text-[#172b4d] transition-colors hover:border-[#b99a62] hover:text-[#a17e43] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex items-center gap-1.5">
                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1,
                  ).map((page) => (
                    <button
                      type="button"
                      key={page}
                      aria-current={currentPage === page ? "page" : undefined}
                      onClick={() => setCurrentPage(page)}
                      className={`flex h-9 w-9 items-center justify-center border text-xs transition-colors ${
                        currentPage === page
                          ? "border-[#172b4d] bg-[#172b4d] text-white"
                          : "border-gray-200 bg-white text-[#172b4d] hover:border-[#b99a62]"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  aria-label="Próxima página"
                  onClick={() => setCurrentPage((page) => page + 1)}
                  className="flex h-9 w-9 items-center justify-center border border-gray-200 bg-white text-[#172b4d] transition-colors hover:border-[#b99a62] hover:text-[#a17e43] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight size={18} />
                </button>
              </nav>
            )}
          </div>
        )}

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
          <>
            {paginatedProducts.length > 0 ? (
              <div className="products-grid">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    product={product}
                    onAdd={onAdd}
                    onDetails={onDetails}
                    key={product.id}
                  />
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-gray-500">
                Nenhum material encontrado nesta categoria.
              </p>
            )}
          </>
        )}

        <p className="catalog-note">
          Materiais digitais disponíveis para aquisição.
        </p>
      </div>
    </section>
  )
}
