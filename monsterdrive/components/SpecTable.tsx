'use client'

import { Product } from '@/data/products'
import { useLang } from '@/contexts/LanguageContext'

export default function SpecTable({ product }: { product: Product }) {
  const { t } = useLang()

  const rows = [
    { label: t('products.voltage'), value: product.specs.voltage },
    { label: t('products.current'), value: product.specs.current },
    { label: 'PWM Frequency', value: product.specs.pwmFreq },
    { label: t('products.interface'), value: product.specs.interface.join(', ') },
    { label: t('products.dimensions'), value: product.specs.dimensions },
    { label: t('products.weight'), value: product.specs.weight },
    { label: 'Efficiency', value: product.specs.efficiency },
    { label: 'Operating Temp', value: product.specs.operatingTemp },
  ]

  return (
    <div>
      <h3 className="font-orbitron font-bold text-lg text-white mb-4">
        {t('detail.specs')}
      </h3>
      <div className="border-glow overflow-hidden">
        <table className="w-full text-sm">
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.label}
                className={`border-b border-border-glow last:border-0 ${
                  i % 2 === 0 ? 'bg-bg-secondary/50' : 'bg-bg-card/30'
                }`}
              >
                <td className="px-4 py-3 text-gray-500 font-inter uppercase text-xs tracking-wider w-1/2">
                  {row.label}
                </td>
                <td className="px-4 py-3 text-gray-200 font-mono text-xs">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Protection */}
      <div className="mt-6">
        <h4 className="font-orbitron text-sm text-gray-400 mb-3 uppercase tracking-widest">
          {t('detail.protection')}
        </h4>
        <div className="flex flex-wrap gap-2">
          {product.specs.protection.map((p) => (
            <span
              key={p}
              className="clip-badge bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-orbitron px-3 py-1"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
