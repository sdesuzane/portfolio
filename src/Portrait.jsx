import { useEffect, useRef } from 'react'

// Retrato em halftone (pontos). O cursor revela a foto real por onde passa,
// e a revelação vai se desfazendo aos poucos.
const CELL = 4// tamanho da célula do pontilhado (px CSS)
const PHOTO_ALPHA = 1 // nitidez da foto revelada (1 = totalmente nítida)
const DOT_KEEP_OUT = 1 // quanto dos pontos some ao revelar (1 = somem todos)
const BRUSH = 70// raio do "pincel" de revelação (px CSS)
const DOT_OPACITY = 0.62 // intensidade dos pontos (1 = cor cheia)
const MAX_H = 640 // altura máxima do retrato (px CSS)
const SHOW_DOTS = false // true = pontilhado rosa (halftone) em repouso; false = a sua foto limpa
// Pontos de referência na imagem da personagem (lux-cut.webp, 1086x1448): topo da cabeça,
// ponta dos pés e eixo do corpo. Usados para alinhar com a sua foto.
// "top" = topo do cabelo (a coroa NÃO conta, ela passa por cima da cabeça); "feet" = ponta do sapato
const LUX = { top: 62, feet: 1426, cx: 588 }
const SWAP = 3 // quanto as duas imagens se evitam na troca (1 = mistura simples; 3 = quase nunca juntas)
const FADE = 0.016//velocidade com que a foto volta a virar pontos

// Remove o fundo branco da foto: preenche a partir das bordas tudo que é quase
// branco e deixa transparente (com uma borda suave). Não precisa de PNG recortado.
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
  // transparente (PNG com alfa) também conta como fundo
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
    // pixel de borda claro => meio transparente (tira o "halo" branco)
    const px = p % w
    const nb =
      (px > 0 && bg[p - 1]) || (px < w - 1 && bg[p + 1]) || (p >= w && bg[p - w]) || (p < w * (h - 1) && bg[p + w])
    if (nb) d[p * 4 + 3] = isLight(p, 190) ? 90 : 200
  }
  x.putImageData(id, 0, 0)

  // recorta no tamanho da pessoa (imagens com muita margem em volta) e limita a altura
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
  const mx = Math.round(cw * k * sidePad) // folga lateral (cabelo/cajado da personagem passam da silhueta)
  out.width = Math.round(cw * k) + 2 * mx
  const my = Math.round(ch * k * topPad) // folga no topo (a coroa da personagem passa da sua cabeça)
  out.height = Math.round(ch * k) + my
  out.getContext('2d').drawImage(c, x0, y0, cw, ch, mx, my, out.width - 2 * mx, out.height - my)
  out.topPad = my
  out.subjTop = my + pad * k // topo da cabeça da pessoa
  out.subjH = (ch - 2 * pad) * k // da cabeça aos pés
  return out
}

export default function Portrait({ src, reveal, alt, hint = 'passe o mouse', ratio = 1071 / 1600 }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const SIDE = reveal ? 0.4 : 0 // folga lateral do recorte (fração da largura da pessoa, de cada lado)
    const TOP = 0.07 // folga no topo (fração da altura): cabe a coroa da personagem
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.src = src
    let cut = null // foto já sem o fundo
    let aspect = ratio // largura/altura (atualizado depois de recortar a pessoa)

    let W = 0, H = 0, dpr = 1
    let raf = 0
    let activeUntil = 0
    let endN = 0 // quadros desde que a animação terminou
    let pointer = null // {x,y} em px CSS, ou null
    let last = null
    const mk = () => document.createElement('canvas')
    const mask = mk(), photo = mk(), dots = mk(), dotsTmp = mk()
    // imagem alternativa que aparece dentro do "seletor" do mouse (ex.: a Lux)
    const rev = reveal ? new Image() : null
    const revFit = mk()
    let revReady = false
    function buildReveal() {
      if (!revReady || !cut) return
      revFit.width = photo.width
      revFit.height = photo.height
      const r = revFit.getContext('2d')
      // Alinha a personagem (recortada) à sua foto: mesma altura (topo da cabeça até os pés)
      // e mesmo eixo central, o que também põe a mão na cintura na altura da sua.
      const sh = cut.subjH ?? cut.height / 1.04 // da cabeça aos pés
      const top = cut.subjTop ?? (cut.height - sh) / 2
      const s = sh / (LUX.feet - LUX.top) // escala: imagem da Lux -> pixels do recorte
      const kx = revFit.width / cut.width // recorte -> canvas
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
    const dctx = dots.getContext('2d'), tctx = dotsTmp.getContext('2d')

    function size() {
      const avail = wrap.getBoundingClientRect().width
      // a coluna tem a largura da pessoa; o canvas é mais largo (folga lateral) e passa por trás do texto
      // a folga do topo (coroa) não conta no tamanho da sua foto: ela fica como antes e o canvas sobe
      const top = cut && cut.topPad ? cut.topPad : 0
      const extra = cut ? cut.height / (cut.height - top) : 1 // canvas com folga / canvas sem folga
      const Hbase = Math.min(Math.round(avail / ((aspect * extra) / (1 + 2 * SIDE))), MAX_H)
      H = Math.round(Hbase * extra)
      W = Math.round(H * aspect)
      dpr = Math.min(devicePixelRatio || 1, 2)
      for (const c of [canvas, mask, photo, dots, dotsTmp]) {
        c.width = Math.round(W * dpr)
        c.height = Math.round(H * dpr)
      }
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
      canvas.style.top = `${-(H - Hbase)}px`
      wrap.style.height = `${Hbase}px`
      buildDots()
      buildReveal()
      kick()
    }

    function buildDots() {
      if (!cut) return
      const color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff7ab8'
      const cols = Math.ceil(W / CELL), rows = Math.ceil(H / CELL)
      const s = mk()
      s.width = cols
      s.height = rows
      const sc = s.getContext('2d', { willReadFrequently: true })
      sc.drawImage(cut, 0, 0, cols, rows)
      const px = sc.getImageData(0, 0, cols, rows).data
      dctx.setTransform(1, 0, 0, 1, 0, 0)
      dctx.clearRect(0, 0, dots.width, dots.height)
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!SHOW_DOTS) {
        dctx.drawImage(cut, 0, 0, W, H) // repouso: a sua foto, limpa
        return
      }
      dctx.fillStyle = color
      dctx.globalAlpha = DOT_OPACITY // pontos mais suaves
      // luminância de cada célula + estiramento de contraste (percentis)
      const lums = new Float32Array(cols * rows)
      const inSubject = []
      for (let i = 0; i < lums.length; i++) {
        lums[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255
        if (px[i * 4 + 3] > 128) inSubject.push(lums[i])
      }
      const sorted = inSubject.sort((a, b) => a - b)
      const lo = sorted[Math.floor(sorted.length * 0.02)]
      const hi = sorted[Math.floor(sorted.length * 0.98)]
      // tema escuro: pontos claros em fundo escuro (tamanho = luz); tema claro: o inverso
      const darkTheme = document.documentElement.dataset.theme !== 'light'
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const k = y * cols + x
          if (px[k * 4 + 3] < 128) continue // fundo: sem pontos
          const norm = Math.max(0, Math.min(1, (lums[k] - lo) / (hi - lo || 1)))
          // piso de 0.22: até a camiseta escura mantém pontos pequenos e a silhueta aparece
          const d = 0.16 + 0.84 * Math.pow(darkTheme ? norm : 1 - norm, 1.05)
          dctx.beginPath()
          dctx.arc(x * CELL + CELL / 2, y * CELL + CELL / 2, (CELL / 2) * Math.sqrt(d) * 1.0, 0, Math.PI * 2)
          dctx.fill()
        }
      }
    }

    function vignette(c) {
      // esmaece a parte de baixo, onde a foto é cortada
      c.save()
      c.globalCompositeOperation = 'destination-in'
      const g = c.createLinearGradient(0, 0, 0, H)
      g.addColorStop(0, 'rgba(0,0,0,1)')
      g.addColorStop(0.97, 'rgba(0,0,0,1)') // corpo inteiro: quase sem esmaecer
      g.addColorStop(1, 'rgba(0,0,0,0.35)')
      c.fillStyle = g
      c.fillRect(0, 0, W, H)
      c.restore()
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
      // ao terminar a animação, a máscara some um pouco mais rápido (sem "pulo" nem sobras congeladas)
      const ending = t >= activeUntil && !pointer
      endN = ending ? endN + 1 : 0
      mctx.save()
      mctx.globalCompositeOperation = 'destination-out'
      mctx.fillStyle = `rgba(0,0,0,${ending ? 0.06 : FADE})`
      mctx.fillRect(0, 0, mask.width, mask.height)
      mctx.restore()
      if (pointer) {
        // interpola entre pontos para não deixar buracos em movimentos rápidos
        if (last) {
          const dx = pointer.x - last.x, dy = pointer.y - last.y
          const n = Math.min(24, Math.ceil(Math.hypot(dx, dy) / (BRUSH * 0.35)))
          for (let k = 1; k <= n; k++) stamp(last.x + (dx * k) / n, last.y + (dy * k) / n)
        } else stamp(pointer.x, pointer.y)
        last = { ...pointer }
      }

      // foto mascarada
      pctx.setTransform(1, 0, 0, 1, 0, 0)
      pctx.globalCompositeOperation = 'source-over'
      pctx.clearRect(0, 0, photo.width, photo.height)
      if (revReady) pctx.drawImage(revFit, 0, 0)
      else pctx.drawImage(cut, 0, 0, photo.width, photo.height)
      pctx.globalCompositeOperation = 'destination-in'
      // a outra imagem entra em m^SWAP (e a sua sai em (1-m)^SWAP): as duas quase nunca aparecem juntas,
      // uma some enquanto a outra ainda está fraca, sem "fantasma" das duas ao mesmo tempo
      for (let k = 0; k < SWAP; k++) pctx.drawImage(mask, 0, 0)

      // pontos com buraco onde foi revelado
      tctx.setTransform(1, 0, 0, 1, 0, 0)
      tctx.globalCompositeOperation = 'source-over'
      tctx.clearRect(0, 0, dotsTmp.width, dotsTmp.height)
      tctx.drawImage(dots, 0, 0)
      tctx.globalCompositeOperation = 'destination-out'
      tctx.globalAlpha = DOT_KEEP_OUT
      for (let k = 0; k < SWAP; k++) tctx.drawImage(mask, 0, 0)
      tctx.globalAlpha = 1
      tctx.globalCompositeOperation = 'source-over'

      // cross-fade proporcional: os pontos saem em (1 - m) e a foto entra em m. Somar as camadas
      // ("lighter") mantém o total constante, então a volta aos pontos é gradual e sem saltos.
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(dotsTmp, 0, 0)
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = PHOTO_ALPHA
      ctx.drawImage(photo, 0, 0)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (SHOW_DOTS && !revReady) vignette(ctx)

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
        // pequena revelação de introdução para mostrar que é interativo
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
    const mo = new MutationObserver(() => { buildDots(); kick() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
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
