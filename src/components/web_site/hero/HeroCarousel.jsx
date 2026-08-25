import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../../styles/hero-carousel.css'
import heroBabyCare from '../../../assets/images/hero-baby-care.png'

function Cloud({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 60" aria-hidden="true">
      <ellipse cx="35" cy="38" rx="28" ry="18" fill="white" opacity="0.95" />
      <ellipse cx="60" cy="32" rx="32" ry="22" fill="white" opacity="0.95" />
      <ellipse cx="88" cy="38" rx="26" ry="17" fill="white" opacity="0.95" />
      <ellipse cx="50" cy="22" rx="22" ry="16" fill="white" opacity="0.9" />
      <ellipse cx="72" cy="24" rx="20" ry="14" fill="white" opacity="0.9" />
    </svg>
  )
}

const SLIDES = [
  {
    id: 'baby-care',
    theme: 'baby',
    title: 'Todo lo que necesitas para el cuidado de tu bebé',
    // TEMPORAL: apunta a /ver-productos
    cta: { label: 'Ver productos', to: '/ver-productos' },
    image: heroBabyCare,
    imageAlt: 'Pañales Winny, fórmulas Similac, cremas y productos para bebé',
  },
  {
    id: 'medicines',
    theme: 'medicine',
    title: 'Medicamentos de confianza para toda la familia',
    cta: { label: 'Ver medicamentos', to: '/ver-productos' },
    image: null,
    imageAlt: '',
  },
  {
    id: 'delivery',
    theme: 'delivery',
    title: 'Domicilios rápidos en Bogotá D.C.',
    cta: { label: 'Pedir ahora', href: 'tel:3203718912' },
    image: null,
    imageAlt: '',
  },
]

const AUTOPLAY_MS = 6000

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const goTo = useCallback((index) => {
    setActiveIndex((index + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (isPaused) return undefined

    const timer = globalThis.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length)
    }, AUTOPLAY_MS)

    return () => globalThis.clearInterval(timer)
  }, [isPaused])

  return (
    <section
      className="hero-carousel"
      aria-label="Promociones destacadas"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false)
        }
      }}
    >
      <div className="hero-carousel__track">
        {SLIDES.map((slide, index) => (
          <article
            key={slide.id}
            className={`hero-slide hero-slide--${slide.theme}${index === activeIndex ? ' is-active' : ''}`}
            aria-hidden={index !== activeIndex}
          >
            <Cloud className="hero-slide__cloud hero-slide__cloud--1" />
            <Cloud className="hero-slide__cloud hero-slide__cloud--2" />
            <Cloud className="hero-slide__cloud hero-slide__cloud--3" />

            <div className="hero-slide__inner">
              <div className="hero-slide__visual">
                <div className="hero-slide__ring" aria-hidden="true" />
                <div className="hero-slide__podium" aria-hidden="true" />

                {slide.image ? (
                  <div className="hero-slide__image-wrap">
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      className="hero-slide__image"
                      draggable="false"
                    />
                  </div>
                ) : (
                  <div className={`hero-slide__illustration hero-slide__illustration--${slide.theme}`} aria-hidden="true">
                    {slide.theme === 'medicine' && (
                      <>
                        <span className="hero-slide__icon hero-slide__icon--pill" />
                        <span className="hero-slide__icon hero-slide__icon--bottle" />
                        <span className="hero-slide__icon hero-slide__icon--box" />
                      </>
                    )}
                    {slide.theme === 'delivery' && (
                      <>
                        <span className="hero-slide__icon hero-slide__icon--truck" />
                        <span className="hero-slide__icon hero-slide__icon--bag" />
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="hero-slide__content">
                <h1 className="hero-slide__title">{slide.title}</h1>
                {slide.cta.to ? (
                  <Link to={slide.cta.to} className="hero-slide__cta">
                    {slide.cta.label}
                  </Link>
                ) : (
                  <a href={slide.cta.href} className="hero-slide__cta">
                    {slide.cta.label}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="hero-carousel__dots" role="tablist" aria-label="Seleccionar promoción">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            className={`hero-carousel__dot${index === activeIndex ? ' is-active' : ''}`}
            aria-selected={index === activeIndex}
            aria-label={`Promoción ${index + 1}: ${slide.title}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  )
}
