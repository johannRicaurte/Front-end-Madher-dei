import Layout from '../components/web_site/Layout'
import HeroCarousel from '../components/web_site/hero/HeroCarousel'
import MedicalAttention from '../components/web_site/medical/MedicalAttention'
import ProductSection from '../components/web_site/products/ProductSection'
import BrandCarousel from '../components/web_site/brands/BrandCarousel'
import { brands } from '../assets/js/brandsData'
import useHomeProducts from '../hooks/useHomeProducts'

export default function Home() {
  const { recommended, discounts, loading, error } = useHomeProducts()

  return (
    <Layout>
      <HeroCarousel />
      <MedicalAttention />

      {error && (
        <p className="product-section__status" role="alert">
          {error}
        </p>
      )}

      {loading && !error && (
        <p className="product-section__status">Cargando productos…</p>
      )}

      {!loading && !error && recommended.length > 0 && (
        <ProductSection title="Recomendados" products={recommended} />
      )}

      {!loading && !error && discounts.length > 0 && (
        <ProductSection title="Descuentos" products={discounts} />
      )}

      <BrandCarousel brands={brands} />
    </Layout>
  )
}
