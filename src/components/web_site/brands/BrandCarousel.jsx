import { useRef } from 'react'
import '../../../styles/brand-carousel.css'

function BrandTile({ brand }) {
  const content = brand.image ? (
    <img
      src={brand.image}
      alt={brand.name}
      className="brand-carousel__logo"
      loading="lazy"
      draggable="false"
    />
  ) : (
    <span className="brand-carousel__label">{brand.name}</span>
  )

  const tile = (
    <div className="brand-carousel__tile">
      <div className="brand-carousel__circle">{content}</div>
    </div>
  )

  if (brand.href) {
    return (
      <a href={brand.href} className="brand-carousel__link" aria-label={`Ver marca ${brand.name}`}>
        {tile}
      </a>
    )
  }

  return tile
}

export default function BrandCarousel({ brands }) {
  const viewportRef = useRef(null)
  const dragRef = useRef({ active: false, moved: false, startX: 0, scrollLeft: 0 })

  const handlePointerDown = (event) => {
    if (event.button !== 0) return

    const viewport = viewportRef.current
    if (!viewport) return

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: viewport.scrollLeft,
    }
    viewport.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return

    const viewport = viewportRef.current
    if (!viewport) return

    const delta = event.clientX - dragRef.current.startX
    if (Math.abs(delta) > 4) {
      dragRef.current.moved = true
    }

    viewport.scrollLeft = dragRef.current.scrollLeft - delta
  }

  const endDrag = (event) => {
    if (!dragRef.current.active) return

    dragRef.current.active = false
    viewportRef.current?.releasePointerCapture(event.pointerId)
  }

  const handleClickCapture = (event) => {
    if (!dragRef.current.moved) return

    event.preventDefault()
    event.stopPropagation()
    dragRef.current.moved = false
  }

  if (!brands.length) return null

  return (
    <section className="brand-carousel" aria-label="Marcas destacadas">
      <div className="brand-carousel__inner">
        <div
          ref={viewportRef}
          className="brand-carousel__viewport"
          tabIndex={0}
          role="region"
          aria-label="Desliza para ver más marcas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={handleClickCapture}
        >
          <div className="brand-carousel__track">
            {brands.map((brand) => (
              <BrandTile key={brand.id} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
