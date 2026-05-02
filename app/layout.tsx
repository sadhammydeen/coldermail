import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Coldermail — Reddit Lead Intelligence',
  description: 'Turn Reddit noise into revenue. Find high-intent buyers on Reddit, organize them in a CRM, and send personalized AI outreach.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
