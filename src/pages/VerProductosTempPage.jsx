/**
 * TEMPORAL — eliminar cuando exista el catálogo definitivo.
 * Vista: header completo (Layout/Navbar) + grilla de productos del backend.
 */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/web_site/Layout'
import ProductCard from '../components/web_site/products/ProductCard'
import { fetchProducts } from '../services/products'
import '../styles/product-section.css'
import '../styles/products-page.css'

export default function VerProductosTempPage() {
  const [products, setProducts] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [soloConImagen, setSoloConImagen] = useState(true)

  useEffect(() => {
    setPage(1)
  }, [soloConImagen])

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchProducts({
          page,
          pageSize: 12,
          conImagen: soloConImagen ? true : null,
          nombreMinLen: 8,
          ordering: 'nombre',
        })
        if (cancelled) return
        setProducts(data.products)
        setCount(data.count)
      } catch (err) {
        if (cancelled) return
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
    }
  }, [page, soloConImagen])

  const totalPages = Math.max(1, Math.ceil(count / 12))

  return (
    <Layout>
      <section className="products-page">
        <div className="products-page__inner">
          <div className="products-page__temp-banner" role="status">
    
            {' '}
            <Link to="/">Volver al inicio</Link>
          </div>

          <div className="products-page__header">
            <p className="products-page__breadcrumb">
              <Link to="/">Inicio</Link>
              <span> / </span>
              <span>Ver productos</span>
            </p>
            <h1 className="products-page__title">Ver productos</h1>
            <p className="products-page__meta">
              {loading
                ? 'Cargando…'
                : `${count.toLocaleString('es-CO')} resultados`}
            </p>

            <label className="products-page__toggle">
              <input
                type="checkbox"
                checked={soloConImagen}
                onChange={(e) => setSoloConImagen(e.target.checked)}
              />
              Solo con imagen
            </label>
          </div>

          {error && (
            <p className="product-section__status" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && products.length === 0 && (
            <p className="product-section__status">
              No hay productos para mostrar.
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
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Anterior
              </button>
              <span>
                Página {page} de {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Siguiente
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
