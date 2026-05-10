import type { Metadata } from 'next'
import '@/styles/globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'MonsterDrive — Precision Motor Driver Technology',
  description:
    'High-performance motor driver boards for industrial, robotics, and custom applications. Small, medium, large, and custom configurations available.',
  keywords: ['motor driver', 'BLDC controller', 'motor control board', 'robotics', 'industrial automation'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-bg-primary text-white antialiased">
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
