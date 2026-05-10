'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'
import { Product } from '@/data/products'
import SpecTable from '@/components/SpecTable'
import { useLang } from '@/contexts/LanguageContext'

const ThreeViewer = dynamic(() => import('@/components/ThreeViewer'), { ssr: false })

export default function ProductDetailClient({ product }: { product: Product }) {
  const { lang, t } = useLang()

  const isCustom = product.category === 'custom'

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Back */}
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-accent-cyan text-sm font-orbitron tracking-wider transition-colors mb-8"
      >
        {t('detail.back')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: 3D viewer */}
        <div>
          <div className="sticky top-24">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-px flex-1 bg-gradient-to-r from-accent-cyan/50 to-transparent" />
              <span className="font-orbitron text-xs text-accent-cyan tracking-widest">{t('detail.viewer')}</span>
            </div>
            <ThreeViewer />
          </div>
        </div>

        {/* Right: Info */}
        <div>
          {/* Category badge */}
          <span className="clip-badge bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-orbitron text-xs tracking-widest px-3 py-1 uppercase inline-block mb-4">
            {product.category}
          </span>

          <h1 className="font-orbitron font-black text-4xl sm:text-5xl text-white mb-3">
            {product.name[lang]}
          </h1>
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            {product.tagline[lang]}
          </p>

          {/* Price */}
          {!isCustom && (
            <div className="border-glow clip-tech bg-bg-card p-5 mb-8 inline-block">
              <div className="font-orbitron text-3xl font-bold text-white">
                ฿{product.price.toLocaleString()}
              </div>
              <div className="text-gray-500 text-xs mt-1 uppercase tracking-wider">
                {product.inStock ? (
                  <span className="text-emerald-400">● {t('products.instock')}</span>
                ) : (
                  <span className="text-yellow-500">◌ Pre-order</span>
                )}
              </div>
            </div>
          )}

          {isCustom && (
            <div className="border-glow clip-tech bg-bg-card p-5 mb-8 inline-block">
              <div className="font-orbitron text-xl font-bold text-accent-cyan">
                Request for Quotation
              </div>
              <div className="text-gray-500 text-xs mt-1">
                Price varies by specification
              </div>
            </div>
          )}

          {/* Spec table */}
          <div className="mb-8">
            <SpecTable product={product} />
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              {isCustom ? t('detail.quote') : t('detail.quote')}
            </Link>
            <button className="btn-outline text-xs">
              {t('detail.download')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
