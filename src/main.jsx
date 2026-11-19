import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './brand.css'

const registrationFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfDMdjGVrW65VzghSnzRFefDCZPofSNtv605rbI-18z9aThvA/viewform'

const Arrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

const ArrowUp = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 17 10-10M8 7h9v9" /></svg>
)

const Plus = () => <span className="plus" aria-hidden="true"><span></span><span></span></span>
const Check = () => <span className="check" aria-hidden="true">✓</span>
const CONTACT_EMAIL = 'informes@escuela.org.pe'
const questionDraft = {
  subject: 'Consulta sobre Territorios que transforman',
  body: 'Hola Escuela para el Desarrollo,\n\nQuisiera hacer una consulta sobre la clase Territorios que transforman.'
}

const movements = [
  { id: '01', title: 'Escuchar', label: 'Antes de responder', copy: 'Leer el territorio sin llegar con una respuesta prefabricada. Las buenas preguntas cambian el punto de partida.' },
  { id: '02', title: 'Conectar', label: 'Lo que ya existe', copy: 'Poner en diálogo saberes, personas y recursos para que una idea deje de depender de una sola voz.' },
  { id: '03', title: 'Activar', label: 'El siguiente paso', copy: 'Diseñar una acción posible, con aliados concretos y una ruta que puedas empezar al día siguiente.' },
]

const faqs = [
  ['¿Para quién es esta clase?', 'Para personas que trabajan en ONG, organizaciones de base, gobiernos locales, redes y proyectos sociales o ambientales.'],
  ['¿Tengo que llevar un proyecto listo?', 'No. Puedes llegar con un desafío, una intuición o una conversación pendiente. El laboratorio te ayuda a darle forma.'],
  ['¿Cómo es la experiencia?', 'Es una sesión virtual en vivo, directa y participativa. No es una conferencia: vas a trabajar sobre tu propio contexto.'],
  ['¿Qué pasa después de inscribirme?', 'Te escribiremos desde la Escuela para compartir la próxima fecha, horarios, aporte solidario y los detalles de participación.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState(0)
  const [contactDraft, setContactDraft] = useState(null)
  const [copied, setCopied] = useState(false)
  const dialogRef = useRef(null)
  const messageRef = useRef(null)

  useEffect(() => {
    if (contactDraft && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal()
  }, [contactDraft])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')
    const email = form.get('email')
    const organization = form.get('organization') || 'una organización social'
    setCopied(false)
    setContactDraft({
      subject: `Información sobre la clase Territorios que transforman — ${name}`,
      body: `Hola Escuela para el Desarrollo,\n\nSoy ${name} de ${organization}. Mi correo es ${email}.\n\nQuisiera recibir información sobre la clase Territorios que transforman.`
    })
  }

  const openQuestion = () => {
    setCopied(false)
    setContactDraft(questionDraft)
  }

  const messageText = contactDraft
    ? `Para: ${CONTACT_EMAIL}\nAsunto: ${contactDraft.subject}\n\n${contactDraft.body}`
    : ''
  const subjectQuery = encodeURIComponent(contactDraft?.subject || '')
  const bodyQuery = encodeURIComponent(contactDraft?.body || '')
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${subjectQuery}&body=${bodyQuery}`
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${CONTACT_EMAIL}&subject=${subjectQuery}&body=${bodyQuery}`

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(messageText)
      setCopied(true)
    } catch {
      messageRef.current?.focus()
      messageRef.current?.select()
      setCopied('selected')
    }
  }

  return (
    <div className="page">
      <div className="announcement"><span className="announcement-pulse"></span><span>CLASE ABIERTA / TERRITORIOS QUE TRANSFORMAN</span><span className="announcement-date">Próxima edición · Lima / virtual</span><span className="announcement-arrow">↗</span></div>

      <header className="header">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); goTo('top') }} aria-label="Escuela para el Desarrollo, inicio"><img src="/logo-escuela-positivo.png" alt="Escuela para el Desarrollo" /></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
          <button onClick={() => goTo('idea')}>La idea</button><button onClick={() => goTo('movimientos')}>El recorrido</button><button onClick={() => goTo('preguntas')}>Preguntas</button><button className="nav-cta" onClick={() => goTo('inscripcion')}>Quiero entrar <ArrowUp size={15} /></button>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}><span></span><span></span></button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-content shell">
            <div className="hero-meta"><span>01</span><span className="hero-meta-line"></span><span>Laboratorio de aprendizaje</span></div>
            <h1>Haz que<br /><em>tu idea</em><br />se mueva<span className="hero-dot">.</span></h1>
            <p className="hero-subtitle">Una clase intensiva para quienes quieren pasar de la intención a una acción que transforma.</p>
            <div className="hero-actions"><a className="lime-button" href={registrationFormUrl}>Reserva tu lugar <ArrowUp size={18} /></a></div>
            <div className="hero-foot"><span>Una clase de</span><strong>Escuela para el Desarrollo</strong><span className="hero-foot-rule"></span><span>Para agentes del cambio</span></div>
          </div>
          <div className="hero-image-wrap"><div className="hero-image"><img src="/territorios-hero-modern.png" alt="Personas colaborando alrededor de un mapa en un estudio contemporáneo" /><div className="image-wash"></div></div><div className="image-tag tag-top"><span>LAB / 01</span><strong>Ideas<br />en movimiento</strong></div><div className="image-tag tag-bottom"><span className="tag-cross">✳</span><span>Aprender<br />haciendo</span></div><div className="image-caption"><span></span> Sesión de aprendizaje colectivo</div></div>
          <div className="hero-side-note">SCROLL PARA ENCONTRAR<br />TU SIGUIENTE PASO <span>↓</span></div>
        </section>

        <div className="marquee"><div className="marquee-inner"><span>NO ES OTRA RECETA</span><b>✳</b><span>ES UN PUNTO DE PARTIDA</span><b>✳</b><span>NO ES OTRA RECETA</span><b>✳</b><span>ES UN PUNTO DE PARTIDA</span><b>✳</b></div></div>

        <section id="idea" className="idea-section shell">
          <div className="section-index">02 <span></span> LA IDEA</div>
          <div className="idea-layout"><div className="idea-title"><p className="overline">A veces el problema no es<br />la falta de ideas.</p><h2>Es que todavía<br /><i>no encontraron</i><br />con quién moverse.</h2></div><div className="idea-copy"><p className="big-copy">Los cambios que duran no llegan como una solución en caja. Se construyen con las personas, los saberes y las posibilidades que ya existen en cada territorio.</p><p>En este laboratorio vas a detenerte a mirar tu desafío desde otro lugar, encontrar conexiones inesperadas y convertir una intuición en un siguiente paso compartido.</p><button className="text-arrow" onClick={() => goTo('movimientos')}>Conoce el recorrido <Arrow /></button></div></div>
          <div className="idea-quote"><span className="quote-symbol">“</span><div><p>No vienes a aprender una fórmula.<br /><strong>Vienes a desbloquear una conversación.</strong></p><span>— Una clase para quienes hacen que las cosas pasen</span></div><span className="quote-mark">/ 2026</span></div>
        </section>

        <section id="movimientos" className="movements-section">
          <div className="shell"><div className="section-index light-index">03 <span></span> EL RECORRIDO</div><div className="movement-heading"><h2>Tres movimientos.<br /><em>Un cambio de perspectiva.</em></h2><p>Lo que sucede cuando dejas de buscar respuestas rápidas y empiezas a construirlas con otros.</p></div><div className="movement-list">{movements.map((movement) => <article className="movement" key={movement.id}><span className="movement-id">{movement.id}</span><div className="movement-main"><span className="movement-label">{movement.label}</span><h3>{movement.title}</h3><p>{movement.copy}</p></div><div className="movement-action"><ArrowUp /></div></article>)}</div></div>
        </section>

        <section className="takeaway-section shell"><div className="section-index">04 <span></span> LO QUE TE LLEVAS</div><div className="takeaway-layout"><div className="takeaway-graphic"><div className="graphic-ring ring-a"></div><div className="graphic-ring ring-b"></div><div className="graphic-core"><span>tu</span><strong>próximo<br />movimiento</strong></div><span className="graphic-word word-a">contexto</span><span className="graphic-word word-b">red</span><span className="graphic-word word-c">acción</span></div><div className="takeaway-copy"><h2>Sal con algo<br /><i>que puedas usar.</i></h2><p>Una experiencia intensa, concreta y pensada para que el aprendizaje no se quede en la pantalla.</p><ul><li><Check /> Un mapa inicial de actores y oportunidades</li><li><Check /> Una herramienta para ordenar conversaciones</li><li><Check /> Una ruta de acción para continuar en equipo</li><li><Check /> Una comunidad que también está moviendo lo posible</li></ul><button className="text-arrow" onClick={() => goTo('inscripcion')}>Quiero participar <Arrow /></button></div></div></section>

        <section id="inscripcion" className="signup-section"><div className="shell signup-shell"><div className="signup-title"><div className="section-index light-index">05 <span></span> RESERVA TU LUGAR</div><h2>Muévete<br /><i>con nosotros.</i></h2><p>Déjanos tus datos y conversemos sobre la próxima edición.</p><div className="signup-details"><span><b>Formato</b>Virtual en vivo</span><span><b>Duración</b>3 horas</span><span><b>Aporte</b>Solidario</span></div></div><form className="signup-form" onSubmit={handleSubmit}><div className="form-top"><span>Hablemos de tu desafío</span><span>01 / 03</span></div><label>Tu nombre<input required name="name" type="text" placeholder="Escribe tu nombre" /></label><label>Tu correo<input required name="email" type="email" placeholder="nombre@organizacion.org" /></label><label>Organización <small>opcional</small><input name="organization" type="text" placeholder="¿Desde dónde vienes?" /></label><button className="coral-button" type="submit">Quiero recibir información <ArrowUp size={18} /></button><p className="privacy">Podrás abrir el mensaje en tu correo y decidir si lo envías.</p></form></div></section>

        <section id="preguntas" className="faq-section shell"><div className="faq-heading"><div className="section-index">06 <span></span> ANTES DE ENTRAR</div><h2>Lo que<br /><i>quieras saber.</i></h2><button type="button" className="faq-contact" onClick={openQuestion}>¿Tienes otra pregunta? <Arrow /></button></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={faqOpen === index ? 'faq is-open' : 'faq'} key={question}><button onClick={() => setFaqOpen(faqOpen === index ? -1 : index)} aria-expanded={faqOpen === index}><span>{question}</span><Plus /></button><div className="faq-answer"><p>{answer}</p></div></div>)}</div></section>
      </main>

      <footer className="footer"><div className="shell footer-main"><div><a href="#top" className="brand footer-brand" onClick={(e) => { e.preventDefault(); goTo('top') }} aria-label="Escuela para el Desarrollo, volver al inicio"><img src="/logo-escuela-negativo.png" alt="Escuela para el Desarrollo" /></a><p>Formación, encuentro e innovación<br />para transformar desde los territorios.</p></div><div className="footer-links"><div><span>Explora</span><a href="#idea">La idea</a><a href="#movimientos">El recorrido</a><a href="#preguntas">Preguntas</a></div><div><span>Conversemos</span><button type="button" className="footer-contact" onClick={openQuestion}>{CONTACT_EMAIL}</button><a href="https://www.escuela.org.pe/" target="_blank" rel="noreferrer">escuela.org.pe <ArrowUp size={14} /></a><small>Lima, Perú</small></div></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Escuela para el Desarrollo</span><span>Una clase para mover lo posible ↗</span></div></footer>
      {contactDraft && <dialog ref={dialogRef} className="mail-dialog" onClose={() => setContactDraft(null)} onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current.close() }} aria-labelledby="mail-dialog-title">
        <div className="mail-dialog-head"><span>CONTACTO / ESCUELA PARA EL DESARROLLO</span><button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar">×</button></div>
        <h2 id="mail-dialog-title">Tu mensaje está listo.</h2>
        <p>Elige cómo abrir tu correo. El mensaje no se envía hasta que tú pulses Enviar.</p>
        <div className="mail-options"><a href={gmailUrl} target="_blank" rel="noopener noreferrer">Abrir en Gmail <ArrowUp size={16} /></a><a href={outlookUrl} target="_blank" rel="noopener noreferrer">Abrir en Outlook.com <ArrowUp size={16} /></a></div>
        <label htmlFor="prepared-message">O copia el mensaje y envíalo desde tu correo</label>
        <textarea id="prepared-message" ref={messageRef} readOnly value={messageText} onFocus={(event) => event.target.select()} />
        <button type="button" className="copy-message" onClick={copyMessage}>{copied === true ? 'Mensaje copiado' : copied === 'selected' ? 'Seleccionado: pulsa Ctrl+C' : 'Copiar mensaje'}</button>
      </dialog>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
