'use client'

import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { useLang } from '@/contexts/LanguageContext'

// OWASP A03: strip HTML tags and enforce max length
function sanitize(value: string, maxLen = 2000): string {
  return value.replace(/<[^>]*>/g, '').slice(0, maxLen)
}

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function ContactForm() {
  const { t } = useLang()
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [cooldown, setCooldown] = useState(false)

  const [fields, setFields] = useState({
    from_name: '',
    from_email: '',
    phone: '',
    subject: 'general',
    message: '',
  })

  function update(key: keyof typeof fields, value: string) {
    setFields((f) => ({ ...f, [key]: sanitize(value) }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (cooldown || status === 'sending') return

    // Basic validation
    if (!fields.from_name.trim() || !fields.from_email.trim() || !fields.message.trim()) return

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(fields.from_email)) return

    setStatus('sending')

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? ''
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? ''
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? ''

    try {
      await emailjs.send(serviceId, templateId, {
        from_name: fields.from_name,
        from_email: fields.from_email,
        phone: fields.phone,
        subject: fields.subject,
        message: fields.message,
      }, publicKey)

      setStatus('success')
      setCooldown(true)
      setFields({ from_name: '', from_email: '', phone: '', subject: 'general', message: '' })
      setTimeout(() => setCooldown(false), 30_000)
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-bg-secondary border border-border-glow text-gray-200 text-sm px-4 py-3 outline-none focus:border-accent-cyan/60 focus:ring-1 focus:ring-accent-cyan/20 transition-all duration-200 placeholder-gray-600 font-inter'

  const subjects = [
    { value: 'general', label: t('contact.subject.general') },
    { value: 'quote', label: t('contact.subject.quote') },
    { value: 'custom', label: t('contact.subject.custom') },
    { value: 'support', label: t('contact.subject.support') },
  ]

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-orbitron text-xs text-gray-500 uppercase tracking-widest mb-2">
            {t('contact.name')} <span className="text-accent-cyan">*</span>
          </label>
          <input
            type="text"
            className={inputClass}
            placeholder="John Doe"
            value={fields.from_name}
            onChange={(e) => update('from_name', e.target.value)}
            maxLength={100}
            required
          />
        </div>
        <div>
          <label className="block font-orbitron text-xs text-gray-500 uppercase tracking-widest mb-2">
            {t('contact.email')} <span className="text-accent-cyan">*</span>
          </label>
          <input
            type="email"
            className={inputClass}
            placeholder="you@example.com"
            value={fields.from_email}
            onChange={(e) => update('from_email', e.target.value)}
            maxLength={200}
            required
          />
        </div>
      </div>

      {/* Phone + Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-orbitron text-xs text-gray-500 uppercase tracking-widest mb-2">
            {t('contact.phone')}
          </label>
          <input
            type="tel"
            className={inputClass}
            placeholder="+66 8x xxx xxxx"
            value={fields.phone}
            onChange={(e) => update('phone', e.target.value)}
            maxLength={20}
          />
        </div>
        <div>
          <label className="block font-orbitron text-xs text-gray-500 uppercase tracking-widest mb-2">
            {t('contact.subject')}
          </label>
          <select
            className={inputClass + ' cursor-pointer'}
            value={fields.subject}
            onChange={(e) => update('subject', e.target.value)}
          >
            {subjects.map((s) => (
              <option key={s.value} value={s.value} className="bg-bg-card">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block font-orbitron text-xs text-gray-500 uppercase tracking-widest mb-2">
          {t('contact.message')} <span className="text-accent-cyan">*</span>
        </label>
        <textarea
          rows={6}
          className={inputClass + ' resize-none'}
          placeholder="Describe your project or inquiry..."
          value={fields.message}
          onChange={(e) => update('message', e.target.value)}
          maxLength={2000}
          required
        />
        <div className="text-right text-xs text-gray-600 mt-1 font-mono">
          {fields.message.length}/2000
        </div>
      </div>

      {/* Status messages */}
      {status === 'success' && (
        <div className="border border-emerald-400/30 bg-emerald-400/10 text-emerald-400 text-sm px-4 py-3 font-inter">
          ✓ {t('contact.success')}
        </div>
      )}
      {status === 'error' && (
        <div className="border border-red-400/30 bg-red-400/10 text-red-400 text-sm px-4 py-3 font-inter">
          ✗ {t('contact.error')}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'sending' || cooldown}
        className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? t('contact.sending') : t('contact.send')}
      </button>
    </form>
  )
}
