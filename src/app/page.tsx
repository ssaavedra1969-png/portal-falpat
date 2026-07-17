'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Building2, BarChart3, Bot, Truck, ArrowRight, Phone, Mail, MapPin,
  Menu, X, ExternalLink, ChevronRight, Factory, HardHat, Flame,
  Droplets, Box, Wrench, Shield, FlaskConical, Car, Calendar,
  ChevronDown
} from 'lucide-react'

/* ── data ────────────────────────────────────────────────────────── */

const APPS = [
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
    id: 'bot',
    title: 'Bot WhatsApp',
    subtitle: 'Asistente IA',
    description: 'Bot inteligente con IA que atiende a tus clientes por WhatsApp las 24 horas del día.',
    url: 'https://whatsapp-bot-falpat.vercel.app/',
    icon: Bot,
    gradient: 'from-emerald-500 to-cyan-400',
    bg: 'rgba(16,185,129,0.12)',
    border: 'rgba(16,185,129,0.25)',
    features: ['IA Groq Llama 3.3', 'Firebase', 'Atención 24/7', 'Admin Panel'],
  },
  {
    id: 'vehiculos',
    title: 'Vehículos',
    subtitle: 'Control de Flota',
    description: 'Mantenimiento, VTV, seguro, combustible, multas y documentación de la flota.',
    url: 'https://herramientas-five.vercel.app/dashboard',
    icon: Truck,
    gradient: 'from-amber-500 to-orange-400',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.25)',
    features: ['Mantenimiento', 'VTV', 'Seguro', 'Combustible', 'Multas'],
  },
]

const PRODUCTS = [
  { icon: Droplets, name: 'Hormigón Proyectado', desc: 'Aplicación neumática/hidráulica para piletones y estructuras.' },
  { icon: Flame, name: 'Mortero RDC', desc: 'Material de densidad controlada para relleno de espacios estructurales.' },
  { icon: HardHat, name: 'Fast Track', desc: 'Construcción rápida 12-24hs. Aeropistas, pavimentos, calles.' },
  { icon: Factory, name: 'Hormigón para Pavimentos', desc: 'Resistencia, durabilidad y textura para caminos y veredas.' },
  { icon: Box, name: 'Bloques de Hormigón', desc: 'Construcción económica y rápida. Medidas 1.60 x 80 x 80.' },
]

const SERVICES = [
  { icon: Wrench, name: 'Servicio Post-Venta' },
  { icon: FlaskConical, name: 'Laboratorio' },
  { icon: Truck, name: 'Alquiler de Mixer' },
  { icon: Car, name: 'Bombas Pluma y Arrastre' },
  { icon: Shield, name: 'Carga en Planta' },
]

const NAV_LINKS = [
  { label: 'Aplicaciones', href: '#apps' },
  { label: 'Productos', href: '#productos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Empresa', href: '#empresa' },
  { label: 'Contacto', href: '#contacto' },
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

  /* intersection observer for reveal */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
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

          {/* desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 text-sm text-txt-secondary hover:text-txt-primary rounded-lg hover:bg-white/[0.04] transition-all duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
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
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={closeMobile}
            className="text-2xl font-semibold text-txt-primary hover:text-gradient transition-all"
          >
            {l.label}
          </a>
        ))}
        <a
          href="https://hormigon.grupofalpat.com.ar/"
          target="_blank"
          rel="noopener"
          onClick={closeMobile}
          className="btn-primary mt-4 text-lg"
        >
          Sitio Institucional
        </a>
      </div>

      {/* ── HERO ───────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* animated orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="orb-1 absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-purple/10 blur-[120px]" />
          <div className="orb-2 absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-cyan/8 blur-[100px]" />
        </div>

        <div className="relative z-10 text-center px-5 max-w-5xl mx-auto">
          {/* badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-txt-secondary">Sistema operativo — Todas las apps activas</span>
          </div>

          {/* title */}
          <h1 className="animate-fade-in-up delay-1 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-6">
            <span className="text-gradient neon">Grupo</span>
            <br />
            <span className="text-txt-primary">FALPAT</span>
          </h1>

          {/* subtitle */}
          <p className="animate-fade-in-up delay-2 text-lg sm:text-xl md:text-2xl text-txt-secondary max-w-2xl mx-auto mb-4 leading-relaxed">
            Hormigones — Fabricación, industrialización y comercialización
            <br className="hidden sm:block" />
            de hormigones para la construcción
          </p>

          <p className="animate-fade-in-up delay-3 text-sm text-txt-muted mb-10">
            Ruta 6 y 34 km 156, Luján — Provincia de Buenos Aires, Argentina
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-in-up delay-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#apps" className="btn-primary text-base flex items-center gap-2 group">
              Acceder a las Apps
              <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a href="https://hormigon.grupofalpat.com.ar/" target="_blank" rel="noopener" className="btn-glass text-base flex items-center gap-2">
              Sitio Institucional <ExternalLink size={16} />
            </a>
          </div>

          {/* stats bar */}
          <div className="animate-fade-in-up delay-5 mt-16 glass-strong rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="stat-card">
                <div className="stat-number text-gradient">3</div>
                <div className="text-xs text-txt-muted uppercase tracking-wider">Aplicaciones</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-gradient">24/7</div>
                <div className="text-xs text-txt-muted uppercase tracking-wider">Atención IA</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-gradient">5</div>
                <div className="text-xs text-txt-muted uppercase tracking-wider">Productos</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-gradient">5+</div>
                <div className="text-xs text-txt-muted uppercase tracking-wider">Servicios</div>
              </div>
            </div>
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
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
              <span className="text-xs text-txt-muted uppercase tracking-widest">Plataformas</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Nuestras <span className="text-gradient">Aplicaciones</span>
            </h2>
            <p className="text-txt-secondary text-lg max-w-xl mx-auto">
              Herramientas digitales diseñadas para optimizar cada área de tu negocio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {APPS.map((app, i) => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener"
                className={`app-card glass reveal`}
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

          {/* add more */}
          <div className="mt-8 text-center reveal">
            <div className="inline-flex items-center gap-2 glass rounded-xl px-5 py-3 text-sm text-txt-muted hover:text-txt-secondary hover:bg-white/[0.04] transition-all cursor-default">
              <span className="text-lg">+</span>
              Más aplicaciones próximamente
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── PRODUCTOS ──────────────────────────────────── */}
      <section id="productos" className="relative py-24 sm:py-32 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
              <span className="text-xs text-txt-muted uppercase tracking-widest">Nuestros Productos</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Hormigón de <span className="text-gradient">Calidad</span>
            </h2>
            <p className="text-txt-secondary text-lg max-w-xl mx-auto">
              Soluciones constructivas con el mayor respaldo de la industria
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTS.map((p, i) => (
              <div
                key={p.name}
                className="product-card glass reveal"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-brand/10 flex items-center justify-center mb-4">
                  <p.icon size={22} className="text-brand-cyan" />
                </div>
                <h3 className="font-bold text-lg mb-2">{p.name}</h3>
                <p className="text-txt-secondary text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── SERVICIOS ──────────────────────────────────── */}
      <section id="servicios" className="relative py-24 sm:py-32 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
              <span className="text-xs text-txt-muted uppercase tracking-widest">Servicios</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Soluciones <span className="text-gradient">Integrales</span>
            </h2>
            <p className="text-txt-secondary text-lg max-w-xl mx-auto">
              Acompañamos tu obra desde la producción hasta la entrega final
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SERVICES.map((s, i) => (
              <div
                key={s.name}
                className="service-card glass reveal"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-brand/10 flex items-center justify-center mx-auto mb-4">
                  <s.icon size={24} className="text-brand-purple" />
                </div>
                <h3 className="font-semibold text-sm">{s.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── EMPRESA ─────────────────────────────────────── */}
      <section id="empresa" className="relative py-24 sm:py-32 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* left */}
            <div className="reveal">
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
                <span className="text-xs text-txt-muted uppercase tracking-widest">Sobre Nosotros</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
                Un socio confiable
                <br />
                en tu <span className="text-gradient">obra</span>
              </h2>
              <p className="text-txt-secondary text-lg leading-relaxed mb-6">
                En <strong className="text-txt-primary">Grupo FALPAT</strong> nos dedicamos a la fabricación,
                industrialización y comercialización de hormigones para la construcción.
                La tecnología y el recurso humano altamente capacitado garantizan la excelencia
                en cada etapa del proceso productivo.
              </p>
              <p className="text-txt-secondary leading-relaxed mb-8">
                Ubicados en Luján, realizamos entregas ágiles y de calidad.
                Nuestra vocación de servicio hace que el éxito de tu proyecto sea nuestro objetivo.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href="https://hormigon.grupofalpat.com.ar/" target="_blank" rel="noopener" className="btn-primary flex items-center gap-2 justify-center">
                  Conocer más <ArrowRight size={16} />
                </a>
                <a href="#contacto" className="btn-glass flex items-center gap-2 justify-center">
                  Contactanos
                </a>
              </div>
            </div>

            {/* right — feature cards */}
            <div className="grid grid-cols-2 gap-4 reveal" style={{ animationDelay: '0.2s' }}>
              {[
                { num: '156km', label: 'Ruta 6 y 34', sub: 'Luján, Buenos Aires' },
                { num: '24hs', label: 'Entrega Ágil', sub: 'Cobertura regional' },
                { num: '100%', label: 'Calidad', sub: 'Laboratorio propio' },
                { num: '2025', label: 'Nueva Planta', sub: 'Tratamiento de residuos' },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="glass rounded-2xl p-6 text-center hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="text-3xl font-black text-gradient mb-2">{item.num}</div>
                  <div className="font-semibold text-sm mb-1">{item.label}</div>
                  <div className="text-xs text-txt-muted">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── CONTACTO ────────────────────────────────────── */}
      <section id="contacto" className="relative py-24 sm:py-32 px-5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
              <span className="text-xs text-txt-muted uppercase tracking-widest">Contacto</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Hablemos de tu <span className="text-gradient">obra</span>
            </h2>
            <p className="text-txt-secondary text-lg max-w-xl mx-auto">
              Estamos listos para acompañarte en cada etapa de tu proyecto
            </p>
          </div>

          <div className="glass-strong rounded-2xl p-8 sm:p-10 reveal">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <a href="tel:+541131972072" className="contact-item group">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center shrink-0 group-hover:bg-brand-purple/20 transition-colors">
                  <Phone size={20} className="text-brand-purple" />
                </div>
                <div>
                  <div className="text-xs text-txt-muted mb-0.5">Teléfono</div>
                  <div className="font-semibold text-sm">+54 11 3197-2072</div>
                </div>
              </a>

              <a href="mailto:ventas@grupofalpat.com.ar" className="contact-item group">
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center shrink-0 group-hover:bg-brand-cyan/20 transition-colors">
                  <Mail size={20} className="text-brand-cyan" />
                </div>
                <div>
                  <div className="text-xs text-txt-muted mb-0.5">Email</div>
                  <div className="font-semibold text-sm">ventas@grupofalpat.com.ar</div>
                </div>
              </a>

              <div className="contact-item sm:col-span-2">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-brand-purple" />
                </div>
                <div>
                  <div className="text-xs text-txt-muted mb-0.5">Dirección</div>
                  <div className="font-semibold text-sm">Ruta 6 y 34 km 156, Luján, Buenos Aires, Argentina</div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-txt-muted text-sm">
                © 2026 Grupo FALPAT SRL — Todos los derechos reservados
              </p>
              <a
                href="https://hormigon.grupofalpat.com.ar/"
                target="_blank"
                rel="noopener"
                className="text-sm text-brand-cyan hover:underline flex items-center gap-1"
              >
                hormigon.grupofalpat.com.ar <ExternalLink size={12} />
              </a>
            </div>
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
            <span>Hecho con IA y dedicación</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Ruta 6 y 34 km 156, Luján</span>
          </div>
        </div>
      </footer>
    </>
  )
}
