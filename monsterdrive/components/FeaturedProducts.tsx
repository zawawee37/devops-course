'use client'

import Link from 'next/link'
import { getFeaturedProducts } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import { useLang } from '@/contexts/LanguageContext'

export default function FeaturedProducts() {
  const { t } = useLang()
  const featured = getFeaturedProducts()

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
        <div>
          <h2 className="font-orbitron font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-3">
            {t('products.title')}
          </h2>
          <p className="text-gray-500 text-sm max-w-md">{t('products.subtitle')}</p>
          <div className="mt-4 h-px w-24 bg-gradient-to-r from-accent-cyan to-transparent" />
        </div>
        <Link href="/products" className="btn-outline text-xs whitespace-nowrap">
          {t('cat.explore')} All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  )
}
