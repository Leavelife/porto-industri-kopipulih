import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './home-refinement.css'
import './owner-dashboard.css'
import './worker-dashboard.css'
import './ai-experience.css'
import './motion.css'
import { MotionProvider } from '@/components/motion-system'

export const metadata: Metadata = {
  title: 'KopiPulih — Menghubungkan Informasi, Mendukung Pemulihan',
  description: 'Platform komunitas untuk informasi pemulihan perkebunan kopi dan peluang kerja di Manggarai Timur.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F7F7F2',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        <MotionProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </MotionProvider>
      </body>
    </html>
  )
}
