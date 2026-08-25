import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../../../styles/product-section.css'

function formatPrice(value) {
  if (typeof value === 'number') {
    return `$${value.toLocaleString('es-CO')}`
  }
  return value
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  imageAlt,
  subtitle,
  discount,
  tag,
  onAdd,
}) {
  const [broken, setBroken] = useState(false)
  const showImage = Boolean(image) && !broken
  const detailTo = id ? `/productos/${id}` : null

  const media = (
    <div className="product-card__media">
      {showImage ? (
        <img
          src={image}
          alt={imageAlt || name}
          className="product-card__image"
          loading="lazy"
          draggable="false"
          onError={() => setBroken(true)}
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
  )

  const copy = (
    <>
      {subtitle && <p className="product-card__subtitle">{subtitle}</p>}
      <h3 className="product-card__name">{name}</h3>
      <p className="product-card__price">{formatPrice(price)}</p>
    </>
  )

  return (
    <article className="product-card">
      {detailTo ? (
        <Link to={detailTo} className="product-card__media-link" aria-label={name}>
          {media}
        </Link>
      ) : (
        media
      )}

      <div className="product-card__info">
        {detailTo ? (
          <Link to={detailTo} className="product-card__copy">
            {copy}
          </Link>
        ) : (
          copy
        )}
        <button
          type="button"
          className="product-card__btn"
          onClick={(event) => {
            event.preventDefault()
            onAdd?.()
          }}
        >
          Agregar
        </button>
      </div>
    </article>
  )
}
