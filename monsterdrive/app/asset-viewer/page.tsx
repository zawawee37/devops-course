'use client'

import dynamic from 'next/dynamic'
import { useLang } from '@/contexts/LanguageContext'

const ThreeViewer = dynamic(() => import('@/components/ThreeViewer'), {
  ssr: false,
  loading: () => (
    <div className="h-96 border-glow flex items-center justify-center">
      <div className="font-orbitron text-xs text-accent-cyan/60 tracking-widest animate-pulse">
        LOADING 3D ENGINE...
      </div>
    </div>
  ),
})

export default function AssetViewerPage() {
  const { t } = useLang()

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-accent-cyan" />
          <span className="font-orbitron text-xs text-accent-cyan tracking-widest uppercase">Interactive</span>
        </div>
        <h1 className="font-orbitron font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
          {t('viewer.title')}
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl">
          {t('viewer.subtitle')}
        </p>
      </div>

      {/* Viewer */}
      <ThreeViewer />

      {/* Info cards */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            icon: '⟳',
            title: 'Orbit',
            desc: 'Left-click + drag to rotate the model in 3D space',
          },
          {
            icon: '⊕',
            title: 'Zoom',
            desc: 'Scroll wheel to zoom in and out',
          },
          {
            icon: '⊞',
            title: 'Pan',
            desc: 'Right-click + drag to pan the camera',
          },
        ].map((item) => (
          <div key={item.title} className="border-glow bg-bg-card p-5 clip-tech">
            <div className="font-orbitron text-2xl text-accent-cyan mb-2">{item.icon}</div>
            <div className="font-orbitron text-sm text-white mb-1">{item.title}</div>
            <div className="text-gray-500 text-xs leading-relaxed">{item.desc}</div>
          </div>
        ))}
      </div>

      {/* Supported formats */}
      <div className="mt-8 border-glow bg-bg-card/50 p-6">
        <h3 className="font-orbitron text-sm text-gray-400 uppercase tracking-widest mb-4">
          Supported Formats
        </h3>
        <div className="flex flex-wrap gap-3">
          {['.GLB', '.GLTF'].map((fmt) => (
            <span key={fmt} className="clip-badge border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan font-orbitron text-xs px-3 py-1">
              {fmt}
            </span>
          ))}
          <span className="text-gray-600 text-xs self-center ml-2">Max file size: 100MB</span>
        </div>
      </div>
    </div>
  )
}
