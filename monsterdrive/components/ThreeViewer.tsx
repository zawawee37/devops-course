'use client'

import { Suspense, useRef, useState, useCallback, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Grid, Environment, useGLTF, Center } from '@react-three/drei'
import { useDropzone } from 'react-dropzone'
import * as THREE from 'three'
import { useLang } from '@/contexts/LanguageContext'

// ---------------------------------------------------------------------------
// Internal: renders a GLTF model from a URL (adds scene to a group via ref)
// ---------------------------------------------------------------------------
function GltfModel({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  const groupRef = useRef<THREE.Group>(null)

  useEffect(() => {
    const group = groupRef.current
    if (!group) return
    group.clear()
    group.add(scene)
    return () => { group.clear() }
  }, [scene])

  return (
    <Center>
      <group ref={groupRef} />
    </Center>
  )
}

// Fallback placeholder geometry (circuit-board-like)
function PlaceholderModel({ wireframe }: { wireframe: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.3
  })

  const mat = <meshStandardMaterial color="#00d4ff" wireframe={wireframe} emissive="#003355" roughness={0.2} metalness={0.8} />

  return (
    <group ref={groupRef}>
      {/* PCB base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.4, 0.08, 1.6]} />
        <meshStandardMaterial color="#0a2a1a" wireframe={wireframe} roughness={0.6} metalness={0.4} />
      </mesh>
      {/* Main IC */}
      <mesh position={[-0.4, 0.1, 0]}>
        <boxGeometry args={[0.6, 0.12, 0.5]} />
        {mat}
      </mesh>
      {/* Capacitors */}
      {[-0.4, 0, 0.4].map((x, i) => (
        <mesh key={i} position={[0.6, 0.15, x]}>
          <cylinderGeometry args={[0.08, 0.08, 0.28, 12]} />
          <meshStandardMaterial color="#1a4a3a" wireframe={wireframe} roughness={0.3} metalness={0.7} />
        </mesh>
      ))}
      {/* Connector pins */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((z, i) => (
        <mesh key={i} position={[-1.1, 0.12, z]}>
          <boxGeometry args={[0.06, 0.2, 0.06]} />
          <meshStandardMaterial color="#c0a060" wireframe={wireframe} roughness={0.1} metalness={0.9} />
        </mesh>
      ))}
      {/* Power traces */}
      <mesh position={[0, 0.05, 0.7]}>
        <boxGeometry args={[2.2, 0.02, 0.05]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.4} wireframe={wireframe} />
      </mesh>
    </group>
  )
}

// Reset camera helper
function CameraReset({ trigger }: { trigger: number }) {
  const { camera } = useThree()
  useEffect(() => {
    if (trigger === 0) return
    camera.position.set(4, 3, 4)
    camera.lookAt(0, 0, 0)
  }, [trigger, camera])
  return null
}

// ---------------------------------------------------------------------------
// Main exported component
// ---------------------------------------------------------------------------
export default function ThreeViewer() {
  const { t } = useLang()
  const [modelUrl, setModelUrl] = useState<string | null>(null)
  const [wireframe, setWireframe] = useState(false)
  const [resetTrigger, setResetTrigger] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const onDrop = useCallback((accepted: File[]) => {
    const file = accepted[0]
    if (!file) return
    // Only accept .glb / .gltf (OWASP A03: validate file type)
    if (!file.name.match(/\.(glb|gltf)$/i)) return
    if (file.size > 100 * 1024 * 1024) return // 100MB max
    const url = URL.createObjectURL(file)
    setModelUrl(url)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'model/gltf-binary': ['.glb'], 'model/gltf+json': ['.gltf'] },
    maxFiles: 1,
    noClick: !!modelUrl,
  })

  function handleScreenshot() {
    const canvas = document.querySelector('canvas')
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'monsterdrive-model.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Drop zone hint when no model loaded */}
      {!modelUrl && (
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed transition-all duration-300 cursor-pointer flex flex-col items-center justify-center py-16 px-6 text-center
            ${isDragActive
              ? 'border-accent-cyan bg-accent-cyan/10'
              : 'border-border-glow bg-bg-card hover:border-accent-cyan/50 hover:bg-bg-card/80'
            }`}
        >
          <input {...getInputProps()} />
          <div className="w-16 h-16 mb-4 border border-border-glow flex items-center justify-center">
            <svg viewBox="0 0 48 48" className="w-8 h-8 text-accent-cyan" fill="none">
              <path d="M24 8v24M14 22l10-14 10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="8" y="34" width="32" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <p className="font-orbitron text-sm text-gray-300 tracking-widest mb-2">
            {t('viewer.drop')}
          </p>
          <p className="text-gray-600 text-xs">{t('viewer.drop.sub')}</p>
        </div>
      )}

      {/* 3D Canvas */}
      <div className="relative border-glow overflow-hidden" style={{ height: 'clamp(320px, 60vh, 600px)' }}>
        <Canvas
          ref={canvasRef}
          camera={{ position: [4, 3, 4], fov: 50 }}
          gl={{ preserveDrawingBuffer: true, antialias: true }}
          className="w-full h-full"
        >
          <color attach="background" args={['#0d1117']} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-5, 3, -5]} intensity={0.5} color="#00d4ff" />
          <pointLight position={[5, 1, -3]} intensity={0.3} color="#0066ff" />

          <Suspense fallback={null}>
            {modelUrl ? (
              <GltfModel url={modelUrl} />
            ) : (
              <PlaceholderModel wireframe={wireframe} />
            )}
            <Environment preset="city" />
          </Suspense>

          <Grid
            args={[20, 20]}
            cellColor="rgba(0,212,255,0.1)"
            sectionColor="rgba(0,212,255,0.2)"
            fadeDistance={15}
            position={[0, -0.5, 0]}
          />

          <OrbitControls enableDamping dampingFactor={0.08} />
          <CameraReset trigger={resetTrigger} />
        </Canvas>

        {/* Overlay: tip */}
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-gray-600 text-xs font-mono whitespace-nowrap pointer-events-none">
          {t('viewer.tip')}
        </p>

        {modelUrl && (
          <p className="absolute top-3 left-1/2 -translate-x-1/2 text-accent-cyan/60 text-xs font-orbitron pointer-events-none">
            {t('viewer.demo')}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setResetTrigger((n) => n + 1)}
          className="btn-outline text-xs px-4 py-2"
        >
          {t('viewer.reset')}
        </button>
        <button
          onClick={() => setWireframe((w) => !w)}
          className={`btn-outline text-xs px-4 py-2 ${wireframe ? 'border-accent-cyan text-accent-cyan' : ''}`}
        >
          {t('viewer.wireframe')}
        </button>
        <button onClick={handleScreenshot} className="btn-outline text-xs px-4 py-2">
          {t('viewer.screenshot')}
        </button>
        {modelUrl && (
          <button
            onClick={() => {
              URL.revokeObjectURL(modelUrl)
              setModelUrl(null)
              setWireframe(false)
            }}
            className="btn-outline text-xs px-4 py-2 border-red-500/30 text-red-400 hover:border-red-500"
          >
            Clear Model
          </button>
        )}

        {/* Drop area when model is loaded */}
        {modelUrl && (
          <div
            {...getRootProps()}
            className="btn-outline text-xs px-4 py-2 cursor-pointer"
          >
            <input {...getInputProps()} />
            Load New File
          </div>
        )}
      </div>
    </div>
  )
}
