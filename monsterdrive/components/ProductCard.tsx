'use client'

import Link from 'next/link'
import { Product } from '@/data/products'
import { useLang } from '@/contexts/LanguageContext'

interface Props {
  product: Product
}

const categoryColors: Record<string, string> = {
  small: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  medium: 'text-accent-cyan border-accent-cyan/30 bg-accent-cyan/10',
  large: 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  custom: 'text-purple-400 border-purple-400/30 bg-purple-400/10',
}

export default function ProductCard({ product }: Props) {
  const { lang, t } = useLang()

  const isCustom = product.category === 'custom'

  return (
    <div className="group relative clip-tech border-glow bg-bg-card card-hover flex flex-col h-full">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent-cyan/60 to-transparent" />

      {/* Image / SVG placeholder */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-bg-secondary flex items-center justify-center">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <BoardSVG category={product.category} />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />

        {/* Badge */}
        <div className={`absolute top-3 right-3 clip-badge border text-xs font-orbitron px-2 py-0.5 uppercase tracking-widest ${categoryColors[product.category]}`}>
          {t(`products.filter.${product.category}` as Parameters<typeof t>[0])}
        </div>

        {/* Stock */}
        <div className="absolute top-3 left-3">
          {product.inStock ? (
            <span className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {isCustom ? t('products.custom_order') : t('products.instock')}
            </span>
          ) : (
            <span className="text-xs text-gray-500">Pre-order</span>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Name */}
        <h3 className="font-orbitron font-bold text-lg text-white group-hover:text-accent-cyan transition-colors mb-1">
          {product.name[lang]}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1">
          {product.tagline[lang]}
        </p>

        {/* Key specs */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          <SpecPill label={t('products.voltage')} value={product.specs.voltage} />
          <SpecPill label={t('products.current')} value={product.specs.current.split('/')[0].trim()} />
          <SpecPill label={t('products.weight')} value={product.specs.weight} />
          <SpecPill label={t('products.interface')} value={product.specs.interface[0]} />
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div className="font-orbitron font-bold text-lg">
            {isCustom ? (
              <span className="text-accent-cyan text-sm">RFQ</span>
            ) : (
              <span className="text-white">
                ฿{product.price.toLocaleString()}
              </span>
            )}
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="btn-outline text-xs px-4 py-2"
          >
            {t('products.view')}
          </Link>
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
}

function SpecPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bg-secondary/80 border border-border-glow px-2.5 py-1.5 rounded-sm">
      <div className="text-gray-600 text-xs uppercase tracking-wider leading-none mb-0.5">{label}</div>
      <div className="text-gray-300 text-xs font-mono truncate">{value}</div>
    </div>
  )
}

function BoardSVG({ category }: { category: string }) {
  const colors = {
    small: '#00d4ff',
    medium: '#00d4ff',
    large: '#0066ff',
    custom: '#a855f7',
  }
  const c = colors[category as keyof typeof colors] ?? '#00d4ff'

  return (
    <svg viewBox="0 0 200 140" className="w-40 h-28 opacity-80" fill="none">
      <rect x="20" y="20" width="160" height="100" rx="4" stroke={c} strokeWidth="1.5" fill={`${c}08`} />
      <rect x="30" y="30" width="60" height="40" rx="2" stroke={c} strokeWidth="1" strokeOpacity="0.6" fill={`${c}15`} />
      <rect x="100" y="30" width="70" height="40" rx="2" stroke={c} strokeWidth="1" strokeOpacity="0.4" fill={`${c}10`} />
      <circle cx="50" cy="90" r="8" stroke={c} strokeWidth="1" strokeOpacity="0.7" fill={`${c}20`} />
      <circle cx="75" cy="90" r="8" stroke={c} strokeWidth="1" strokeOpacity="0.7" fill={`${c}20`} />
      <circle cx="100" cy="90" r="8" stroke={c} strokeWidth="1" strokeOpacity="0.7" fill={`${c}20`} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={130 + i * 10} y={82} width={4} height={16} rx="1" fill={c} fillOpacity="0.5" />
      ))}
      <line x1="30" y1="75" x2="100" y2="75" stroke={c} strokeWidth="0.5" strokeOpacity="0.3" />
      <line x1="100" y1="75" x2="170" y2="75" stroke={c} strokeWidth="0.5" strokeOpacity="0.3" />
      <line x1="60" y1="30" x2="60" y2="80" stroke={c} strokeWidth="0.5" strokeOpacity="0.2" />
    </svg>
  )
}
