import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Baagh Media',
  description: 'Welcome to Baagh Media',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-roboto bg-white text-black">{children}</body>
    </html>
  )
} 