'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/contexts/LanguageContext'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/products', label: t('nav.products') },
    { href: '/asset-viewer', label: t('nav.viewer') },
    { href: '/contact', label: t('nav.contact') },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/95 backdrop-blur-md border-b border-border-glow'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 bg-accent-cyan rounded-sm rotate-45 scale-75 group-hover:scale-100 transition-transform duration-300" />
            <div className="absolute inset-1 bg-bg-primary rounded-sm rotate-45 scale-75 group-hover:scale-90 transition-transform duration-300" />
            <div className="absolute inset-2 bg-accent-blue rounded-sm rotate-45 group-hover:bg-accent-cyan transition-colors duration-300" />
          </div>
          <span className="font-orbitron font-bold text-lg tracking-wider text-white group-hover:text-glow transition-all duration-300">
            MONSTER<span className="text-accent-cyan">DRIVE</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`font-orbitron text-xs tracking-widest uppercase transition-all duration-200 relative group ${
                  pathname === link.href
                    ? 'text-accent-cyan'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-accent-cyan transition-all duration-300 ${
                    pathname === link.href ? 'w-full shadow-glow-sm' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Lang Toggle + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setLang(lang === 'en' ? 'th' : 'en')}
            className="font-orbitron text-xs tracking-widest border border-border-glow px-3 py-1.5 text-gray-400 hover:text-accent-cyan hover:border-accent-cyan transition-all duration-200"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'TH' : 'EN'}
          </button>
          <Link href="/contact" className="btn-primary text-xs">
            {t('nav.contact')}
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'th' : 'en')}
            className="font-orbitron text-xs border border-border-glow px-2 py-1 text-gray-400 hover:text-accent-cyan transition-all"
          >
            {lang === 'en' ? 'TH' : 'EN'}
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-6 h-0.5 bg-accent-cyan transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-accent-cyan transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-accent-cyan transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-bg-secondary/98 backdrop-blur-md border-b border-border-glow">
          <ul className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-orbitron text-sm tracking-widest uppercase block py-2 transition-colors ${
                    pathname === link.href ? 'text-accent-cyan' : 'text-gray-400'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
