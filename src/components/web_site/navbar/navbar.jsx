import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import '../../../styles/navbar.css'
import MegaMenu from './MegaMenu'
import { productosMenu, serviciosMenu } from '../../../assets/js/menuData'
import { fetchCategories, fetchProducts } from '../../../services/products'
import { filtersToSearchParams } from '../../../services/catalogFilters'

function LogoIcon() {
  return (
    <svg
      className="navbar-logo-icon"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M26 4C26 4 18 10 18 18C18 22 20 25 23 27V32H29V27C32 25 34 22 34 18C34 10 26 4 26 4Z"
        fill="white"
      />
      <path
        d="M14 36H38L36 48H16L14 36Z"
        fill="white"
      />
      <circle cx="26" cy="8" r="3" fill="white" />
      <path
        d="M20 38L26 42L32 38"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1 3L5 7L9 3" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 10.5 5 15 7.01 15 9.5 12.99 14 10.5 14z" />
    </svg>
  )
}

function ClearIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.3 5.71a1 1 0 00-1.41 0L12 10.59 7.11 5.7A1 1 0 105.7 7.11L10.59 12 5.7 16.89a1 1 0 101.41 1.41L12 13.41l4.89 4.89a1 1 0 001.41-1.41L13.41 12l4.89-4.89a1 1 0 000-1.4z" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg className="navbar-account-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg className="navbar-cart-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
    </svg>
  )
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 18.5a1.5 1.5 0 01-1.5-1.5 1.5 1.5 0 011.5-1.5 1.5 1.5 0 011.5 1.5 1.5 1.5 0 01-1.5 1.5zm-9 0A1.5 1.5 0 017.5 17 1.5 1.5 0 019 15.5 1.5 1.5 0 0110.5 17 1.5 1.5 0 019 18.5zM20 8h-3V4H4v13.17A2.996 2.996 0 017 17c1.66 0 3-1.34 3-3h4c0 1.66 1.34 3 3 3 1.66 0 3-1.34 3-3V8h-4zM6 6h9v4H6V6z" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

function formatSuggestPrice(value) {
  if (typeof value === 'number') {
    return `$${value.toLocaleString('es-CO')}`
  }
  return value || ''
}

function SearchSuggestions({ open, loading, query, products, onPick, onSeeAll }) {
  if (!open || query.trim().length < 2) return null
  return (
    <div className="navbar-search-suggest" role="listbox" aria-label="Sugerencias de búsqueda">
      {loading && products.length === 0 ? (
        <p className="navbar-search-suggest-empty">Buscando…</p>
      ) : null}
      {!loading && products.length === 0 ? (
        <p className="navbar-search-suggest-empty">Sin coincidencias</p>
      ) : null}
      <ul className="navbar-search-suggest-list">
        {products.map((product) => (
          <li key={product.id}>
            <button
              type="button"
              className="navbar-search-suggest-item"
              onMouseDown={(event) => {
                event.preventDefault()
                onPick(product)
              }}
            >
              {product.image ? (
                <img src={product.image} alt="" className="navbar-search-suggest-thumb" />
              ) : (
                <span className="navbar-search-suggest-ph" aria-hidden="true" />
              )}
              <span className="navbar-search-suggest-copy">
                <strong>{product.name}</strong>
                <em>{formatSuggestPrice(product.price)}</em>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="navbar-search-suggest-all"
        onMouseDown={(event) => {
          event.preventDefault()
          onSeeAll()
        }}
      >
        Ver todos los resultados
      </button>
    </div>
  )
}

function MenuToggle({ open, onClick }) {
  return (
    <button
      type="button"
      className="navbar-menu-toggle"
      onClick={onClick}
      aria-expanded={open}
      aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
    >
      <span className={`navbar-menu-toggle-bar${open ? ' is-open' : ''}`} />
      <span className={`navbar-menu-toggle-bar${open ? ' is-open' : ''}`} />
      <span className={`navbar-menu-toggle-bar${open ? ' is-open' : ''}`} />
    </button>
  )
}

export default function Navbar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSearchQuery, setMobileSearchQuery] = useState('')
  const [desktopSearchQuery, setDesktopSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [categories, setCategories] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [suggestOpen, setSuggestOpen] = useState(false)
  const [suggestLoading, setSuggestLoading] = useState(false)
  const searchWrapRef = useRef(null)
  const liveQuery = mobileMenuOpen ? mobileSearchQuery : desktopSearchQuery

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    setDesktopSearchQuery(searchParams.get('q') || '')
    setMobileSearchQuery(searchParams.get('q') || '')
    setSelectedCategory(searchParams.get('categoria') || '')
  }, [searchParams])

  useEffect(() => {
    let cancelled = false
    fetchCategories()
      .then((rows) => {
        if (!cancelled) setCategories(rows)
      })
      .catch(() => {
        if (!cancelled) setCategories([])
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const term = liveQuery.trim()
    if (term.length < 2) {
      setSuggestions([])
      setSuggestOpen(false)
      setSuggestLoading(false)
      return undefined
    }
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setSuggestLoading(true)
      try {
        const data = await fetchProducts({
          page: 1,
          pageSize: 8,
          search: term,
          categoriaNombre: selectedCategory,
          ordering: 'nombre',
          signal: controller.signal,
        })
        setSuggestions(data.products)
        setSuggestOpen(true)
      } catch (err) {
        if (err?.name === 'AbortError') return
        setSuggestions([])
        setSuggestOpen(true)
      } finally {
        setSuggestLoading(false)
      }
    }, 250)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [liveQuery, selectedCategory])

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!searchWrapRef.current?.contains(event.target)) {
        setSuggestOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  const goSearch = (query, categoryName = selectedCategory) => {
    const q = (query || '').trim()
    if (q.length === 1) return
    const params = filtersToSearchParams({
      search: q,
      categoriaNombre: categoryName || '',
      label: q || categoryName || 'Productos',
    })
    const qs = params.toString()
    navigate(qs ? `/productos?${qs}` : '/productos')
    setSuggestOpen(false)
    closeMobileMenu()
  }

  const goProduct = (product) => {
    if (!product?.id) return
    setSuggestOpen(false)
    closeMobileMenu()
    navigate(`/productos/${product.id}`)
  }

  return (
    <header className="navbar">
      <div className="navbar-top">
        <MenuToggle open={mobileMenuOpen} onClick={() => setMobileMenuOpen((prev) => !prev)} />

        <Link to="/" className="navbar-logo">
          <LogoIcon />
          <span className="navbar-logo-text">Madher Dei</span>
        </Link>

        <div className="navbar-search-wrap navbar-search-wrap--desktop" ref={searchWrapRef}>
          <form
            className="navbar-search navbar-search--desktop"
            onSubmit={(e) => {
              e.preventDefault()
              goSearch(desktopSearchQuery)
            }}
          >
            <label className="navbar-search-category">
              <span className="navbar-search-category-label">
                {selectedCategory || 'Todas las categorias'}
              </span>
              <ChevronDown />
              <select
                className="navbar-search-category-select"
                value={selectedCategory}
                aria-label="Filtrar por categoría"
                onChange={(e) => {
                  const value = e.target.value
                  setSelectedCategory(value)
                  goSearch(desktopSearchQuery, value)
                }}
              >
                <option value="">Todas las categorias</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.nombre}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </label>
            <input
              type="search"
              className="navbar-search-input"
              placeholder="Busca tu producto aquí"
              aria-label="Buscar producto"
              autoComplete="off"
              minLength={2}
              value={desktopSearchQuery}
              onChange={(e) => setDesktopSearchQuery(e.target.value)}
              onFocus={() => {
                if (desktopSearchQuery.trim().length >= 2) setSuggestOpen(true)
              }}
            />
            <button type="submit" className="navbar-search-btn" aria-label="Buscar">
              <SearchIcon />
            </button>
          </form>
          <SearchSuggestions
            open={suggestOpen && !mobileMenuOpen}
            loading={suggestLoading}
            query={desktopSearchQuery}
            products={suggestions}
            onPick={goProduct}
            onSeeAll={() => goSearch(desktopSearchQuery)}
          />
        </div>

        <div className="navbar-actions">
          <div className="navbar-account">
            <UserIcon />
            <div className="navbar-account-info">
              <span className="navbar-account-label">Mi cuenta</span>
              <button type="button" className="navbar-login-btn">
                Iniciar sesión
              </button>
            </div>
          </div>

          <a href="/carrito" className="navbar-cart">
            <div className="navbar-cart-icon-wrap">
              <CartIcon />
              <span className="navbar-cart-badge">1</span>
            </div>
            <div className="navbar-cart-info">
              <span className="navbar-cart-label">Total:</span>
              <span className="navbar-cart-total">$12.000</span>
            </div>
          </a>
        </div>
      </div>

      <nav className="navbar-bottom navbar-bottom--desktop" aria-label="Navegación principal">
        <div className="navbar-bottom-nav">
          <MegaMenu label="Productos" items={productosMenu} showIcons />
          <MegaMenu label="Servicios" items={serviciosMenu} showIcons />
          {/* TEMPORAL: quitar este Link cuando se elimine VerProductosTempPage */}
          <Link to="/ver-productos" className="navbar-bottom-link navbar-temp-products">
            Ver productos
          </Link>
        </div>
        <div className="navbar-bottom-info">
          <TruckIcon />
          <span>Domicilios: 320 371 8912</span>
        </div>
        <a href="/fundacion" className="navbar-bottom-link">
          Fundación Madher Dei
        </a>
        <div className="navbar-bottom-info">
          <LocationIcon />
          <span>Bogotá D.C. / Droguería de Kennedy</span>
        </div>
      </nav>

      <div
        className={`navbar-mobile-overlay${mobileMenuOpen ? ' is-open' : ''}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      <nav
        className={`navbar-mobile-drawer${mobileMenuOpen ? ' is-open' : ''}`}
        aria-label="Menú móvil"
        aria-hidden={!mobileMenuOpen}
      >
        <div className="navbar-mobile-drawer-inner">
          <div className="navbar-search-wrap navbar-search-wrap--mobile">
            <form
              className="navbar-search navbar-search--mobile"
              onSubmit={(e) => {
                e.preventDefault()
                goSearch(mobileSearchQuery)
              }}
              role="search"
            >
              <span className="navbar-search-leading" aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                type="text"
                inputMode="search"
                enterKeyHint="search"
                className="navbar-search-input"
                placeholder="Busca tu producto aquí"
                aria-label="Buscar producto"
                autoComplete="off"
                value={mobileSearchQuery}
                onChange={(e) => setMobileSearchQuery(e.target.value)}
                onFocus={() => {
                  if (mobileSearchQuery.trim().length >= 2) setSuggestOpen(true)
                }}
              />
              {mobileSearchQuery ? (
                <button
                  type="button"
                  className="navbar-search-clear"
                  aria-label="Limpiar búsqueda"
                  onClick={() => setMobileSearchQuery('')}
                >
                  <ClearIcon />
                </button>
              ) : null}
              <button type="submit" className="navbar-search-btn" aria-label="Buscar">
                <SearchIcon />
              </button>
            </form>
            <SearchSuggestions
              open={suggestOpen && mobileMenuOpen}
              loading={suggestLoading}
              query={mobileSearchQuery}
              products={suggestions}
              onPick={goProduct}
              onSeeAll={() => goSearch(mobileSearchQuery)}
            />
          </div>

          <div className="navbar-mobile-section">
            <span className="navbar-mobile-section-label">Explorar</span>
            <div className="navbar-mobile-nav">
              <MegaMenu label="Productos" items={productosMenu} showIcons variant="mobile" />
              <MegaMenu label="Servicios" items={serviciosMenu} showIcons variant="mobile" />
              {/* TEMPORAL */}
              <Link
                to="/ver-productos"
                className="navbar-mobile-contact"
                onClick={closeMobileMenu}
              >
                <span>
                  <strong>Ver productos</strong>
                  <span>Vista temporal</span>
                </span>
              </Link>
            </div>
          </div>

          <div className="navbar-mobile-footer">
            <span className="navbar-mobile-section-label">Contacto</span>
            <a href="tel:3203718912" className="navbar-mobile-contact">
              <TruckIcon />
              <span>
                <strong>Domicilios</strong>
                <span>320 371 8912</span>
              </span>
            </a>
            <a href="/fundacion" className="navbar-mobile-contact" onClick={closeMobileMenu}>
              <HeartIcon />
              <span>
                <strong>Fundación</strong>
                <span>Madher Dei</span>
              </span>
            </a>
            <div className="navbar-mobile-contact navbar-mobile-contact--static">
              <LocationIcon />
              <span>
                <strong>Ubicación</strong>
                <span>Bogotá D.C. / Droguería de Kennedy</span>
              </span>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
