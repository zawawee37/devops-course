'use client'

import Link from 'next/link'
import { useLang } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t } = useLang()

  const productLinks = [
    { href: '/products?category=small', label: 'Small Drivers' },
    { href: '/products?category=medium', label: 'Medium Drivers' },
    { href: '/products?category=large', label: 'Large Drivers' },
    { href: '/products?category=custom', label: 'Custom Orders' },
  ]

  const companyLinks = [
    { href: '/asset-viewer', label: t('nav.viewer') },
    { href: '/contact', label: t('nav.contact') },
  ]

  return (
    <footer className="border-t border-border-glow bg-bg-secondary/50 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-accent-cyan rounded-sm rotate-45 scale-75" />
                <div className="absolute inset-1 bg-bg-primary rounded-sm rotate-45 scale-75" />
                <div className="absolute inset-2 bg-accent-blue rounded-sm rotate-45" />
              </div>
              <span className="font-orbitron font-bold text-lg text-white">
                MONSTER<span className="text-accent-cyan">DRIVE</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-6">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-600 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Systems Online
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-orbitron text-xs tracking-widest uppercase text-gray-400 mb-4">
              {t('footer.products')}
            </h4>
            <ul className="space-y-2">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-gray-500 hover:text-accent-cyan text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-orbitron text-xs tracking-widest uppercase text-gray-400 mb-4">
              {t('footer.company')}
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-gray-500 hover:text-accent-cyan text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="mailto:info@monsterdrive.co.th"
                  className="text-gray-500 hover:text-accent-cyan text-sm transition-colors"
                >
                  {t('contact.info.email')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border-glow flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">{t('footer.rights')}</p>
          <div className="flex items-center gap-6 text-xs text-gray-600 font-orbitron tracking-widest">
            <span className="text-accent-cyan/40">OWASP COMPLIANT</span>
            <span className="text-accent-cyan/40">HTTPS SECURED</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
