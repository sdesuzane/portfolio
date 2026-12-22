import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as pt from './data.js'
import {
  profileEn,
  stackEn,
  experienceEn,
  projectsEn,
  educationEn,
  certificationsEn,
} from './data.en.js'
import { ui } from './ui.js'

const Ctx = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'pt' || saved === 'en') return saved
  } catch {}
  return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

// tempo desde 'AAAA-MM' até hoje, contando o mês de entrada (como o LinkedIn),
// só em anos completos: "1+ ano", "2+ anos" / "1+ year", "2+ years"
function tenure(since, lang, now = new Date()) {
  const [y0, m0] = since.split('-').map(Number)
  const total = (now.getFullYear() - y0) * 12 + (now.getMonth() + 1 - m0) + 1
  const y = Math.floor(total / 12)
  if (y === 0) {
    return lang === 'pt' ? `${total} ${total === 1 ? 'mês' : 'meses'}` : `${total} ${total === 1 ? 'month' : 'months'}`
  }
  const unit = lang === 'pt' ? (y === 1 ? 'ano' : 'anos') : (y === 1 ? 'year' : 'years')
  return `${y}+ ${unit}`
}

// formado? (a partir do dia da formatura, 00h do horário local)
function isGraduated(now = new Date()) {
  const [y, m, d] = pt.graduationDate.split('-').map(Number)
  return now >= new Date(y, m - 1, d)
}

// cards de números em "Sobre": todos calculados, nada para editar à mão
function buildStats(lang) {
  const t = ui[lang]
  const done = isGraduated()
  return [
    { value: tenure(pt.tenureSince, lang), label: t.statTenure },
    { value: String(pt.frameworks.length), label: t.statFrameworks(pt.frameworks) },
    done
      ? { value: t.statGradDoneValue, label: t.statGradDone }
      : { value: String(new Date(pt.graduationDate + 'T12:00:00').getFullYear()), label: t.statGradBefore },
  ]
}

// depois de formada, "Sigo cursando…" vira "Sou formada…"
function adjustAbout(profile, lang) {
  if (!isGraduated()) return profile
  const t = ui[lang]
  return { ...profile, about: profile.about.map((p) => p.replace(t.studyingNow, t.studyingDone)) }
}

// monta o conteúdo no idioma escolhido (em inglês, sobrescreve só os textos)
function build(lang) {
  if (lang === 'pt') {
    const { profile, stack, experience, projects, education, certifications } = pt
    return {
      profile: adjustAbout(profile, 'pt'),
      stats: buildStats('pt'),
      stack,
      experience,
      projects,
      education,
      certifications,
    }
  }
  return {
    profile: adjustAbout({ ...pt.profile, ...profileEn }, 'en'),
    stats: buildStats('en'),
    stack: pt.stack.map((g, i) => ({
      group: stackEn.groups[i] ?? g.group,
      items: g.items.map((it) => stackEn.items[it] ?? it),
    })),
    experience: pt.experience.map((e, i) => ({ ...e, ...(experienceEn[i] || {}) })),
    projects: pt.projects.map((p) => ({ ...p, ...(projectsEn[p.title] || {}) })),
    education: educationEn,
    certifications: certificationsEn,
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)
  const value = useMemo(() => ({ lang, setLang, t: ui[lang], c: build(lang) }), [lang])

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang)
    } catch {}
    document.documentElement.lang = ui[lang].htmlLang
    document.title = ui[lang].docTitle
  }, [lang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
