import { useState } from 'react'

const WHATSAPP_NUMBER = '543865468239'
const BUSINESS_NAME = 'NMTECH SOLUTIONS'
const EMAIL = 'nmtech.solutionstuc@gmail.com'
const PHONE_DISPLAY = '+54 386 546 8239'
const PHONE_TEL = 'tel:+5438654682396'
const ADDRESS = 'Italia 610, San Miguel de Tucumán'
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Italia 610, San Miguel de Tucumán')
const TIKTOK_URL = 'https://www.tiktok.com/@njmartinez98'
const TIKTOK_HANDLE = '@njmartinez98'

function waLink(topic) {
  const message = `Hola ${BUSINESS_NAME}, vi su página y quisiera consultar por ${topic}.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

const SERVICES = [
  {
    id: 'ia',
    name: 'Inteligencia Artificial',
    description:
      'Herramientas y asistentes de IA a medida para optimizar las tareas diarias de tu negocio.',
  },
  {
    id: 'automatizaciones',
    name: 'Automatizaciones',
    description:
      'Automatizamos procesos repetitivos para que tu equipo gane tiempo y reduzca errores.',
  },
  {
    id: 'landing-pages',
    name: 'Landing Pages',
    description:
      'Sitios web modernos, rápidos y responsive, listos para producción y para convertir visitas en clientes.',
  },
  {
    id: 'ebooks',
    name: 'Ebooks Digitales',
    description:
      'Contenido digital descargable, pensado para vender, educar o posicionar tu marca.',
  },
  {
    id: 'productos-digitales',
    name: 'Productos Digitales',
    description:
      'Soluciones digitales a medida que te ayudan a escalar sin depender de procesos manuales.',
  },
]

const BENEFITS = [
  {
    title: 'Tecnología aplicada',
    description:
      'Usamos inteligencia artificial y automatización real para resolver problemas concretos de tu negocio.',
  },
  {
    title: 'Menos esfuerzo, más resultados',
    description:
      'Diseñamos procesos y herramientas para que crezcas más rápido sin sumar carga de trabajo.',
  },
  {
    title: 'Soluciones a medida',
    description:
      'Cada servicio se adapta a lo que tu negocio realmente necesita, sin soluciones genéricas.',
  },
  {
    title: 'Cercanía directa',
    description:
      'Hablás directamente con nosotros por WhatsApp para consultar precio, disponibilidad y detalles.',
  },
]

const MARQUEE_WORDS = [
  'Inteligencia Artificial',
  'Automatizaciones',
  'Landing Pages',
  'Ebooks Digitales',
  'Productos Digitales',
  'Datos & SQL',
]

function LogoMark({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 46.5c.2-8 6.7-14.5 14.5-14.5V18h-14c0 8-6.5 14.5-14.5 14.5V46h14z"
        fill="currentColor"
      />
      <path
        d="M46.5 58h-29C11.4 58 6 52.6 6 46.5v-29C6 11.4 11.4 6 17.5 6h29C52.6 6 58 11.4 58 17.5v29C58 52.6 52.6 58 46.5 58Zm-29-48A7.5 7.5 0 0 0 10 17.5v29A7.5 7.5 0 0 0 17.5 54h29a7.5 7.5 0 0 0 7.5-7.5v-29A7.5 7.5 0 0 0 46.5 10Z"
        fill="currentColor"
      />
    </svg>
  )
}

function ArrowIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function WhatsappIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.78.47 3.44 1.28 4.89L2 22l5.34-1.39a9.9 9.9 0 0 0 4.7 1.2h.01c5.46 0 9.91-4.45 9.91-9.9C21.96 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.68-1.4 1.32-1.94 1.4-.5.08-1.12.11-1.8-.12-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.8-4.14-4.94-4.33-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.37-.44.5-.15.15-.3.31-.13.6.17.29.76 1.26 1.64 2.04 1.13 1 2.08 1.32 2.37 1.47.29.15.46.13.63-.08.17-.2.72-.84.91-1.13.19-.29.38-.24.63-.14.26.1 1.65.78 1.93.92.29.15.48.22.55.34.08.13.08.72-.16 1.4Z" />
    </svg>
  )
}

function MenuIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function CloseIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function Marquee({ items, className, speed }) {
  return (
    <div className={`marquee ${className || ''}`}>
      <div className="marquee-track" style={{ animationDuration: speed || '24s' }}>
        {[...items, ...items].map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <LogoMark className="brand-mark" />
          <span className="brand-name">NMTECH</span>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn-pill btn-light nav-cta"
          href={waLink('sus servicios')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsappIcon className="icon-sm" />
          WhatsApp
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon className="icon-md" /> : <MenuIcon className="icon-md" />}
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="btn btn-pill btn-light"
          href={waLink('sus servicios')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          <WhatsappIcon className="icon-sm" />
          Hablar por WhatsApp
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>

      <div className="hero-content">
        <span className="eyebrow">Datos · Ingeniería · Servicios SQL · Ebooks</span>
        <h1 className="hero-title">
          NMTECH
          <br />
          SOLUTIONS
        </h1>
        <p className="hero-subtitle">
          Automatizamos procesos, creamos herramientas de IA y desarrollamos soluciones
          digitales que te permiten crecer más rápido, con menos esfuerzo.
        </p>

        <div className="hero-actions">
          <a className="btn btn-pill btn-primary" href="#servicios">
            Ver servicios
            <span className="btn-circle">
              <ArrowIcon className="icon-sm" />
            </span>
          </a>
          <a
            className="btn btn-pill btn-outline"
            href={waLink('sus servicios')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappIcon className="icon-sm" />
            Consultar por WhatsApp
          </a>
        </div>

        <Marquee items={MARQUEE_WORDS} className="hero-marquee" speed="26s" />
      </div>
    </section>
  )
}

function Servicios() {
  return (
    <section className="section" id="servicios">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow eyebrow-dark">Lo que hacemos</span>
            <h2 className="section-title">Nuestros servicios</h2>
          </div>
          <p className="section-lead">
            Soluciones digitales pensadas para que tu negocio funcione mejor, con menos
            trabajo manual y más tecnología de por medio.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article className="service-card" key={service.id}>
              <div className="service-card-top">
                <span className="service-mark">
                  <LogoMark className="service-mark-icon" />
                </span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
              <a
                className="btn btn-pill btn-primary btn-block"
                href={waLink(service.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
                <span className="btn-circle btn-circle-dark">
                  <ArrowIcon className="icon-sm" />
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Beneficios() {
  return (
    <section className="section section-dark" id="beneficios">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow">Por qué elegirnos</span>
            <h2 className="section-title section-title-light">Beneficios</h2>
          </div>
          <p className="section-lead section-lead-light">
            Razones concretas para trabajar con NMTECH SOLUTIONS.
          </p>
        </div>

        <div className="benefits-grid">
          {BENEFITS.map((benefit) => (
            <div className="benefit-card" key={benefit.title}>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Nosotros() {
  return (
    <section className="section" id="nosotros">
      <div className="section-inner nosotros-grid">
        <div>
          <span className="eyebrow eyebrow-dark">Quiénes somos</span>
          <h2 className="section-title">Nosotros</h2>
        </div>
        <div className="nosotros-card">
          <p>
            En {BUSINESS_NAME} automatizamos procesos, creamos herramientas de IA y
            desarrollamos soluciones digitales que te permiten crecer más rápido, con
            menos esfuerzo.
          </p>
          <a
            className="btn btn-pill btn-primary"
            href={waLink('conocer más sobre NMTECH SOLUTIONS')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablemos por WhatsApp
            <span className="btn-circle btn-circle-dark">
              <ArrowIcon className="icon-sm" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  return (
    <section className="section section-dark" id="contacto">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow">Hablemos</span>
            <h2 className="section-title section-title-light">Contacto</h2>
          </div>
          <p className="section-lead section-lead-light">
            Escribinos por el canal que prefieras, te respondemos a la brevedad.
          </p>
        </div>

        <div className="contact-grid">
          <a
            className="contact-card"
            href={waLink('sus servicios')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappIcon className="icon-md" />
            <h3>WhatsApp</h3>
            <p>{PHONE_DISPLAY}</p>
          </a>

          <a className="contact-card" href={PHONE_TEL}>
            <LogoMark className="icon-md" />
            <h3>Teléfono</h3>
            <p>{PHONE_DISPLAY}</p>
          </a>

          <a className="contact-card" href={`mailto:${EMAIL}`}>
            <LogoMark className="icon-md" />
            <h3>Correo</h3>
            <p>{EMAIL}</p>
          </a>

          <a
            className="contact-card"
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LogoMark className="icon-md" />
            <h3>Dirección</h3>
            <p>{ADDRESS}</p>
          </a>

          <a
            className="contact-card"
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LogoMark className="icon-md" />
            <h3>TikTok</h3>
            <p>{TIKTOK_HANDLE}</p>
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand">
            <LogoMark className="brand-mark" />
            <span className="brand-name">NMTECH</span>
          </a>
          <p>
            Automatizamos procesos, creamos herramientas de IA y desarrollamos
            soluciones digitales que te permiten crecer más rápido, con menos esfuerzo.
          </p>
        </div>

        <div className="footer-col">
          <h4>Contacto</h4>
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            {ADDRESS}
          </a>
        </div>

        <div className="footer-col">
          <h4>Redes</h4>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
            TikTok {TIKTOK_HANDLE}
          </a>
          <a href={waLink('sus servicios')} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {BUSINESS_NAME}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Servicios />
        <Beneficios />
        <Nosotros />
        <Contacto />
      </main>
      <Footer />
    </div>
  )
}
