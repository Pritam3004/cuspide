import { useState, type FormEvent } from 'react'
import { AREAS, CONTACT, METODO, NAV, PROGRAMA } from './content'

function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label="CÚSPIDE, inicio">
      <svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
        <path d="M8 52 L32 10 L56 52 L43 52 L32 33 L21 52 Z" fill="currentColor" />
      </svg>
      <span>CÚSPIDE</span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header-in">
        <Logo />
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <p className="eyebrow">Gestión y desarrollo dental</p>
        <h1>Herramientas para trabajar mejor. Equipos preparados para crecer.</h1>
        <p className="lead">
          Formación, protocolos y acompañamiento para ayudar a clínicas dentales a mejorar su organización, la
          atención al paciente y su funcionamiento diario.
        </p>
        <a className="btn" href="#contacto">Hablemos de tu clínica</a>
      </div>
    </section>
  )
}

function Metodo() {
  return (
    <section id="metodo" className="section">
      <div className="container">
        <h2>Método CÚSPIDE</h2>
        <p className="lead">
          No se trata de hacer el trabajo por tu equipo, sino de enseñarle a hacerlo cada vez mejor.
        </p>
        <ol className="steps">
          {METODO.map((m, i) => (
            <li key={m.t}>
              <span className="num">{i + 1}</span>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Areas() {
  return (
    <section id="areas" className="section alt">
      <div className="container">
        <h2>Áreas de mejora</h2>
        <p className="lead">Nos centramos en la organización del día a día, no en la parte clínica.</p>
        <div className="grid">
          {AREAS.map((a) => (
            <article key={a.t} className="card">
              <h3>{a.t}</h3>
              <p>{a.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Programa() {
  return (
    <section id="programa" className="section">
      <div className="container two">
        <div>
          <h2>Programa de acompañamiento</h2>
          <p className="lead">
            Un proceso personalizado de seis meses, pensado para que tu equipo gane autonomía y mantenga las
            mejoras por sí mismo.
          </p>
          <p>
            El contenido se adapta a tu clínica tras el diagnóstico inicial. Cuéntanos tu situación y te
            explicamos cómo trabajaríamos juntos.
          </p>
        </div>
        <ul className="checks">
          {PROGRAMA.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Experiencia() {
  return (
    <section id="experiencia" className="section alt">
      <div className="container narrow">
        <h2>Experiencia</h2>
        <p className="lead">
          Experiencia real en el sector dental desde 2008, aplicada a herramientas prácticas para el día a día de
          las clínicas.
        </p>
        <p>
          He trabajado como auxiliar, higienista y coordinadora de clínica, con atención al paciente y
          organización de equipos. Desde 2018 colaboro en la coordinación y el desarrollo de una clínica
          pequeña: participación en un proceso de evolución y mejora de su organización, equipo, atención al
          paciente y funcionamiento.
        </p>
      </div>
    </section>
  )
}

function Contacto() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const hasEndpoint = !!CONTACT.formEndpoint
  const hasEmail = !!CONTACT.email
  const enabled = hasEndpoint || hasEmail

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('empresa')) return // honeypot
    if (hasEndpoint) {
      setStatus('sending')
      try {
        const r = await fetch(CONTACT.formEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!r.ok) throw new Error()
        form.reset()
        setStatus('ok')
      } catch {
        setStatus('error')
      }
    } else {
      const body = `Nombre: ${data.get('nombre')}\nClínica: ${data.get('clinica')}\nCorreo: ${data.get('email')}\n\n${data.get('mensaje')}`
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Solicitud de información')}&body=${encodeURIComponent(body)}`
    }
  }

  return (
    <section id="contacto" className="section">
      <div className="container two">
        <div>
          <h2>Contacto</h2>
          <p className="lead">Cuéntanos cómo trabaja tu clínica y qué te gustaría mejorar.</p>
          {CONTACT.email && <p>Correo: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}
          {CONTACT.phone && <p>Teléfono: <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a></p>}
        </div>
        <form onSubmit={onSubmit} className="form">
          <label>Nombre<input name="nombre" required autoComplete="name" /></label>
          <label>Clínica<input name="clinica" autoComplete="organization" /></label>
          <label>Correo electrónico<input name="email" type="email" required autoComplete="email" /></label>
          <label>Mensaje<textarea name="mensaje" rows={5} required /></label>
          <input name="empresa" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
          <label className="check">
            <input type="checkbox" required />
            <span>He leído la información sobre el tratamiento de mis datos (política de privacidad pendiente de publicar).</span>
          </label>
          <button className="btn" disabled={!enabled || status === 'sending'}>
            {status === 'sending' ? 'Enviando…' : 'Solicitar información'}
          </button>
          {!enabled && <p className="small">El formulario se activará en breve.</p>}
          {status === 'ok' && <p className="ok">Gracias, hemos recibido tu mensaje.</p>}
          {status === 'error' && <p className="err">No se pudo enviar. Inténtalo de nuevo más tarde.</p>}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-in">
        <span className="brand">CÚSPIDE</span>
        <span>Gestión y desarrollo dental</span>
        <span className="muted">Área privada — próximamente</span>
        <span className="muted">© {new Date().getFullYear()} CÚSPIDE</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Metodo />
        <Areas />
        <Programa />
        <Experiencia />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
