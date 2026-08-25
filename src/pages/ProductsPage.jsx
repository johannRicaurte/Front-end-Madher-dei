import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Layout from '../components/web_site/Layout'
import ProductCard from '../components/web_site/products/ProductCard'
import CategorySidebar from '../components/web_site/products/CategorySidebar'
import { fetchProducts } from '../services/products'
import { searchParamsToFilters } from '../services/catalogFilters'
import { productosMenu } from '../assets/js/menuData'
import '../styles/product-section.css'
import '../styles/products-page.css'

const PAGE_SIZE = 12

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(
    () => searchParamsToFilters(searchParams),
    [searchParams],
  )
  const [products, setProducts] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const page = filters.page
  const title =
    filters.label ||
    filters.categoriaNombre ||
    filters.search ||
    'Productos'

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchProducts({
          page,
          pageSize: PAGE_SIZE,
          search: filters.search,
          keywords: filters.keywords,
          categoriaNombre: filters.categoriaNombre,
          marcaNombre: filters.marcaNombre,
          tipoProducto: filters.tipoProducto,
          ordering: 'nombre',
          signal: controller.signal,
        })
        if (cancelled) return
        setProducts(data.products)
        setCount(data.count)
      } catch (err) {
        if (cancelled || err?.name === 'AbortError') return
        setError(err?.message || 'No se pudieron cargar los productos')
        setProducts([])
        setCount(0)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [
    page,
    filters.search,
    filters.keywords,
    filters.categoriaNombre,
    filters.marcaNombre,
    filters.tipoProducto,
  ])

  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE))

  const goPage = (next) => {
    const params = new URLSearchParams(searchParams)
    if (next <= 1) params.delete('page')
    else params.set('page', String(next))
    setSearchParams(params, { replace: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Layout>
      <section className="products-page">
        <div className="products-page__layout">
          <CategorySidebar items={productosMenu} activeLabel={filters.label} />

          <div className="products-page__inner">
            <div className="products-page__header">
              <p className="products-page__breadcrumb">
                <Link to="/">Inicio</Link>
                <span> / </span>
                <span>{title}</span>
              </p>
              <h1 className="products-page__title">{title}</h1>
              <p className="products-page__meta">
                {loading ? 'Cargando…' : `${count.toLocaleString('es-CO')} resultados`}
              </p>
            </div>

            {error && (
              <p className="product-section__status" role="alert">
                {error}
              </p>
            )}

            {!loading && !error && products.length === 0 && (
              <p className="product-section__status">
                No hay productos para este filtro.
              </p>
            )}

            <ul className="product-section__grid products-page__grid">
              {products.map((product) => (
                <li key={product.id} className="product-section__item">
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    imageAlt={product.imageAlt}
                    subtitle={product.subtitle}
                    tag={product.tag}
                  />
                </li>
              ))}
            </ul>

            {totalPages > 1 && (
              <div className="products-page__pager">
                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() => goPage(Math.max(1, page - 1))}
                >
                  Anterior
                </button>
                <span>
                  Página {page} de {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages || loading}
                  onClick={() => goPage(Math.min(totalPages, page + 1))}
                >
                  Siguiente
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  )
}
