'use client'

import ContactForm from '@/components/ContactForm'
import { useLang } from '@/contexts/LanguageContext'

export default function ContactPage() {
  const { t } = useLang()

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-accent-cyan" />
          <span className="font-orbitron text-xs text-accent-cyan tracking-widest uppercase">Connect</span>
        </div>
        <h1 className="font-orbitron font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
          {t('contact.title')}
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Form — takes 2/3 */}
        <div className="lg:col-span-2">
          <div className="border-glow bg-bg-card p-6 sm:p-8 clip-tech">
            <ContactForm />
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
          <div className="border-glow bg-bg-card p-6 clip-tech">
            <h3 className="font-orbitron text-sm text-white uppercase tracking-widest mb-6">
              {t('contact.info.title')}
            </h3>
            <div className="space-y-5">
              <ContactInfo
                icon="✉"
                label="Email"
                value={t('contact.info.email')}
                href={`mailto:${t('contact.info.email')}`}
              />
              <ContactInfo
                icon="◉"
                label="LINE"
                value={t('contact.info.line')}
              />
              <ContactInfo
                icon="◷"
                label="Hours"
                value={t('contact.info.hours')}
              />
            </div>
          </div>

          {/* Response time */}
          <div className="border-glow bg-bg-card/50 p-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-orbitron text-xs text-emerald-400 tracking-widest">ONLINE</span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">
              We typically respond within 24 business hours. For urgent inquiries, please mention it in your subject line.
            </p>
          </div>

          {/* Map placeholder */}
          <div className="border-glow bg-bg-card p-0 overflow-hidden h-48 flex items-center justify-center grid-bg">
            <div className="text-center">
              <div className="font-orbitron text-xs text-gray-600 tracking-widest">LOCATION</div>
              <div className="font-orbitron text-sm text-gray-500 mt-1">Bangkok, Thailand</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ContactInfo({
  icon,
  label,
  value,
  href,
}: {
  icon: string
  label: string
  value: string
  href?: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-accent-cyan text-lg leading-none mt-0.5">{icon}</span>
      <div>
        <div className="font-orbitron text-xs text-gray-600 uppercase tracking-widest mb-0.5">{label}</div>
        {href ? (
          <a href={href} className="text-gray-300 text-sm hover:text-accent-cyan transition-colors">
            {value}
          </a>
        ) : (
          <div className="text-gray-300 text-sm">{value}</div>
        )}
      </div>
    </div>
  )
}
