import { useEffect, useRef } from 'react'
import { useLang } from './i18n.jsx'

// Crachá de dev pendurado numa fita, com física (verlet) feita à mão: dá pra
// arrastar, soltar e ver balançar. Sem dependências.
const CARD_W = 240
const CARD_H = 372
const SEGMENTS = 8
const GRAVITY = 0.6
const DAMPING = 0.994
const ITER = 16

export default function Badge() {
  const { lang, c } = useLang()
  const { profile } = c
  const stageRef = useRef(null)
  const cardRef = useRef(null)
  const strapRef = useRef(null)
  const stripeRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const card = cardRef.current
    const strap = strapRef.current
    const stripe = stripeRef.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0, h = 0, seg = 24, seg0 = 24
    let pts = [] // fita (0..SEGMENTS) + ponto de baixo do crachá (último)
    let drag = null
    let raf = 0
    let visible = true
    let acc = 0
    let lastT = 0

    function build() {
      const r = stage.getBoundingClientRect()
      w = r.width
      h = r.height
      seg0 = Math.max(14, Math.min(34, (h - CARD_H - 40) / SEGMENTS))
      seg = seg0
      const ax = w / 2
      pts = []
      for (let i = 0; i <= SEGMENTS; i++) {
        const kick = reduce ? 0 : i * 3.2
        const x = ax + kick, y = -10 + i * seg
        pts.push({ x, y, px: x, py: y })
      }
      const top = pts[SEGMENTS]
      const qx = top.x + (reduce ? 0 : 26), qy = top.y + CARD_H
      pts.push({ x: qx, y: qy, px: qx, py: qy })
      render()
    }

    function step() {
      const n = pts.length
      for (let i = 1; i < n; i++) {
        const p = pts[i]
        const vx = (p.x - p.px) * DAMPING, vy = (p.y - p.py) * DAMPING
        p.px = p.x
        p.py = p.y
        p.x += vx
        p.y += vy + GRAVITY
      }
      const top = pts[SEGMENTS], q = pts[n - 1]
      // a fita estica enquanto você puxa o crachá para longe, e volta ao normal ao soltar
      let target = seg0
      if (drag) {
        const need = Math.hypot(drag.x - w / 2, drag.y + 10) - CARD_H / 2
        target = Math.max(seg0, (need / SEGMENTS) * 1.03)
      }
      seg += (target - seg) * (drag ? 0.2 : 0.12)
      // limites = a janela inteira (em coordenadas do palco), não só o palco
      const r = stage.getBoundingClientRect()
      const minX = 24 - r.left
      const maxX = document.documentElement.clientWidth - r.left - 24
      const floor = innerHeight - r.top - 8
      for (let k = 0; k < ITER; k++) {
        pts[0].x = w / 2
        pts[0].y = -10
        for (let i = 0; i < SEGMENTS; i++) satisfy(pts[i], pts[i + 1], seg, i === 0)
        satisfy(top, q, CARD_H, false)
        if (drag) {
          const cx = (top.x + q.x) / 2, cy = (top.y + q.y) / 2
          const dx = (drag.x - cx) * 0.25, dy = (drag.y - cy) * 0.25
          top.x += dx; top.y += dy; q.x += dx; q.y += dy
        }
        // paredes e chão = bordas da janela, para o crachá não sumir da tela
        for (const p of [top, q]) {
          if (p.x < minX) p.x = minX
          if (p.x > maxX) p.x = maxX
          if (p.y > floor) p.y = floor
        }
      }
    }

    function satisfy(a, b, len, pinA) {
      const dx = b.x - a.x, dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 0.0001
      const diff = (d - len) / d
      if (pinA) {
        b.x -= dx * diff
        b.y -= dy * diff
      } else {
        a.x += dx * diff * 0.5
        a.y += dy * diff * 0.5
        b.x -= dx * diff * 0.5
        b.y -= dy * diff * 0.5
      }
    }

    function render() {
      if (!pts.length) return
      const top = pts[SEGMENTS], q = pts[pts.length - 1]
      const ang = Math.atan2(-(q.x - top.x), q.y - top.y)
      card.style.transform = `translate3d(${top.x - CARD_W / 2}px, ${top.y}px, 0) rotate(${ang}rad)`
      card.style.setProperty('--ang', `${(ang * 180) / Math.PI}deg`)
      let d = `M ${pts[0].x} ${pts[0].y}`
      for (let i = 1; i <= SEGMENTS; i++) d += ` L ${pts[i].x} ${pts[i].y}`
      strap.setAttribute('d', d)
      stripe.setAttribute('d', d)
    }

    function frame(t) {
      raf = 0
      if (!visible) return
      if (!lastT) lastT = t
      acc += Math.min(64, t - lastT)
      lastT = t
      while (acc >= 1000 / 60) {
        step()
        acc -= 1000 / 60
      }
      render()
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      if (!raf && visible) {
        lastT = 0
        raf = requestAnimationFrame(frame)
      }
    }

    const local = (e) => {
      const r = stage.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    function down(e) {
      const p = local(e)
      const top = pts[SEGMENTS], q = pts[pts.length - 1]
      drag = { x: p.x, y: p.y, ox: p.x - (top.x + q.x) / 2, oy: p.y - (top.y + q.y) / 2 }
      card.setPointerCapture(e.pointerId)
      card.classList.add('grabbing')
      e.preventDefault()
    }
    function move(e) {
      if (!drag) return
      if (e.pointerType === 'mouse' && e.buttons === 0) return up()
      const p = local(e)
      drag.x = p.x - drag.ox
      drag.y = p.y - drag.oy
    }
    function up() {
      drag = null
      card.classList.remove('grabbing')
    }
    card.addEventListener('pointerdown', down)
    card.addEventListener('pointermove', move)
    card.addEventListener('pointerup', up)
    card.addEventListener('pointercancel', up)
    card.addEventListener('lostpointercapture', up)
    window.addEventListener('pointerup', up)
    window.addEventListener('blur', up)

    const ro = new ResizeObserver(() => { build(); start() })
    ro.observe(stage)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible) start()
    })
    io.observe(stage)
    build()
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      card.removeEventListener('pointerdown', down)
      card.removeEventListener('pointermove', move)
      card.removeEventListener('pointerup', up)
      card.removeEventListener('pointercancel', up)
      card.removeEventListener('lostpointercapture', up)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('blur', up)
    }
  }, [])

  const pt = lang === 'pt'
  return (
    <div className="lanyard" ref={stageRef}>
      {/* a foto tem fundo branco gravado: este filtro transforma o branco em transparente (usado só no tema escuro) */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="id-cutout" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -5.3 -17.9 -1.8 0 24.25" />
        </filter>
      </svg>
      <svg className="strap" aria-hidden="true">
        <path ref={strapRef} className="strap-base" />
        <path ref={stripeRef} className="strap-stripe" />
      </svg>
      <div className="id-card" ref={cardRef} style={{ width: CARD_W, height: CARD_H }}>
        <div className="id-clip" aria-hidden="true"><i /></div>
        <div className="id-shine" aria-hidden="true" />
        <div className="id-inner">
          <div className="id-top mono">
            <span><b className="pulse" />{pt ? 'DEV PASS' : 'DEV PASS'}</span>
            <span>{new Date().getFullYear()}</span>
          </div>
          <div className="id-photo">
            <img src={`${import.meta.env.BASE_URL}foto-cracha.webp`} alt={profile.name} draggable="false" />
          </div>
          <div className="id-name">{profile.name}</div>
          <div className="id-role mono">{profile.role}</div>
          <pre className="id-code mono" aria-hidden="true">
            &lt;<span className="k">Suzane</span>{'\n'}
            {'  '}<span className="v">ships</span>=<span className="s">"pixel-perfect"</span>{'\n'}
            {'  '}<span className="v">bugs</span>={'{'}<span className="s">0</span>{'}'} /&gt;
          </pre>
          <div className="id-foot">
            <span className="id-bars" aria-hidden="true" />
            <span className="mono">ID·0001</span>
          </div>
        </div>
      </div>
    </div>
  )
}
