import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Layout from '../components/web_site/Layout'
import LegalContent from '../components/web_site/legal/LegalContent'
import { legalDocuments, legalLinks } from '../data/legalLinks'
import { getTableOfContents, parseLegalContent } from '../utils/parseLegalContent'
import '../styles/legal-page.css'

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="legal-hero-icon">
      <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm0 2.2L6 6.3v4.7c0 3.8 2.5 7.3 6 8.7 3.5-1.4 6-4.9 6-8.7V6.3l-6-2.1z" />
    </svg>
  )
}

function LegalSkeleton() {
  return (
    <div className="legal-skeleton" aria-hidden="true">
      <div className="legal-skeleton-line legal-skeleton-line--short" />
      <div className="legal-skeleton-line" />
      <div className="legal-skeleton-line" />
      <div className="legal-skeleton-line legal-skeleton-line--medium" />
      <div className="legal-skeleton-line" />
      <div className="legal-skeleton-line legal-skeleton-line--short" />
    </div>
  )
}

export default function LegalPage() {
  const { slug } = useParams()
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  const title = legalDocuments[slug]
  const tableOfContents = useMemo(() => getTableOfContents(parseLegalContent(content)), [content])

  const relatedLinks = legalLinks
    .filter((link) => link.href !== `/legales/${slug}`)
    .slice(0, 5)

  useEffect(() => {
    if (!title) {
      setNotFound(true)
      setLoading(false)
      return
    }

    setLoading(true)
    setNotFound(false)

    fetch(`/legales/${slug}.md`)
      .then((response) => {
        if (!response.ok) throw new Error('not found')
        return response.text()
      })
      .then((text) => {
        const trimmed = text.trim()
        if (trimmed.startsWith('<!') || trimmed.startsWith('<html')) {
          throw new Error('invalid content')
        }
        setContent(text)
        setLoading(false)
      })
      .catch(() => {
        setNotFound(true)
        setLoading(false)
      })
  }, [slug, title])

  return (
    <Layout>
      <div className="legal-page">
        <header className="legal-hero">
          <div className="legal-hero-pattern" aria-hidden="true" />
          <div className="legal-hero-inner">
            <Link to="/" className="legal-breadcrumb">
              <span aria-hidden="true">&larr;</span> Volver al inicio
            </Link>

            <div className="legal-hero-badge">
              <ShieldIcon />
              Documento legal
            </div>

            <h1 className="legal-hero-title">{title || 'Documento legal'}</h1>
            <p className="legal-hero-subtitle">
              DROGUERÍAS Y FARMACIAS MADHER DEI S.A.S. · Información oficial para nuestros usuarios
            </p>
          </div>
        </header>

        <div className="legal-body">
          <aside className="legal-sidebar">
            <div className="legal-sidebar-card">
              <h2 className="legal-sidebar-title">En esta página</h2>
              {loading ? (
                <div className="legal-sidebar-placeholder">Cargando índice...</div>
              ) : tableOfContents.length > 0 ? (
                <nav className="legal-toc" aria-label="Tabla de contenidos">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`legal-toc-link legal-toc-link--level-${item.level}`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              ) : (
                <p className="legal-sidebar-placeholder">Documento informativo</p>
              )}
            </div>

            <div className="legal-sidebar-card legal-sidebar-card--accent">
              <h2 className="legal-sidebar-title">Otros documentos</h2>
              <nav className="legal-related" aria-label="Documentos relacionados">
                {relatedLinks.map((link) => (
                  <Link key={link.href} to={link.href} className="legal-related-link">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="legal-sidebar-card legal-sidebar-card--contact">
              <h2 className="legal-sidebar-title">¿Necesitas ayuda?</h2>
              <p>Escríbenos si tienes dudas sobre este documento.</p>
              <a href="mailto:contacto@madherdei.com" className="legal-contact-btn">
                contacto@madherdei.com
              </a>
              <a href="tel:+573208721254" className="legal-contact-link">
                (+57) 320 872 1254
              </a>
            </div>
          </aside>

          <article className="legal-article">
            {loading && <LegalSkeleton />}

            {!loading && notFound && (
              <div className="legal-empty">
                <div className="legal-empty-icon" aria-hidden="true">
                  <ShieldIcon />
                </div>
                <h2>Documento no disponible</h2>
                <p>El contenido solicitado aún no está publicado. Puedes volver al inicio o consultar otro documento legal.</p>
                <Link to="/" className="legal-empty-btn">
                  Ir al inicio
                </Link>
              </div>
            )}

            {!loading && !notFound && (
              <div className="legal-article-card">
                <LegalContent content={content} />
              </div>
            )}
          </article>
        </div>
      </div>
    </Layout>
  )
}
