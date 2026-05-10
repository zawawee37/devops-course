'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { useLang } from '@/contexts/LanguageContext'

export default function HeroSection() {
  const { t } = useLang()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.6 + 0.1,
      })
    }

    function draw() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,212,255,${p.alpha})`
        ctx.fill()

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x
          const dy = particles[j].y - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0,212,255,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Neon orbs */}
      <div className="orb w-96 h-96 bg-accent-blue/20 -top-32 -left-32" aria-hidden="true" />
      <div className="orb w-80 h-80 bg-accent-cyan/15 top-1/2 -right-40 animate-pulse-slow" aria-hidden="true" />
      <div className="orb w-64 h-64 bg-accent-blue/10 bottom-0 left-1/4" aria-hidden="true" />

      {/* Scan line */}
      <div className="scan-line" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="clip-badge bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-orbitron text-xs tracking-widest px-4 py-2 uppercase">
            ⚡ Next-Gen Motor Control Technology
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-orbitron font-black leading-none mb-6">
          <span
            className="block text-4xl sm:text-6xl lg:text-8xl text-white"
            style={{ textShadow: '0 0 80px rgba(0,212,255,0.2)' }}
          >
            {t('hero.title1')}
          </span>
          <span
            className="block text-4xl sm:text-6xl lg:text-8xl text-glow"
            style={{
              WebkitTextStroke: '1px rgba(0,212,255,0.3)',
              background: 'linear-gradient(135deg, #00d4ff, #0066ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {t('hero.title2')}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-10 font-inter">
          {t('hero.subtitle')}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/products" className="btn-primary">
            {t('hero.cta1')}
          </Link>
          <Link href="/contact" className="btn-outline">
            {t('hero.cta2')}
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: t('stats.boards'), label: t('stats.boards.label') },
            { value: t('stats.current'), label: t('stats.current.label') },
            { value: t('stats.voltage'), label: t('stats.voltage.label') },
            { value: t('stats.custom'), label: t('stats.custom.label') },
          ].map((stat) => (
            <div
              key={stat.label}
              className="clip-tech border-glow bg-bg-card/50 p-4 sm:p-6 backdrop-blur-sm"
            >
              <div className="font-orbitron font-bold text-2xl sm:text-3xl text-accent-cyan text-glow">
                {stat.value}
              </div>
              <div className="font-inter text-xs text-gray-500 mt-1 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 text-gray-600 animate-bounce">
          <span className="font-orbitron text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-accent-cyan/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}
