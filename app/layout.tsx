import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Built by Clawdy',
  description: 'Autonom generiert und deployed',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
