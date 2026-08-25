import { Link, useParams } from 'react-router-dom'
import Layout from '../components/web_site/Layout'
import ProductDetail from '../components/web_site/products/ProductDetail'
import useProductDetail from '../hooks/useProductDetail'
import '../styles/product-section.css'
import '../styles/product-detail.css'

export default function ProductDetailPage() {
  const { productId } = useParams()
  const { product, loading, error } = useProductDetail(productId)

  return (
    <Layout>
      <div className="product-detail-page">
        {loading && (
          <p className="product-section__status">Cargando producto…</p>
        )}
        {!loading && error && (
          <p className="product-section__status" role="alert">
            {error} <Link to="/productos">Volver al catálogo</Link>
          </p>
        )}
        {!loading && product && <ProductDetail product={product} />}
      </div>
    </Layout>
  )
}
