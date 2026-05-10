'use client'

import Link from 'next/link'
import { useLang } from '@/contexts/LanguageContext'

const categories = [
  {
    key: 'small',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="8" y="12" width="32" height="24" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
        <rect x="14" y="18" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="34" cy="22" r="3" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <rect x="10" y="36" width="4" height="3" rx="0.5" fill="currentColor" fillOpacity="0.5" />
        <rect x="17" y="36" width="4" height="3" rx="0.5" fill="currentColor" fillOpacity="0.5" />
        <rect x="24" y="36" width="4" height="3" rx="0.5" fill="currentColor" fillOpacity="0.5" />
      </svg>
    ),
    color: 'text-emerald-400',
    border: 'border-emerald-400/20 hover:border-emerald-400/60',
    glow: 'hover:shadow-[0_0_20px_rgba(52,211,153,0.3)]',
    bg: 'from-emerald-400/5',
  },
  {
    key: 'medium',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="6" y="10" width="36" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
        <rect x="12" y="16" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
        <rect x="30" y="16" width="8" height="10" rx="1" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="16" cy="32" r="3" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <circle cx="26" cy="32" r="3" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={35 + i * 4} y={29} width={2} height={6} rx="0.5" fill="currentColor" fillOpacity="0.5" />
        ))}
      </svg>
    ),
    color: 'text-accent-cyan',
    border: 'border-accent-cyan/20 hover:border-accent-cyan/60',
    glow: 'hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]',
    bg: 'from-accent-cyan/5',
  },
  {
    key: 'large',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="4" y="8" width="40" height="32" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
        <rect x="10" y="14" width="16" height="12" rx="1" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
        <rect x="30" y="14" width="10" height="12" rx="1" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="14" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" />
        <circle cx="26" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={36 + i * 3} y={29} width={2} height={8} rx="0.5" fill="currentColor" fillOpacity="0.5" />
        ))}
      </svg>
    ),
    color: 'text-blue-400',
    border: 'border-blue-400/20 hover:border-blue-400/60',
    glow: 'hover:shadow-[0_0_20px_rgba(96,165,250,0.3)]',
    bg: 'from-blue-400/5',
  },
  {
    key: 'custom',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.05" />
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="24" y1="8" x2="24" y2="14" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="24" y1="34" x2="24" y2="40" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="8" y1="24" x2="14" y2="24" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="34" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
        <circle cx="24" cy="24" r="3" fill="currentColor" fillOpacity="0.8" />
      </svg>
    ),
    color: 'text-purple-400',
    border: 'border-purple-400/20 hover:border-purple-400/60',
    glow: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]',
    bg: 'from-purple-400/5',
  },
]

export default function CategorySection() {
  const { t } = useLang()

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-orbitron font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
          {t('cat.title')}
        </h2>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto">
          {t('cat.subtitle')}
        </p>
        <div className="mt-4 flex justify-center">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.key}
            href={`/products?category=${cat.key}`}
            className={`group relative clip-tech border bg-bg-card transition-all duration-300 p-6 flex flex-col gap-4 ${cat.border} ${cat.glow}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${cat.bg} to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-sm`} />

            <div className={`${cat.color} transition-transform duration-300 group-hover:scale-110`}>
              {cat.icon}
            </div>

            <div>
              <h3 className={`font-orbitron font-bold text-lg ${cat.color} mb-2`}>
                {t(`cat.${cat.key}` as Parameters<typeof t>[0])}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {t(`cat.${cat.key}.desc` as Parameters<typeof t>[0])}
              </p>
            </div>

            <div className={`mt-auto flex items-center gap-2 text-xs font-orbitron tracking-widest ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity`}>
              {t('cat.explore')} <span>→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
