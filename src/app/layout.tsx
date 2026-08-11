import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Portal de Apps — Grupo FALPAT SRL',
  description: 'Portal de Apps del Grupo FALPAT SRL. Acceso unificado a todas las aplicaciones del sistema.',
  icons: { icon: '/favicon-32.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var m=localStorage.getItem('portal-mode')||'oscuro';document.documentElement.setAttribute('data-mode',m)}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-bg text-txt-primary antialiased">
        {children}
      </body>
    </html>
  )
}
