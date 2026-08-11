'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { BarChart3, Bot, Wrench, Box, ArrowUpRight, ExternalLink, Menu, X, ChevronDown, Palette } from 'lucide-react'

/* ── data ────────────────────────────────────────────────────────── */

const MODES = [
  { id: 'oscuro', label: 'Oscuro' },
  { id: 'tenue', label: 'Tenue' },
  { id: 'claro', label: 'Claro' },
]

const APPS = [
  {
    id: 'ventas',
    title: 'Ventas',
    subtitle: 'Gestión Comercial',
    description: 'Presupuestos, remitos, facturación, salidas y cobranza del grupo.',
    url: 'https://ventas-falpat.vercel.app/dashboard',
    icon: BarChart3,
    accent: '#8B6CF0',
    bg: 'rgba(139,108,240,0.12)',
    border: 'rgba(139,108,240,0.4)',
    features: ['Presupuestos', 'Facturación', 'Cobranza'],
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento',
    subtitle: 'Control de Flota',
    description: 'VTV, seguro, combustible, multas y documentación de la flota.',
    url: 'https://falpat-control-de-vehiculos.vercel.app/dashboard',
    icon: Wrench,
    accent: '#E8A33D',
    bg: 'rgba(232,163,61,0.12)',
    border: 'rgba(232,163,61,0.4)',
    features: ['VTV', 'Seguro', 'Multas'],
  },
  {
    id: 'stock',
    title: 'Stock',
    subtitle: 'Gestión de Inventario',
    description: 'Movimientos y disponibilidad de materiales en tiempo real.',
    url: 'https://stock-gamma-inky.vercel.app/',
    icon: Box,
    accent: '#5C8DF6',
    bg: 'rgba(92,141,246,0.12)',
    border: 'rgba(92,141,246,0.4)',
    features: ['Inventario', 'Movimientos', 'Reportes'],
  },
  {
    id: 'bots',
    title: 'Bots',
    subtitle: 'Asistentes IA',
    description: 'Asistentes con IA para tus clientes por WhatsApp, 24/7.',
    url: 'https://whatsapp-bot-falpat.vercel.app/',
    icon: Bot,
    accent: '#3ED6A0',
    bg: 'rgba(62,214,160,0.12)',
    border: 'rgba(62,214,160,0.4)',
    features: ['IA', '24/7', 'Firebase'],
  },
]

/* ── page ────────────────────────────────────────────────────────── */

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789'
    const fontSize = 18
    let columns = 0
    let drops: number[] = []
    let w = 0
    let h = 0

    const getVar = (name: string) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/)
      return `${v[0]}, ${v[1]}, ${v[2]}`
    }
    let bgFill = `rgba(${getVar('--bg')}, 0.05)`
    let c1 = getVar('--matrix-1')
    let c2 = getVar('--matrix-2')

    const refreshColors = () => {
      bgFill = `rgba(${getVar('--bg')}, 0.05)`
      c1 = getVar('--matrix-1')
      c2 = getVar('--matrix-2')
    }
    refreshColors()

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = parent.clientWidth
      h = parent.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      columns = Math.max(1, Math.ceil(w / fontSize))
      drops = Array.from({ length: columns }, () => Math.floor((Math.random() * -h) / fontSize))
    }

    resize()
    window.addEventListener('resize', resize)

    const obs = new MutationObserver(refreshColors)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => { window.removeEventListener('resize', resize); obs.disconnect() }
    }

    let raf = 0
    let step = 0
    const draw = () => {
      /* throttle: draw every other frame for a slow, readable fall */
      step++
      if (step % 2 === 0) {
        raf = requestAnimationFrame(draw)
        return
      }
      ctx.fillStyle = bgFill
      ctx.fillRect(0, 0, w, h)
      ctx.font = `${fontSize}px monospace`
      for (let i = 0; i < drops.length; i++) {
        const char = chars[(Math.random() * chars.length) | 0]
        ctx.fillStyle = i % 3 === 0 ? `rgba(${c1}, 0.95)` : `rgba(${c2}, 0.95)`
        ctx.fillText(char, i * fontSize, drops[i] * fontSize)
        if (drops[i] * fontSize > h + fontSize && Math.random() > 0.975) drops[i] = 0
        drops[i] += 0.5
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      obs.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} />
}

export default function PortalPage() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const [mode, setMode] = useState('oscuro')
  const [panelOpen, setPanelOpen] = useState(false)
  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* sync with attribute set by the anti-flash script */
  useEffect(() => {
    setMode(document.documentElement.getAttribute('data-mode') || 'oscuro')
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode)
    try { localStorage.setItem('portal-mode', mode) } catch {}
  }, [mode])

  /* intersection observer for reveal */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  return (
    <>
      {/* ambient background */}
      <div className="grid-bg" />
      <div className="aurora" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="matrix-bg" aria-hidden="true">
        <MatrixRain />
      </div>

      {/* ── NAVBAR ─────────────────────────────────────── */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img src="/logo-96.png" alt="Logo Grupo FALPAT" className="w-9 h-9 rounded-lg object-cover" />
            <span className="font-bold tracking-tight hidden sm:block">
              Grupo <span className="text-gradient">FALPAT</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-2">
            <a href="https://hormigon.grupofalpat.com.ar/" target="_blank" rel="noopener" className="px-4 py-2 text-sm text-txt-secondary hover:text-txt-primary transition-colors flex items-center gap-1.5">
              Sitio Institucional <ExternalLink size={13} />
            </a>
            <a href="#apps" className="btn-primary text-sm px-5 py-2.5">
              Acceder a las Apps
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button onClick={closeMobile} className="absolute top-5 right-5 p-2 rounded-lg hover:bg-white/[0.06]">
          <X size={24} />
        </button>
        <a href="#apps" onClick={closeMobile} className="btn-primary text-lg">
          Acceder a las Apps
        </a>
        <a
          href="https://hormigon.grupofalpat.com.ar/"
          target="_blank"
          rel="noopener"
          onClick={closeMobile}
          className="text-txt-secondary hover:text-txt-primary transition-colors flex items-center gap-1.5"
        >
          Sitio Institucional <ExternalLink size={14} />
        </a>
      </div>

      {/* ── INSTITUCIONAL ──────────────────────────────── */}
      <section id="institucional" className="relative pt-24 sm:pt-28 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs text-txt-muted uppercase tracking-widest">Institucional</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-8">
            Grupo <span className="text-gradient neon">FALPAT</span> SRL
          </h2>

          <div className="relative rounded-3xl overflow-hidden glass-strong p-2 sm:p-3">
            <video
              src="/videos/logo-in-move.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/logo.png"
              onError={() => setVideoError(true)}
              className="w-full aspect-video rounded-2xl object-cover"
              aria-label="Video institucional Grupo FALPAT"
            />
          </div>
        </div>
      </section>

      {/* ── HERO ───────────────────────────────────────── */}
      <header className="relative pt-14 sm:pt-20 pb-16 sm:pb-20 px-5 text-center overflow-hidden">
        {/* directional glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full bg-brand-purple/15 blur-[140px] pointer-events-none" />

        <div className="relative z-10">
          <p className="animate-fade-in-up delay-1 inline-flex items-center gap-2 mb-6 text-sm text-txt-secondary">
            <span className="status-dot" />
            Portal interno · Todas las apps activas
          </p>

          <h1 className="animate-fade-in-up delay-2 text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-4">
            Portal de <span className="text-gradient neon">Apps</span>
          </h1>

          <p className="animate-fade-in-up delay-3 text-xl sm:text-2xl font-semibold tracking-tight text-txt-primary mb-5">
            Grupo FALPAT SRL
          </p>

          <p className="animate-fade-in-up delay-3 text-txt-secondary max-w-lg mx-auto mb-10">
            Acceso unificado a todas las aplicaciones de la empresa.
          </p>

          <div className="animate-fade-in-up delay-4 flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <a href="#apps" className="btn-primary text-base flex items-center gap-2">
              Acceder a las Apps
              <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="https://hormigon.grupofalpat.com.ar/"
              target="_blank"
              rel="noopener"
              className="btn-glass text-base flex items-center gap-2"
            >
              Sitio Institucional <ExternalLink size={15} />
            </a>
          </div>

          {/* status strip */}
          <div className="animate-fade-in-up delay-5 glass-strong rounded-2xl max-w-xl mx-auto px-6 py-4 flex items-center justify-center gap-5 sm:gap-7 flex-wrap">
            {APPS.map((a) => (
              <span key={a.id} className="inline-flex items-center gap-2 text-sm text-txt-secondary">
                <span className="status-dot" />
                {a.title}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── APPS ───────────────────────────────────────── */}
      <section id="apps" className="relative py-16 sm:py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="text-xs text-txt-muted uppercase tracking-widest">Aplicaciones</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
              Un solo lugar para <span className="text-gradient">todo</span>
            </h2>
            <p className="text-txt-secondary mt-3 max-w-md mx-auto">
              Hacé clic en cualquier aplicación para abrirla en una nueva pestaña.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPS.map((app, i) => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener"
                className="bento-card reveal"
                style={{ animationDelay: `${i * 0.08}s` }}
                onMouseEnter={() => setHovered(app.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* top row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="icon-chip" style={{ background: app.bg }}>
                    <app.icon size={24} style={{ color: app.accent }} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400/90 bg-emerald-400/10 rounded-full px-2.5 py-1">
                    <span className="status-dot" />
                    Activa
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight mb-1">{app.title}</h3>
                <p className="text-xs text-txt-muted uppercase tracking-wider mb-3">{app.subtitle}</p>
                <p className="text-sm text-txt-secondary leading-relaxed mb-5">{app.description}</p>

                {/* features */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {app.features.map((f) => (
                    <span
                      key={f}
                      className="text-[11px] px-2.5 py-1 rounded-lg"
                      style={{ background: app.bg, color: app.accent }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="arrow-link mt-auto text-sm font-semibold" style={{ color: app.accent }}>
                  Abrir aplicación
                  <ArrowUpRight size={16} className={`transition-transform ${hovered === app.id ? 'translate-x-0.5 -translate-y-0.5' : ''}`} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer className="relative py-10 px-5">
        <div className="footer-line mb-8" />
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-txt-muted text-xs">
          <div className="flex items-center gap-2">
            <span>Grupo FALPAT SRL</span>
          </div>
          <p>© 2026 — Portal de Apps · Ruta 6 y 34 km 156, Luján</p>
        </div>
      </footer>

      {/* ── APPEARANCE SWITCHER ────────────────────────── */}
      <div className="fixed bottom-5 right-5 z-[300]">
        <button
          onClick={() => setPanelOpen(!panelOpen)}
          className="app-switcher-btn"
          aria-label="Cambiar apariencia"
          aria-expanded={panelOpen}
        >
          <Palette size={22} />
        </button>

        {panelOpen && (
          <div className="absolute bottom-16 right-0 glass-strong rounded-2xl p-5 w-64 shadow-xl">
            <p className="text-sm font-semibold mb-4">Apariencia</p>

            <div className="flex flex-wrap gap-1.5">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`chip-btn ${mode === m.id ? 'active' : ''}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
