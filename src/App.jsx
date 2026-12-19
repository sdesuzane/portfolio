import { useEffect } from 'react'
import {
  profile,
  stats,
  stack,
  experience,
  projects,
  education,
  certifications,
} from './data.js'
import { useReveal, useActiveSection, useTheme } from './hooks.js'

const NAV = [
  ['sobre', 'Sobre'],
  ['projetos', 'Projetos'],
  ['experiencia', 'Experiência'],
  ['stack', 'Stack'],
  ['formacao', 'Formação'],
  ['contato', 'Contato'],
]

function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, shown] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

function SectionHead({ index, title, id }) {
  return (
    <Reveal as="header" className="section-head">
      <span className="mono eyebrow">{index}</span>
      <h2 id={id}>{title}</h2>
    </Reveal>
  )
}

function Header({ theme, toggleTheme }) {
  const active = useActiveSection(NAV.map(([id]) => id))
  return (
    <header className="topbar">
      <a href="#top" className="logo" aria-label="Início">
        suzane<span>.</span>
      </a>
      <nav aria-label="Principal">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
            {label}
          </a>
        ))}
      </nav>
      <button className="theme-btn" onClick={toggleTheme} aria-label="Alternar tema claro/escuro">
        {theme === 'dark' ? '☀' : '☾'}
      </button>
    </header>
  )
}

function Hero() {
  const words = profile.headline.split(' ')
  return (
    <section className="hero" id="top">
      <p className="mono eyebrow hero-in" style={{ '--d': '0ms' }}>
        <span className="pulse" /> {profile.status}
      </p>
      <h1 aria-label={profile.headline}>
        {words.map((w, i) => (
          <span className="word" key={i} aria-hidden="true">
            <span style={{ '--d': `${120 + i * 70}ms` }}>{w}&nbsp;</span>
          </span>
        ))}
      </h1>
      <p className="lead hero-in" style={{ '--d': '700ms' }}>
        <strong>{profile.name}</strong> · {profile.location}. {profile.intro}
      </p>
      <div className="cta hero-in" style={{ '--d': '820ms' }}>
        <a className="btn primary" href="#projetos">
          Ver projetos <span aria-hidden>→</span>
        </a>
        <a className="btn" href="#contato">
          Vamos conversar
        </a>
      </div>
      <a href="#sobre" className="scroll-hint mono hero-in" style={{ '--d': '1000ms' }}>
        role
        <i />
      </a>
    </section>
  )
}

function About() {
  return (
    <section id="sobre" className="section about" aria-labelledby="t-sobre">
      <SectionHead index="01" title="Sobre" id="t-sobre" />
      <div className="about-grid">
        <div>
          {profile.about.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 90} className="prose">
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="facts">
          {profile.facts.map((f) => (
            <div key={f.label}>
              <span className="mono eyebrow">{f.label}</span>
              <strong>{f.value}</strong>
            </div>
          ))}
        </Reveal>
      </div>
      <div className="stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="stat">
            <b>{s.value}</b>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ProjectMedia({ project }) {
  if (project.image) {
    return <img src={project.image} alt={`Captura de tela do projeto ${project.title}`} loading="lazy" />
  }
  return (
    <div className="ph" aria-hidden="true">
      <span>{project.title.slice(0, 1)}</span>
      <small className="mono">imagem em breve</small>
    </div>
  )
}

function ProjectLinks({ links }) {
  if (!links.live && !links.repo) return null
  return (
    <div className="p-links">
      {links.live && (
        <a href={links.live} target="_blank" rel="noreferrer">
          Ver online ↗
        </a>
      )}
      {links.repo && (
        <a href={links.repo} target="_blank" rel="noreferrer">
          Repositório ↗
        </a>
      )}
    </div>
  )
}

function tilt(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  return (
    <section id="projetos" className="section" aria-labelledby="t-projetos">
      <SectionHead index="02" title="Projetos" id="t-projetos" />

      {featured.map((p) => (
        <Reveal as="article" key={p.title} className="card featured" onMouseMove={tilt}>
          <div className="media">
            <ProjectMedia project={p} />
          </div>
          <div className="body">
            <p className="mono eyebrow">
              Destaque · {p.context} · {p.year}
            </p>
            <h3>{p.title}</h3>
            <p className="sub">{p.subtitle}</p>
            <p>{p.summary}</p>
            {p.highlights && (
              <ul>
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <ul className="tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <ProjectLinks links={p.links} />
          </div>
        </Reveal>
      ))}

      <div className="grid">
        {rest.map((p, i) => (
          <Reveal as="article" key={p.title} delay={(i % 2) * 90} className="card" onMouseMove={tilt}>
            <div className="media">
              <ProjectMedia project={p} />
            </div>
            <div className="body">
              <p className="mono eyebrow">
                {p.context} · {p.year}
              </p>
              <h3>
                {p.title}
                {p.badge && <span className="badge mono">{p.badge}</span>}
              </h3>
              <p className="sub">{p.subtitle}</p>
              <p>{p.summary}</p>
              <ul className="tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <ProjectLinks links={p.links} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experiencia" className="section" aria-labelledby="t-exp">
      <SectionHead index="03" title="Experiência" id="t-exp" />
      <ol className="timeline">
        {experience.map((e, i) => (
          <Reveal as="li" key={i} delay={i * 60}>
            <div className="when mono">
              {e.period}
              <small>{e.place}</small>
            </div>
            <div>
              <h3>
                {e.role} <span>· {e.company}</span>
              </h3>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

function Stack() {
  const all = stack.flatMap((g) => g.items)
  return (
    <section id="stack" className="section" aria-labelledby="t-stack">
      <SectionHead index="04" title="Stack" id="t-stack" />
      <div className="marquee" aria-hidden="true">
        <div>
          {[...all, ...all].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
      <div className="stack-grid">
        {stack.map((g, i) => (
          <Reveal key={g.group} delay={i * 70} className="stack-card">
            <h3 className="mono eyebrow">{g.group}</h3>
            <ul className="tags">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="formacao" className="section" aria-labelledby="t-form">
      <SectionHead index="05" title="Formação" id="t-form" />
      <div className="edu">
        <div>
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 60} className="edu-item">
              <span className="mono eyebrow">{e.period}</span>
              <h3>{e.title}</h3>
              <p>
                {e.place} — {e.note}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="certs">
          <h3 className="mono eyebrow">Certificações</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const { linkedin, github, email } = profile.links
  return (
    <section id="contato" className="section contact" aria-labelledby="t-contato">
      <SectionHead index="06" title="Contato" id="t-contato" />
      <Reveal as="p" className="big">
        Tem uma vaga ou um projeto em mente? <em>Vamos conversar.</em>
      </Reveal>
      <Reveal delay={100} className="cta">
        {email && (
          <a className="btn primary" href={`mailto:${email}`}>
            {email}
          </a>
        )}
        <a className={`btn ${email ? '' : 'primary'}`} href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        {github && (
          <a className="btn" href={github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        )}
      </Reveal>
    </section>
  )
}

export default function App() {
  const [theme, toggleTheme] = useTheme()

  // brilho que segue o cursor
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      document.documentElement.style.setProperty('--cx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--cy', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <>
      <div className="glow" aria-hidden="true" />
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Stack />
        <Education />
        <Contact />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="mono">Feito com React + Vite</span>
      </footer>
    </>
  )
}
