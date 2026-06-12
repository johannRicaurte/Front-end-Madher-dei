import '../../../styles/product-section.css'

function formatPrice(value) {
  if (typeof value === 'number') {
    return `$${value.toLocaleString('es-CO')}`
  }
  return value
}

export default function ProductCard({
  name,
  price,
  image,
  imageAlt,
  subtitle,
  discount,
  tag,
  onAdd,
}) {
  return (
    <article className="product-card">
      <div className="product-card__media">
        {image ? (
          <img
            src={image}
            alt={imageAlt || name}
            className="product-card__image"
            loading="lazy"
            draggable="false"
          />
        ) : (
          <div className="product-card__placeholder" aria-hidden="true" />
        )}

        {discount != null && discount > 0 && (
          <span className="product-card__discount" aria-label={`${discount}% de descuento`}>
            {discount}%
          </span>
        )}

        {tag && <span className="product-card__tag">{tag}</span>}
      </div>

      <div className="product-card__info">
        {subtitle && <p className="product-card__subtitle">{subtitle}</p>}
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__price">{formatPrice(price)}</p>
        <button type="button" className="product-card__btn" onClick={onAdd}>
          Agregar
        </button>
      </div>
    </article>
  )
}
