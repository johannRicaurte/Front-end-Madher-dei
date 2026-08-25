import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../../styles/product-detail.css'

function formatPrice(value) {
  if (typeof value === 'number') {
    return `$${value.toLocaleString('es-CO')}`
  }
  return value
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M15.5 19l-7-7 7-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z"
      />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
      />
    </svg>
  )
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18 18.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-9 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM20 8h-3V4H3v12h2.18A3 3 0 018 14c1.3 0 2.4.84 2.82 2H13c.42-1.16 1.52-2 2.82-2A3 3 0 0119 16h1V8z"
      />
    </svg>
  )
}

export default function ProductDetail({ product }) {
  const navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('ficha')
  const [broken, setBroken] = useState(false)
  const image = !broken ? product.image || product.images?.[0] : null
  const category = product.tag || 'Productos'

  return (
    <div className="product-detail">
      <div className="product-detail__crumbbar">
        <button
          type="button"
          className="product-detail__back"
          onClick={() => {
            if (window.history.length > 1) navigate(-1)
            else navigate('/productos')
          }}
          aria-label="Volver"
        >
          <BackIcon />
        </button>
        <nav className="product-detail__breadcrumb" aria-label="Ruta">
          <Link to="/">Home</Link>
          <span> / </span>
          <Link to={`/productos?categoria=${encodeURIComponent(category)}&titulo=${encodeURIComponent(category)}`}>
            {category}
          </Link>
          <span> / </span>
          <span>{product.name}</span>
        </nav>
      </div>

      <section className="product-detail__hero">
        <div className="product-detail__gallery">
          {image ? (
            <img
              src={image}
              alt={product.imageAlt || product.name}
              onError={() => setBroken(true)}
            />
          ) : (
            <div className="product-detail__placeholder" aria-hidden="true" />
          )}
        </div>

        <div className="product-detail__info">
          <p className="product-detail__category">{category}</p>
          <h1 className="product-detail__title">{product.name}</h1>
          <p className="product-detail__rating">
            <span className="product-detail__stars" aria-hidden="true">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </span>
            Sin reseñas aún
          </p>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          {product.description ? (
            <p className="product-detail__lead">{product.description}</p>
          ) : null}

          <div className="product-detail__ship">
            <p>
              <PinIcon />
              Disponible en la Droguería de Kennedy.
            </p>
            <p>
              <TruckIcon />
              ¡Pídelo y llega hoy!.
            </p>
          </div>

          <div className="product-detail__buy">
            <div className="product-detail__qty" role="group" aria-label="Cantidad">
              <button
                type="button"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                aria-label="Disminuir cantidad"
              >
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((n) => Math.min(99, n + 1))}
                aria-label="Aumentar cantidad"
              >
                +
              </button>
            </div>
            <button type="button" className="product-detail__add">
              Agregar al carrito
            </button>
          </div>
        </div>
      </section>

      <section className="product-detail__sheet">
        <div className="product-detail__tabs">
          <button
            type="button"
            className={tab === 'ficha' ? 'is-active' : ''}
            onClick={() => setTab('ficha')}
          >
            Ficha técnica
          </button>
          <button
            type="button"
            className={tab === 'uso' ? 'is-active' : ''}
            onClick={() => setTab('uso')}
          >
            Uso adecuado
          </button>
        </div>

        {tab === 'ficha' ? (
          <>
            <h2 className="product-detail__sheet-title">Ficha técnica</h2>
            {product.specs?.length ? (
              <table className="product-detail__table">
                <tbody>
                  {product.specs.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="product-detail__empty">
                Aún no hay ficha técnica para este producto.
              </p>
            )}
          </>
        ) : (
          <>
            <h2 className="product-detail__sheet-title">Uso adecuado</h2>
            <p className="product-detail__empty">
              {product.descriptionLong ||
                product.description ||
                'Consulta con el personal de la droguería las indicaciones de uso.'}
            </p>
          </>
        )}
      </section>
    </div>
  )
}
