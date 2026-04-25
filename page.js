"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarHeart,
  ChevronDown,
  ChevronRight,
  Clock3,
  Gift,
  HeartHandshake,
  Leaf,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55 },
};

const products = [
  "Antifaz de descanso",
  "Roll-on relajante",
  "Spray aromático",
  "Manta suave",
  "Kit pausa en casa",
  "Audífonos de aislamiento",
];

const corporateBenefits = [
  "Aniversarios y hitos de empresa",
  "Jornadas de bienestar y team building",
  "Ferias internas y activaciones de marca empleadora",
  "Cierres de año y experiencias de agradecimiento",
  "Kits corporativos para colaboradores",
  "Formatos escalables para eventos recurrentes",
];

const healthBenefits = [
  "Mejora la experiencia de espera",
  "Aporta contención y baja estimulación",
  "Refuerza la percepción de cuidado",
  "Se adapta a espacios existentes",
  "Permite pilotos antes de convenios largos",
  "Diferencia al centro frente a soluciones abiertas",
];

const eventTypes = [
  "Cumpleaños y celebraciones",
  "Día de la madre",
  "Campeonatos de pádel",
  "Eventos de colegios",
  "Ferias y activaciones",
  "Cierres de año",
];

const faqs = [
  {
    q: "¿Cuánto dura la experiencia?",
    a: "Tenemos formatos de 15 y 30 minutos, además de propuestas especiales para empresas, clínicas, colegios y eventos.",
  },
  {
    q: "¿Cómo se higienizan los elementos?",
    a: "Aplicamos un protocolo entre usuarios con desinfección de superficies, limpieza de audífonos, recambio de fundas de antifaz y control de mantas y accesorios.",
  },
  {
    q: "¿Pueden adaptar un espacio fijo en una clínica o empresa?",
    a: "Sí. Podemos partir con un piloto y luego evolucionar hacia un corner privado o una instalación de mayor permanencia.",
  },
  {
    q: "¿Se puede incluir regalo o kit?",
    a: "Sí. Diseñamos kits para continuidad en casa, regalos corporativos o experiencias especiales en eventos y celebraciones.",
  },
];

function SectionHeader({ eyebrow, title, text }) {
  return (
    <motion.div {...fadeUp} style={{ maxWidth: 840 }}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="title">{title}</h2>
      {text ? <p className="text" style={{ marginTop: 18 }}>{text}</p> : null}
    </motion.div>
  );
}

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={onToggle}>
        <span>{item.q}</span>
        <ChevronDown size={18} style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "0.2s" }} />
      </button>
      {isOpen ? <div className="faq-answer">{item.a}</div> : null}
    </div>
  );
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#home">
            <div className="brand-title">EsPaz&amp;Ohm</div>
            <div className="brand-subtitle">Pausas de bienestar con atmósfera, privacidad y continuidad</div>
          </a>

          <nav className="nav-links">
            <a className="nav-link" href="#home">Home</a>
            <a className="nav-link" href="#empresas">Empresas</a>
            <a className="nav-link" href="#clinicas">Clínicas</a>
            <a className="nav-link" href="#eventos">Eventos</a>
            <a className="nav-link" href="#productos">Productos</a>
            <a className="nav-link" href="#contacto">Contacto</a>
          </nav>

          <div className="nav-cta">
            <a className="btn btn-primary" href="#contacto">Reservar / Cotizar</a>
          </div>

          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menú">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen ? (
          <div className="mobile-menu">
            <div className="container mobile-links">
              <a className="nav-link" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
              <a className="nav-link" href="#empresas" onClick={() => setMenuOpen(false)}>Empresas</a>
              <a className="nav-link" href="#clinicas" onClick={() => setMenuOpen(false)}>Clínicas</a>
              <a className="nav-link" href="#eventos" onClick={() => setMenuOpen(false)}>Eventos</a>
              <a className="nav-link" href="#productos" onClick={() => setMenuOpen(false)}>Productos</a>
              <a className="nav-link" href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
              <a className="btn btn-primary" href="#contacto" onClick={() => setMenuOpen(false)}>Reservar / Cotizar</a>
            </div>
          </div>
        ) : null}
      </header>

      <section id="home" className="hero">
        <div className="container hero-grid">
          <motion.div {...fadeUp}>
            <div className="pill">Bienestar inmersivo · Chicureo</div>
            <h1 className="hero-title">Un espacio cuidadosamente diseñado para pausar, soltar y volver mejor.</h1>
            <p className="hero-text">
              EsPaz&amp;Ohm transforma unos minutos de pausa en una experiencia de bienestar con sillón de masaje, audio inmersivo, aromaterapia, privacidad y un retorno suave que prolonga la sensación de calma más allá de la sesión.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contacto">Reservar una experiencia</a>
              <a className="btn btn-secondary" href="#contacto">Solicitar propuesta comercial</a>
            </div>
            <div className="hero-meta">
              <span className="meta-item"><Clock3 size={16} /> Sesiones de 15 y 30 min</span>
              <span className="meta-item"><ShieldCheck size={16} /> Protocolo e higienización</span>
              <span className="meta-item"><MapPin size={16} /> En terreno y formatos especiales</span>
            </div>
          </motion.div>

          <motion.div {...fadeUp}>
            <div className="feature-shell">
              <div className="feature-gradient">
                <div className="feature-overlay">
                  <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#5c554b" }}>
                    <Sparkles size={18} /> Experiencia inmersiva
                  </div>
                  <div className="grid">
                    <div className="soft-box">Sillón de masaje gravedad cero</div>
                    <div className="soft-box">Audio guiado y ambiente contenido</div>
                    <div className="soft-box">Retorno suave y continuidad</div>
                  </div>
                  <div style={{ color: "#5c554b", fontSize: 14 }}>Privacidad, atmósfera y relajo real.</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="La propuesta"
            title="Una experiencia breve, sensorial y memorable para personas, empresas y espacios de cuidado."
            text="Nuestro modelo combina bienestar, diseño y operación estandarizada para ofrecer una pausa premium en formatos individuales, corporativos, clínicos y eventos especiales, además de una línea de productos para dar continuidad a la experiencia."
          />

          <div className="grid cards-4">
            {[
              ["1. Bienvenida", "Recepción amable, instrucciones simples y un ambiente que invita a bajar el ritmo desde el primer minuto."],
              ["2. Inmersión", "Sillón de masaje, audio guiado, aromaterapia y una atmósfera contenida para desconectar del exterior."],
              ["3. Cierre", "La salida se hace con suavidad, respetando el ritmo de cada persona y evitando un regreso brusco al entorno."],
              ["4. Continuidad", "El retorno suave abre espacio para hidratarse, evaluar la experiencia y conocer productos o formatos complementarios."],
            ].map(([title, text]) => (
              <motion.div key={title} {...fadeUp} className="card card-pad">
                <h3 style={{ margin: 0, fontSize: 22 }}>{title}</h3>
                <p className="text" style={{ marginTop: 14 }}>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="empresas" className="section section-muted">
        <div className="container">
          <SectionHeader
            eyebrow="Empresas"
            title="Bienestar corporativo con una propuesta premium, cálida y fácil de activar."
            text="Diseñamos experiencias para aniversarios, team building, ferias internas, cierre de año y activaciones de marca empleadora, con una ejecución cuidada y la opción de sumar kits corporativos para prolongar el impacto."
          />

          <div className="grid cards-2">
            <motion.div {...fadeUp} className="card card-pad">
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#5f584e" }}>
                <BriefcaseBusiness size={20} /> Formatos corporativos
              </div>
              <div className="chips">
                {corporateBenefits.map((item) => (
                  <div className="chip" key={item}>{item}</div>
                ))}
              </div>
              <p className="text" style={{ marginTop: 20 }}>
                Cada activación puede incluir experiencia en terreno, evaluación rápida, captura de interés para futuras acciones internas y un kit pausa en casa para prolongar el bienestar más allá del evento.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="card card-pad dark-card">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Gift size={20} /> Kit corporativo
              </div>
              <h3 className="title" style={{ fontSize: 38, marginTop: 18 }}>Un regalo corporativo que sí se recuerda.</h3>
              <p className="text" style={{ marginTop: 18 }}>
                Complementa la activación con un kit EsPaz&amp;Ohm en casa: antifaz, spray, roll-on, manta u otros productos seleccionados según el presupuesto, el perfil del equipo y el tipo de hito que la empresa quiera reforzar.
              </p>
              <div style={{ marginTop: 26 }}>
                <a className="btn" style={{ background: "white", color: "#1f1a15" }} href="#contacto">Solicitar propuesta corporativa</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="clinicas" className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Clínicas y salud"
            title="Una propuesta de bienestar que acompaña la espera con privacidad y cuidado."
            text="EsPaz&Ohm puede integrarse a clínicas y centros médicos como una experiencia diseñada para pacientes y acompañantes en contextos de espera, aportando contención, baja estimulación y una sensación real de resguardo."
          />

          <div className="grid cards-2">
            <motion.div {...fadeUp} className="card card-pad">
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#5f584e" }}>
                <Stethoscope size={20} /> Modelo corner privado
              </div>
              <p className="text" style={{ marginTop: 16 }}>
                A diferencia de formatos abiertos y expuestos, EsPaz&amp;Ohm puede adecuar un espacio que mantenga privacidad, silencio visual, sensación de resguardo y continuidad con el estándar de cuidado que un centro de salud quiere transmitir.
              </p>
              <div className="grid" style={{ marginTop: 18 }}>
                {[
                  "Pacientes en espera de procedimientos",
                  "Acompañantes en espera prolongada",
                  "Pilotos mensuales o convenios de largo plazo",
                ].map((item) => (
                  <div key={item} className="chip">{item}</div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="card card-pad" style={{ background: "#f2ede4" }}>
              <h3 className="title" style={{ fontSize: 38 }}>Qué gana el centro de salud</h3>
              <div className="chips">
                {healthBenefits.map((item) => (
                  <div key={item} className="card" style={{ padding: 16, borderRadius: 18 }}>{item}</div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="eventos" className="section section-muted">
        <div className="container">
          <SectionHeader
            eyebrow="Eventos"
            title="Experiencias memorables para celebraciones, marcas y comunidad local."
            text="Desde cumpleaños y día de la madre hasta campeonatos de pádel, colegios, cafés y activaciones territoriales desde Chicureo, EsPaz&Ohm crea un espacio donde los adultos también pueden detenerse, respirar y reconectarse."
          />

          <div className="grid cards-2">
            <motion.div {...fadeUp} className="card card-pad">
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#5f584e" }}>
                <CalendarHeart size={20} /> Tipos de evento
              </div>
              <div className="chips">
                {eventTypes.map((item) => (
                  <div className="chip" key={item}>{item}</div>
                ))}
              </div>
              <p className="text" style={{ marginTop: 20 }}>
                Así como muchos eventos integran experiencias para entretener a los niños, EsPaz&amp;Ohm propone un espacio pensado para que los adultos también puedan pausar, respirar y volver mejor a la conversación, al encuentro o a la celebración.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="card card-pad dark-card">
              <h3 className="title" style={{ fontSize: 38, marginTop: 0 }}>Cierre amable y continuidad</h3>
              <p className="text" style={{ marginTop: 18 }}>
                El cierre puede incluir té o café, evaluación en iPad, captura de celular a cambio de un beneficio para la próxima experiencia y difusión de próximos eventos o promociones.
              </p>
              <div className="grid" style={{ marginTop: 20, gap: 12 }}>
                {[
                  "Evaluación rápida",
                  "Descuento para próxima sesión",
                  "Base de contactos",
                  "Difusión de nuevos formatos",
                ].map((item) => (
                  <div key={item} className="dark-chip chip" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <ChevronRight size={16} /> {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="productos" className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Productos"
            title="Lleva la experiencia contigo, a tu casa o a tu trabajo."
            text="Nuestra línea de productos permite extender la sensación de pausa más allá de la sesión y crear una continuidad natural entre la experiencia vivida, la recompra y el regalo consciente."
          />

          <div className="grid cards-2">
            <motion.div {...fadeUp} className="card card-pad dark-card">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <ShoppingBag size={20} /> Línea EsPaz&amp;Ohm
              </div>
              <div className="chips">
                {products.map((product) => (
                  <div key={product} className="dark-chip chip">{product}</div>
                ))}
              </div>
              <p className="text" style={{ marginTop: 20 }}>
                Estos productos pueden presentarse al final de la experiencia, integrarse en kits para empresas o convertirse en un regalo cuidado y coherente dentro de celebraciones y eventos especiales.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="card card-pad">
              <h3 className="title" style={{ fontSize: 38, marginTop: 0 }}>Cómo se presentan</h3>
              <div className="grid" style={{ marginTop: 22 }}>
                {[
                  "Vitrina sutil en el retorno suave",
                  "Kits corporativos para colaboradores",
                  "Regalos para celebraciones y eventos",
                  "Continuidad de la experiencia en casa",
                ].map((item) => (
                  <div key={item} className="chip">{item}</div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeader
            eyebrow="Preguntas frecuentes"
            title="Todo pensado para que se sienta simple, premium y humano."
          />
          <motion.div {...fadeUp} className="card card-pad faq">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.q}
                item={item}
                isOpen={openFaq === index}
                onToggle={() => setOpenFaq(openFaq === index ? -1 : index)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <section id="contacto" className="section">
        <div className="container">
          <motion.div {...fadeUp} className="card dark-card card-pad contact-wrap">
            <div className="contact-grid">
              <div>
                <p className="eyebrow" style={{ color: "#bdb5aa" }}>Contacto</p>
                <h2 className="title" style={{ color: "white" }}>Conversemos sobre tu experiencia, evento o alianza.</h2>
                <p className="text" style={{ marginTop: 18 }}>
                  Diseñamos propuestas para personas, empresas, celebraciones, colegios, campeonatos y centros médicos, siempre cuidando privacidad, atmósfera, higiene y continuidad en la experiencia.
                </p>
              </div>

              <div className="contact-box">
                <div className="grid" style={{ gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Phone size={18} /> WhatsApp / reservas</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}><MapPin size={18} /> Chicureo · Santiago</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Leaf size={18} /> Experiencias, kits y propuestas comerciales</div>
                </div>

                <div className="contact-actions">
                  <a className="btn" style={{ background: "white", color: "#1f1a15" }} href="https://wa.me/56900000000?text=Hola%2C%20quiero%20cotizar%20EsPaz%26Ohm" target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a>
                  <a className="btn btn-secondary" style={{ color: "white", borderColor: "rgba(255,255,255,0.22)" }} href="mailto:espazyohm@gmail.com">Solicitar propuesta</a>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="footer-note">EsPaz&amp;Ohm · Bienestar inmersivo con atmósfera, privacidad y continuidad.</div>
        </div>
      </section>
    </main>
  );
}
