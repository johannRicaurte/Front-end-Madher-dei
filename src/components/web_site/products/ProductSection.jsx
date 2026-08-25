import ProductCard from './ProductCard'
import '../../../styles/product-section.css'

export default function ProductSection({ title, products }) {
  return (
    <section className="product-section" aria-labelledby={`section-${title}`}>
      <div className="product-section__inner">
        <h2 id={`section-${title}`} className="product-section__title">
          {title}
        </h2>

        <ul className="product-section__grid">
          {products.map((product) => (
            <li key={product.id} className="product-section__item">
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                imageAlt={product.imageAlt}
                subtitle={product.subtitle}
                discount={product.discount}
                tag={product.tag}
                onAdd={product.onAdd}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
