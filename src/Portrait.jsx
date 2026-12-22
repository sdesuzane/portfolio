import { useEffect, useRef } from 'react'

const BRUSH = 70
const MAX_H = 640
const LUX = { top: 62, feet: 1426, cx: 588 }
const SWAP = 3
const FADE = 0.016

function cutout(img, maxW = 1400, sidePad = 0, topPad = 0) {
  const w = Math.min(maxW, img.naturalWidth)
  const h = Math.round((img.naturalHeight * w) / img.naturalWidth)
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d', { willReadFrequently: true })
  x.drawImage(img, 0, 0, w, h)
  const id = x.getImageData(0, 0, w, h)
  const d = id.data
  const bg = new Uint8Array(w * h)
  const isLight = (p, t) => d[p * 4 + 3] < 128 || (d[p * 4] >= t && d[p * 4 + 1] >= t && d[p * 4 + 2] >= t)
  const stack = []
  const push = (p) => {
    if (!bg[p] && isLight(p, 226)) {
      bg[p] = 1
      stack.push(p)
    }
  }
  for (let i = 0; i < w; i++) { push(i); push((h - 1) * w + i) }
  for (let j = 0; j < h; j++) { push(j * w); push(j * w + w - 1) }
  while (stack.length) {
    const p = stack.pop()
    const px = p % w
    if (px > 0) push(p - 1)
    if (px < w - 1) push(p + 1)
    if (p >= w) push(p - w)
    if (p < w * (h - 1)) push(p + w)
  }
  for (let p = 0; p < w * h; p++) {
    if (bg[p]) { d[p * 4 + 3] = 0; continue }
    const px = p % w
    const nb =
      (px > 0 && bg[p - 1]) || (px < w - 1 && bg[p + 1]) || (p >= w && bg[p - w]) || (p < w * (h - 1) && bg[p + w])
    if (nb) d[p * 4 + 3] = isLight(p, 190) ? 90 : 200
  }
  x.putImageData(id, 0, 0)

  let x0 = w, y0 = h, x1 = -1, y1 = -1
  for (let p = 0; p < w * h; p++) {
    if (d[p * 4 + 3] > 40) {
      const px = p % w, py = (p / w) | 0
      if (px < x0) x0 = px
      if (px > x1) x1 = px
      if (py < y0) y0 = py
      if (py > y1) y1 = py
    }
  }
  if (x1 < 0) return c
  const pad = Math.round(Math.max(x1 - x0, y1 - y0) * 0.02)
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad)
  x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad)
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1
  const k = Math.min(1, 1100 / ch)
  const out = document.createElement('canvas')
  const mx = Math.round(cw * k * sidePad)
  out.width = Math.round(cw * k) + 2 * mx
  const my = Math.round(ch * k * topPad)
  out.height = Math.round(ch * k) + my
  out.getContext('2d').drawImage(c, x0, y0, cw, ch, mx, my, out.width - 2 * mx, out.height - my)
  out.topPad = my
  out.subjTop = my + pad * k
  out.subjH = (ch - 2 * pad) * k
  return out
}

export default function Portrait({ src, reveal, alt, ratio = 1071 / 1600 }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const SIDE = reveal ? 0.4 : 0
    const TOP = 0.07
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.src = src
    let cut = null
    let aspect = ratio

    let W = 0, H = 0, dpr = 1
    let raf = 0
    let activeUntil = 0
    let endN = 0
    let pointer = null
    let last = null
    const mk = () => document.createElement('canvas')
    const mask = mk(), photo = mk(), base = mk(), baseTmp = mk()
    const rev = reveal ? new Image() : null
    const revFit = mk()
    let revReady = false
    function buildReveal() {
      if (!revReady || !cut) return
      revFit.width = photo.width
      revFit.height = photo.height
      const r = revFit.getContext('2d')
      const sh = cut.subjH ?? cut.height / 1.04
      const top = cut.subjTop ?? (cut.height - sh) / 2
      const s = sh / (LUX.feet - LUX.top)
      const kx = revFit.width / cut.width
      r.drawImage(
        rev,
        (cut.width / 2 - LUX.cx * s) * kx,
        (top - LUX.top * s) * kx,
        rev.naturalWidth * s * kx,
        rev.naturalHeight * s * kx
      )
    }
    if (rev) {
      rev.onload = () => { revReady = true; buildReveal(); kick() }
      rev.src = reveal
    }
    const mctx = mask.getContext('2d'), pctx = photo.getContext('2d')
    const bctx = base.getContext('2d'), tctx = baseTmp.getContext('2d')

    function size() {
      const avail = wrap.getBoundingClientRect().width
      const top = cut && cut.topPad ? cut.topPad : 0
      const extra = cut ? cut.height / (cut.height - top) : 1
      const Hbase = Math.min(Math.round(avail / ((aspect * extra) / (1 + 2 * SIDE))), MAX_H)
      H = Math.round(Hbase * extra)
      W = Math.round(H * aspect)
      dpr = Math.min(devicePixelRatio || 1, 2)
      for (const c of [canvas, mask, photo, base, baseTmp]) {
        c.width = Math.round(W * dpr)
        c.height = Math.round(H * dpr)
      }
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
      canvas.style.top = `${-(H - Hbase)}px`
      wrap.style.height = `${Hbase}px`
      buildBase()
      buildReveal()
      kick()
    }

    function buildBase() {
      if (!cut) return
      bctx.setTransform(1, 0, 0, 1, 0, 0)
      bctx.clearRect(0, 0, base.width, base.height)
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bctx.drawImage(cut, 0, 0, W, H)
    }

    function stamp(x, y) {
      mctx.save()
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const g = mctx.createRadialGradient(x, y, 0, x, y, BRUSH)
      g.addColorStop(0, 'rgba(0,0,0,1)')
      g.addColorStop(0.6, 'rgba(0,0,0,1)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      mctx.fillStyle = g
      mctx.beginPath()
      mctx.arc(x, y, BRUSH, 0, Math.PI * 2)
      mctx.fill()
      mctx.restore()
    }

    function frame(t) {
      raf = 0
      if (!cut) return
      const ending = t >= activeUntil && !pointer
      endN = ending ? endN + 1 : 0
      mctx.save()
      mctx.globalCompositeOperation = 'destination-out'
      mctx.fillStyle = `rgba(0,0,0,${ending ? 0.06 : FADE})`
      mctx.fillRect(0, 0, mask.width, mask.height)
      mctx.restore()
      if (pointer) {
        if (last) {
          const dx = pointer.x - last.x, dy = pointer.y - last.y
          const n = Math.min(24, Math.ceil(Math.hypot(dx, dy) / (BRUSH * 0.35)))
          for (let k = 1; k <= n; k++) stamp(last.x + (dx * k) / n, last.y + (dy * k) / n)
        } else stamp(pointer.x, pointer.y)
        last = { ...pointer }
      }

      pctx.setTransform(1, 0, 0, 1, 0, 0)
      pctx.globalCompositeOperation = 'source-over'
      pctx.clearRect(0, 0, photo.width, photo.height)
      if (revReady) pctx.drawImage(revFit, 0, 0)
      else pctx.drawImage(cut, 0, 0, photo.width, photo.height)
      pctx.globalCompositeOperation = 'destination-in'
      for (let k = 0; k < SWAP; k++) pctx.drawImage(mask, 0, 0)

      tctx.setTransform(1, 0, 0, 1, 0, 0)
      tctx.globalCompositeOperation = 'source-over'
      tctx.clearRect(0, 0, baseTmp.width, baseTmp.height)
      tctx.drawImage(base, 0, 0)
      tctx.globalCompositeOperation = 'destination-out'
      for (let k = 0; k < SWAP; k++) tctx.drawImage(mask, 0, 0)
      tctx.globalCompositeOperation = 'source-over'

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(baseTmp, 0, 0)
      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(photo, 0, 0)
      ctx.globalCompositeOperation = 'source-over'

      if (t < activeUntil || (!pointer && endN < 60)) raf = requestAnimationFrame(frame)
    }

    function kick(ms = 4200) {
      activeUntil = performance.now() + ms
      if (!raf) raf = requestAnimationFrame(frame)
    }

    function pos(e) {
      const r = canvas.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const move = (e) => { pointer = pos(e); kick(4500) }
    const leave = () => { pointer = null; last = null; kick(4500) }

    img.onload = () => {
      cut = cutout(img, 1400, SIDE, TOP)
      aspect = cut.width / cut.height
      size()
      if (!reduce) {
        let k = 0
        const demo = () => {
          if (pointer || k > 40) return
          const a = (k / 40) * Math.PI
          stamp(W * (0.25 + 0.5 * (k / 40)), H * (0.42 + Math.sin(a * 2) * 0.06))
          k++
          kick()
          setTimeout(demo, 22)
        }
        setTimeout(demo, 500)
      }
    }

    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerdown', move)
    canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('pointercancel', leave)
    const ro = new ResizeObserver(size)
    ro.observe(wrap)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerdown', move)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointercancel', leave)
    }
  }, [src])

  return (
    <div className="portrait" ref={wrapRef}>
      <canvas ref={canvasRef} role="img" aria-label={alt} />
    </div>
  )
}
