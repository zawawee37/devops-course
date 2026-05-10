'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { products, Category } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import { useLang } from '@/contexts/LanguageContext'

const CATEGORIES: { key: 'all' | Category; labelKey: string }[] = [
  { key: 'all', labelKey: 'products.filter.all' },
  { key: 'small', labelKey: 'products.filter.small' },
  { key: 'medium', labelKey: 'products.filter.medium' },
  { key: 'large', labelKey: 'products.filter.large' },
  { key: 'custom', labelKey: 'products.filter.custom' },
]

function ProductsInner() {
  const { t } = useLang()
  const searchParams = useSearchParams()
  const [active, setActive] = useState<'all' | Category>('all')

  useEffect(() => {
    const cat = searchParams.get('category') as Category | null
    if (cat && ['small', 'medium', 'large', 'custom'].includes(cat)) {
      setActive(cat)
    }
  }, [searchParams])

  const filtered = active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-accent-cyan" />
          <span className="font-orbitron text-xs text-accent-cyan tracking-widest uppercase">Catalog</span>
        </div>
        <h1 className="font-orbitron font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
          {t('products.title')}
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl">
          {t('products.subtitle')}
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map(({ key, labelKey }) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`font-orbitron text-xs tracking-widest uppercase px-4 py-2 border transition-all duration-200 ${
              active === key
                ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/10 shadow-glow-sm'
                : 'border-border-glow text-gray-500 hover:border-accent-cyan/40 hover:text-gray-300'
            }`}
          >
            {t(labelKey as Parameters<typeof t>[0])}
          </button>
        ))}
        <span className="ml-auto font-mono text-xs text-gray-600 self-center">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsInner />
    </Suspense>
  )
}
