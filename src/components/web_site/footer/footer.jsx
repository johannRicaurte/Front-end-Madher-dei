import '../../../styles/footer.css'

const legalLinks = [
  { label: 'Política de privacidad', href: '/legales/privacidad' },
  { label: 'Política de tratamiento de datos', href: '/legales/datos' },
  { label: 'Términos y condiciones', href: '/legales/terminos' },
  { label: 'Medios de pago', href: '/legales/medios-de-pago' },
  { label: 'Secretaría de salud', href: '/legales/secretaria-de-salud' },
]

const aboutLinks = [
  { label: 'Dirección', href: '/nosotros/direccion' },
  { label: 'Correo', href: 'mailto:contacto@madherdei.com' },
]

function FooterColumn({ title, children }) {
  return (
    <div className="footer-column">
      <h3 className="footer-column-title">{title}</h3>
      <div className="footer-column-content">{children}</div>
    </div>
  )
}

function SocialIcon({ label, href, children }) {
  return (
    <a href={href} className="footer-social-link" aria-label={label} target="_blank" rel="noopener noreferrer">
      <span className="footer-social-icon">{children}</span>
    </a>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8h3V5h-3c-2.8 0-4.5 1.7-4.5 4.5V12H7v3h2.5v7h3v-7h2.6l.4-3H12.5V9.5C12.5 8.7 12.7 8 14 8z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8a4 4 0 014-4zm8 2H8a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2V8a2 2 0 00-2-2zm-4 2.5A3.5 3.5 0 1112 16a3.5 3.5 0 010-7zm0 2a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm4.25-2.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zm0 2a7 7 0 017 7c0 1.2-.3 2.3-.8 3.3l-.3.5.2.5.8 2.1-2.2-.6-.5-.2-.5.2A7 7 0 0112 5zm-2.4 3.2c-.1 1.5 1.2 3.5 2.8 4.4l.4.2c.6.3 2.1.8 2.1.2 0-.4-.5-1.6-.5-1.7-.1-.1-.3-.1-.5 0l-.7.3c-.2.1-.4.1-.6 0-.5-.2-1.8-.9-2.5-1.8-.1-.2-.1-.4 0-.5l.4-.5c.1-.1.1-.3 0-.4l-.8-1.5c-.1-.2-.3-.2-.5-.2h-.7c-.2 0-.4.1-.5.3-.4.6-.5 1.3-.2 2z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo-slot" aria-label="Logo Madher Dei">
              {/* Agregar imagen del logo */}
            </div>
            <span className="footer-logo-text">Madher Dei</span>
          </div>

          <div className="footer-columns">
            <FooterColumn title="Legales">
              <ul className="footer-links">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            <FooterColumn title="Nosotros">
              <ul className="footer-links">
                {aboutLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            <FooterColumn title="Contáctanos">
              <ul className="footer-links">
                <li>
                  <a href="https://wa.me/573208721254" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="tel:+573208721254">(+57) 320 872 1254</a>
                </li>
              </ul>
            </FooterColumn>

            <FooterColumn title="Redes">
              <div className="footer-socials">
                <SocialIcon label="Facebook" href="https://facebook.com">
                  <FacebookIcon />
                </SocialIcon>
                <SocialIcon label="Instagram" href="https://instagram.com">
                  <InstagramIcon />
                </SocialIcon>
                <SocialIcon label="WhatsApp" href="https://wa.me/573208721254">
                  <WhatsAppIcon />
                </SocialIcon>
              </div>
            </FooterColumn>
          </div>
        </div>

        <div className="footer-partners">
          <div className="footer-partner-slot" aria-label="Superintendencia de Industria y Comercio">
          </div>
          <div className="footer-partner-slot" aria-label="Cámara Colombiana de Comercio Electrónico">
          </div>
        </div>
      </div>

      <div className="footer-copyright">
        <p>
          © DROGUERÍAS Y FARMACIAS MADHER DEI S.A.S. Todos los derechos reservados. NIT 801.111.785-1
        </p>
      </div>
    </footer>
  )
}
