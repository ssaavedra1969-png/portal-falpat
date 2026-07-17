import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Grupo FALPAT — Portal',
  description: 'Portal principal del Grupo FALPET SRL. Acceso a todas las aplicaciones del sistema.',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-bg text-txt-primary antialiased">
        {children}
      </body>
    </html>
  )
}
