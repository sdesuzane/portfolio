import { Fragment, useEffect, useRef, useState } from 'react'
import { useReveal, useActiveSection, useTheme } from './hooks.js'
import { useLang } from './i18n.jsx'
import Portrait from './Portrait.jsx'
import Badge from './Badge.jsx'
import StackIcon from './StackIcon.jsx'
import { isValidEmail } from './email.js'

const NAV_IDS = ['sobre', 'projetos', 'experiencia', 'stack', 'formacao']
const SPY_IDS = ['top', ...NAV_IDS, 'contato']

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

function SectionHead({ title, id, hideTitle = false }) {
  return (
    <Reveal as="header" className={`section-head${hideTitle ? ' is-hidden' : ''}`}>
      <h2 id={id} className={hideTitle ? 'sr-only' : undefined}>{title}</h2>
    </Reveal>
  )
}

function ThemeIcon({ dark }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {dark ? (
        <>
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
      )}
    </svg>
  )
}

function Header({ theme, toggleTheme }) {
  const { lang, setLang, t } = useLang()
  const active = useActiveSection(SPY_IDS)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const close = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  return (
    <header className="topbar">
      <a href="#top" className="logo" aria-label={t.home}>
        su<span className="logo-tag mono">dev</span>
      </a>
      <nav id="menu" className={open ? 'open' : ''} aria-label={t.navLabel}>
        {NAV_IDS.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
            {t.nav[id]}
          </a>
        ))}
        <a className="nav-contact" href="#contato" onClick={() => setOpen(false)}>
          {t.contactBtn}
        </a>
      </nav>
      <div className="tools">
        <div className="lang" role="group" aria-label={t.langLabel}>
          <button type="button" aria-pressed={lang === 'pt'} title={t.langPt} onClick={() => setLang('pt')}>
            PT
          </button>
          <button type="button" aria-pressed={lang === 'en'} title={t.langEn} onClick={() => setLang('en')}>
            EN
          </button>
        </div>
        <button className="theme-btn" onClick={toggleTheme} aria-label={t.themeLabel}>
          <ThemeIcon dark={theme === 'dark'} />
        </button>
        <a className="nav-cta" href="#contato">
          {t.contactBtn}
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={t.menu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  const { t, c } = useLang()
  const { profile } = c
  const words = profile.headline.split(' ')
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
      <p className="status hero-in" style={{ '--d': '0ms' }}>
        <span className="pulse" /> {profile.status}
      </p>
      <h1 aria-label={profile.headline} key={profile.headline}>
        {words.map((w, i) => (
          <Fragment key={i}>
            {i === 5 && <br aria-hidden="true" />}
            <span className="word" aria-hidden="true">
              <span style={{ '--d': `${120 + i * 70}ms` }}>{w}&nbsp;</span>
            </span>
          </Fragment>
        ))}
      </h1>
      <p className="lead hero-in" style={{ '--d': '700ms' }}>
        {profile.intro}
      </p>
      <div className="cta hero-in" style={{ '--d': '820ms' }}>
        <a className="btn primary" href="#projetos">
          {t.viewProjects} <span aria-hidden>→</span>
        </a>
        <a className="btn" href="#contato">
          {t.letsTalk}
        </a>
        <a className="btn" href={`${import.meta.env.BASE_URL}${t.cvFile}`} download>
          {t.downloadCv} <span aria-hidden>↓</span>
        </a>
      </div>
      </div>
      <Badge />
    </section>
  )
}

function About() {
  const { t, c } = useLang()
  const { profile, stats } = c
  return (
    <section id="sobre" className="section about" aria-labelledby="t-sobre">
      <SectionHead title={t.about} id="t-sobre" />
      <div className="about-top">
        <Reveal className="about-photo">
          <Portrait
            src={`${import.meta.env.BASE_URL}foto-corpo.webp`}
            reveal={`${import.meta.env.BASE_URL}lux-cut.webp`}
            alt={t.portraitAlt(profile.name)}
          />
        </Reveal>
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
  const { t } = useLang()
  if (project.image) {
    return <img src={project.image} alt={t.shot(project.title)} loading="lazy" />
  }
  return (
    <div className="ph" aria-hidden="true">
      <span>{project.title.slice(0, 1)}</span>
      <small className="mono">{t.imageSoon}</small>
    </div>
  )
}

function ProjectLinks({ links, focusable = true }) {
  const { t } = useLang()
  if (!links.live && !links.repo) return null
  const tab = focusable ? undefined : -1
  return (
    <div className="p-links">
      {links.live && (
        <a href={links.live} target="_blank" rel="noreferrer" tabIndex={tab}>
          {t.viewLive} ↗
        </a>
      )}
      {links.repo && (
        <a href={links.repo} target="_blank" rel="noreferrer" tabIndex={tab}>
          {t.repo} ↗
        </a>
      )}
    </div>
  )
}

function ProjectDialog({ project, onClose }) {
  const { t } = useLang()
  const ref = useRef(null)
  useEffect(() => {
    ref.current.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className="p-dialog"
      aria-labelledby="p-dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <button type="button" className="cf-btn p-close" onClick={() => ref.current.close()} aria-label={t.close}>
        ✕
      </button>
      <div className="media">
        <ProjectMedia project={project} />
      </div>
      <div className="body">
        <p className="mono eyebrow">
          {project.context} · {project.year}
        </p>
        <h3 id="p-dialog-title">
          {project.title}
          {project.badge && <span className="badge mono">{project.badge}</span>}
        </h3>
        <p className="sub">{project.subtitle}</p>
        <p>{project.summary}</p>
        {project.highlights && (
          <ul>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <ProjectLinks links={project.links} />
      </div>
    </dialog>
  )
}

function Projects() {
  const { t, c } = useLang()
  const list = c.projects.filter((p) => p.carousel)
  const others = c.projects.filter((p) => !p.carousel)
  const n = list.length
  const [idx, setIdx] = useState(0)
  const [all, setAll] = useState(false)
  const [openTitle, setOpenTitle] = useState(null)
  const opened = c.projects.find((p) => p.title === openTitle)
  const drag = useRef({ x: 0, down: false, moved: false })
  const go = (d) => setIdx((i) => (i + d + n) % n)
  const rel = (i) => {
    let o = (i - idx) % n
    if (o > n / 2) o -= n
    if (o < -n / 2) o += n
    return o
  }
  const onDown = (e) => {
    drag.current = { x: e.clientX, down: true, moved: false }
  }
  const onMove = (e) => {
    const d = drag.current
    if (d.down && Math.abs(e.clientX - d.x) > 8) d.moved = true
  }
  const onUp = (e) => {
    const d = drag.current
    if (!d.down) return
    d.down = false
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  const pad = (v) => String(v).padStart(2, '0')

  return (
    <section id="projetos" className="section" aria-labelledby="t-projetos">
      <SectionHead title={t.projects} id="t-projetos" />

      <Reveal className="coverflow">
        <div
          className="cf-stage"
          role="group"
          aria-roledescription="carousel"
          aria-label={t.projects}
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => (drag.current.down = false)}
          onClickCapture={(e) => {
            if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false }
          }}
        >
          {list.map((p, i) => {
            const o = rel(i)
            const a = Math.abs(o)
            const center = o === 0
            return (
              <article
                key={p.image || p.title + i}
                className={`cf-card${center ? ' is-center' : ''}`}
                style={{ '--o': o, '--a': a, display: a > 2 ? 'none' : undefined, pointerEvents: a > 1 ? 'none' : undefined }}
                aria-hidden={!center}
                aria-label={`${i + 1} / ${n}`}
                onClick={() => !center && setIdx(i)}
              >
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
                  <p className="cf-sum">{p.summary}</p>
                  <button type="button" className="p-more" tabIndex={center ? undefined : -1} onClick={() => setOpenTitle(p.title)}>
                    {t.more}
                  </button>
                  <ul className="tags">
                    {p.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <ProjectLinks links={p.links} focusable={center} />
                </div>
              </article>
            )
          })}
        </div>

        <div className="cf-nav">
          <button type="button" className="cf-btn" onClick={() => go(-1)} aria-label={t.prev}>
            ←
          </button>
          <span className="mono cf-count" aria-live="polite">
            {pad(idx + 1)} / {pad(n)}
          </span>
          <button type="button" className="cf-btn" onClick={() => go(1)} aria-label={t.next}>
            →
          </button>
        </div>
      </Reveal>

      <div className="all-toggle">
        <button type="button" className="btn" aria-expanded={all} aria-controls="todos" onClick={() => setAll((v) => !v)}>
          {all ? t.seeLess : t.seeAll(others.length)}
        </button>
      </div>
      <ul id="todos" className="all-grid" hidden={!all}>
        {others.map((p) => (
          <li key={p.title}>
            <button type="button" onClick={() => setOpenTitle(p.title)}>
              <span className="media">
                <ProjectMedia project={p} />
              </span>
              <span className="all-info">
                <span className="mono eyebrow">{p.year}</span>
                <strong>{p.title}</strong>
                <span className="all-sub">{p.subtitle}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {opened && <ProjectDialog project={opened} onClose={() => setOpenTitle(null)} />}
    </section>
  )
}

function Experience() {
  const { t, c } = useLang()
  return (
    <section id="experiencia" className="section" aria-labelledby="t-exp">
      <SectionHead title={t.experience} id="t-exp" />
      <ol className="timeline">
        {c.experience.map((e, i) => (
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
  const { t, c } = useLang()
  const all = c.stack.flatMap((g) => g.items)
  return (
    <section id="stack" className="section" aria-labelledby="t-stack">
      <SectionHead title={t.stack} id="t-stack" />
      <div className="marquee" aria-hidden="true">
        <div>
          {[...all, ...all].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
      <div className="stack-grid">
        {c.stack.map((g, i) => (
          <Reveal key={i} delay={i * 70} className="stack-card">
            <div className="stack-head">
              <h3>{g.group}</h3>
            </div>
            <ul className="skills">
              {g.items.map((item) => (
                <StackIcon key={item} name={item} />
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Education() {
  const { t, c } = useLang()
  const certs = c.certifications
    .map((cert) => {
      const [, name, school = '', year = ''] = cert.match(/^(.*) · (.*?)\s*\((\d{4})\)$/) ?? [null, cert]
      return { name: name.trim(), school, year }
    })
    .sort((a, b) => b.year - a.year)
  return (
    <section id="formacao" className="section" aria-labelledby="t-form">
      <SectionHead title={t.education} id="t-form" />
      <div className="edu">
        {c.education.map((e, i) => (
          <Reveal key={i} delay={i * 60} className="edu-item">
            <span className="mono eyebrow">{e.period}</span>
            <h3>{e.title}</h3>
            <p>
              {e.place} — {e.note}
            </p>
          </Reveal>
        ))}
      </div>
      <Reveal className="certs">
        <h3>{t.certs}</h3>
        <ul>
          {certs.map((cert) => (
            <li key={cert.name}>
              <span className="cert-year mono">{cert.year}</span>
              <strong>{cert.name}</strong>
              <span className="cert-school">{cert.school}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

function ContactForm({ endpoint }) {
  const { t } = useLang()
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('_gotcha')) return
    setStatus('sending')
    if (!(await isValidEmail(data.get('email').trim()))) {
      setStatus('invalid')
      form.elements.email.focus()
      return
    }
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="row">
        <label>
          <span className="mono eyebrow">{t.fName}</span>
          <input name="name" type="text" required autoComplete="name" maxLength={100} placeholder={t.fNamePh} />
        </label>
        <label>
          <span className="mono eyebrow">{t.fEmail}</span>
          <input name="email" type="email" required autoComplete="email" maxLength={120} placeholder={t.fEmailPh} />
        </label>
      </div>
      <label>
        <span className="mono eyebrow">{t.fMsg}</span>
        <textarea name="message" rows={5} required maxLength={3000} placeholder={t.fMsgPh} />
      </label>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form-foot">
        <button className="btn primary" type="submit" disabled={status === 'sending' || !endpoint}>
          {status === 'sending' ? t.sending : t.send} <span aria-hidden>→</span>
        </button>
        <p className="form-msg" role="status" aria-live="polite">
          {!endpoint && t.notConfigured}
          {status === 'ok' && t.sent}
          {status === 'error' && t.failed}
          {status === 'invalid' && t.badEmail}
        </p>
      </div>
    </form>
  )
}

function Contact() {
  const { t, c } = useLang()
  const { linkedin, github, formEndpoint } = c.profile.links
  return (
    <section id="contato" className="section contact" aria-labelledby="t-contato">
      <SectionHead title={t.contact} id="t-contato" hideTitle />
      <Reveal as="p" className="big">
        {t.contactLead}
        <br />
        <em>{t.contactEm}</em>
      </Reveal>
      <Reveal delay={80}>
        <ContactForm endpoint={formEndpoint} />
      </Reveal>
      <Reveal delay={120} className="cta">
        <a className="btn" href={linkedin} target="_blank" rel="noreferrer">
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
  const { t, c } = useLang()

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
        <span>
          © {new Date().getFullYear()} {c.profile.name}
        </span>
        <nav aria-label={t.footerNav}>
          <a href={c.profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {c.profile.links.github && (
            <a href={c.profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          <a href={`${import.meta.env.BASE_URL}${t.cvFile}`} download>
            {t.resume}
          </a>
          <a href="#top">{t.backToTop} ↑</a>
        </nav>
      </footer>
    </>
  )
}
