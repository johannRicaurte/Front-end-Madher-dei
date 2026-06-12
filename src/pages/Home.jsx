import Layout from '../components/web_site/Layout'
import HeroCarousel from '../components/web_site/hero/HeroCarousel'
import MedicalAttention from '../components/web_site/medical/MedicalAttention'
import ProductSection from '../components/web_site/products/ProductSection'
import BrandCarousel from '../components/web_site/brands/BrandCarousel'
import { brands } from '../assets/js/brandsData'
import { discountProducts, recommendedProducts } from '../assets/js/homeProducts'

export default function Home() {
  return (
    <Layout>
      <HeroCarousel />
      <MedicalAttention />
      <ProductSection title="Recomendados" products={recommendedProducts} />
      <ProductSection title="Descuentos" products={discountProducts} />
      <BrandCarousel brands={brands} />
    </Layout>
  )
}
