import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../index.css'
import '../App.css'

export const metadata: Metadata = {
  title: 'eBOSS Systems Limited — Enterprise Technology Solutions',
  description: 'eBOSS Systems designs, secures, and supports enterprise technology for banks, government institutions, and growing enterprises.',
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64' },
    ],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
