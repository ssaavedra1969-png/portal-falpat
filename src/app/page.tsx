'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  BarChart3, Bot, Wrench, Box, ArrowRight, ExternalLink, Menu, X, ChevronDown
} from 'lucide-react'

/* ── data ────────────────────────────────────────────────────────── */

const APPS = [
  {
    id: 'mantenimiento',
    title: 'Mantenimiento',
    subtitle: 'Control de Flota',
    description: 'Mantenimiento, VTV, seguro, combustible, multas y documentación de la flota.',
    url: 'https://falpat-control-de-vehiculos.vercel.app/dashboard',
    icon: Wrench,
    gradient: 'from-amber-500 to-orange-400',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.25)',
    features: ['Mantenimiento', 'VTV', 'Seguro', 'Combustible', 'Multas'],
  },
  {
    id: 'stock',
    title: 'Stock',
    subtitle: 'Gestión de Inventario',
    description: 'Control de stock, movimientos y disponibilidad de materiales en tiempo real.',
    url: 'https://stock-gamma-inky.vercel.app/',
    icon: Box,
    gradient: 'from-blue-500 to-cyan-400',
    bg: 'rgba(59,130,246,0.12)',
    border: 'rgba(59,130,246,0.25)',
    features: ['Inventario', 'Movimientos', 'Disponibilidad', 'Reportes'],
  },
  {
    id: 'ventas',
    title: 'Ventas',
    subtitle: 'Gestión Comercial',
    description: 'Presupuestos, remitos, facturación, salidas y cobranza. Sistema completo de gestión comercial.',
    url: 'https://ventas-falpat.vercel.app/dashboard',
    icon: BarChart3,
    gradient: 'from-violet-600 to-cyan-400',
    bg: 'rgba(108,60,225,0.12)',
    border: 'rgba(108,60,225,0.25)',
    features: ['Presupuestos', 'Remitos', 'Facturación', 'Logística', 'Informes'],
  },
  {
    id: 'bots',
    title: 'Bots',
    subtitle: 'Asistentes IA',
    description: 'Bots inteligentes con IA que atienden a tus clientes por WhatsApp las 24 horas del día.',
    url: 'https://whatsapp-bot-falpat.vercel.app/',
    icon: Bot,
    gradient: 'from-emerald-500 to-cyan-400',
    bg: 'rgba(16,185,129,0.12)',
    border: 'rgba(16,185,129,0.25)',
    features: ['IA Groq Llama 3.3', 'Firebase', 'Atención 24/7', 'Admin Panel'],
  },
]

/* ── page ────────────────────────────────────────────────────────── */

export default function PortalPage() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeApp, setActiveApp] = useState<string | null>(null)

  /* scroll listener */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  return (
    <>
      {/* grid bg */}
      <div className="grid-bg" />

      {/* ── NAVBAR ─────────────────────────────────────── */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-brand flex items-center justify-center">
              <span className="text-white font-extrabold text-sm">F</span>
            </div>
            <span className="font-bold text-lg tracking-tight hidden sm:block">
              Grupo <span className="text-gradient">FALPAT</span>
            </span>
          </a>

          {/* desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#apps" className="btn-primary text-sm flex items-center gap-2">
              Acceder a las Apps <ChevronDown size={14} />
            </a>
            <a href="https://hormigon.grupofalpat.com.ar/" target="_blank" rel="noopener" className="btn-glass text-sm flex items-center gap-2">
              Sitio Institucional <ExternalLink size={14} />
            </a>
          </div>

          {/* mobile hamburger */}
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
        <a
          href="#apps"
          onClick={closeMobile}
          className="btn-primary mt-4 text-lg"
        >
          Acceder a las Apps
        </a>
        <a
          href="https://hormigon.grupofalpat.com.ar/"
          target="_blank"
          rel="noopener"
          onClick={closeMobile}
          className="btn-glass mt-4 text-lg"
        >
          Sitio Institucional
        </a>
      </div>

      {/* ── HERO ───────────────────────────────────────── */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-16">
        {/* animated orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="orb-1 absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-purple/10 blur-[120px]" />
          <div className="orb-2 absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-cyan/8 blur-[100px]" />
        </div>

        <div className="relative z-10 text-center px-5 max-w-5xl mx-auto">
          {/* badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-txt-secondary">Portal interno — Todas las apps activas</span>
          </div>

          {/* title */}
          <h1 className="animate-fade-in-up delay-1 text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[0.95] mb-6">
            <span className="text-gradient neon">Grupo</span>
            <br />
            <span className="text-txt-primary">FALPAT</span>
          </h1>

          {/* subtitle */}
          <p className="animate-fade-in-up delay-2 text-lg sm:text-xl text-txt-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            Acceso unificado a todas las aplicaciones de la empresa
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-in-up delay-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#apps" className="btn-primary text-base flex items-center gap-2 group">
              Acceder a las Apps
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="https://hormigon.grupofalpat.com.ar/" target="_blank" rel="noopener" className="btn-glass text-base flex items-center gap-2">
              Sitio Institucional <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={24} className="text-txt-muted" />
        </div>
      </section>

      {/* ── APPS ───────────────────────────────────────── */}
      <section id="apps" className="relative py-24 sm:py-32 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
              <span className="text-xs text-txt-muted uppercase tracking-widest">Aplicaciones</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Nuestras <span className="text-gradient">Apps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {APPS.map((app, i) => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener"
                className={`app-card glass`}
                style={{ animationDelay: `${i * 0.15}s` }}
                onMouseEnter={() => setActiveApp(app.id)}
                onMouseLeave={() => setActiveApp(null)}
              >
                {/* icon */}
                <div
                  className="app-card-icon"
                  style={{ background: app.bg }}
                >
                  <app.icon size={28} style={{ color: app.border.replace('0.25', '1') }} />
                </div>

                {/* content */}
                <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: app.border.replace('0.25', '0.8') }}>
                  {app.subtitle}
                </div>
                <h3 className="text-2xl font-bold mb-3">{app.title}</h3>
                <p className="text-txt-secondary text-sm leading-relaxed mb-5">{app.description}</p>

                {/* features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {app.features.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-2.5 py-1 rounded-md"
                      style={{ background: app.bg, color: app.border.replace('0.25', '0.9') }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: app.border.replace('0.25', '1') }}>
                  Abrir aplicación
                  <ArrowRight size={16} className={`transition-transform ${activeApp === app.id ? 'translate-x-1' : ''}`} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer className="relative py-10 px-5">
        <div className="footer-line mb-8" />
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-txt-muted text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-brand flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">F</span>
            </div>
            <span>© 2026 Grupo FALPAT SRL</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Portal interno</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Ruta 6 y 34 km 156, Luján</span>
          </div>
        </div>
      </footer>
    </>
  )
}
