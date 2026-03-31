'use client'

import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { View, Preload } from '@react-three/drei'
import * as THREE from 'three'

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    if (!gl) return false
    const loseCtx = (gl as WebGLRenderingContext).getExtension(
      'WEBGL_lose_context'
    )
    if (loseCtx) loseCtx.loseContext()
    return true
  } catch {
    return false
  }
}

export default function SceneCanvas() {
  const [container, setContainer] = useState<HTMLElement | null>(null)
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    if (!isWebGLAvailable()) {
      document.documentElement.setAttribute('data-no-webgl', '')
      return
    }
    const el = document.getElementById('page-root')
    if (el) {
      setContainer(el)
      setSupported(true)
    }
  }, [])

  if (!supported || !container) return null

  return (
    <Canvas
      eventSource={container}
      eventPrefix="client"
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'default',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.28,
        failIfMajorPerformanceCaveat: false,
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <Suspense fallback={null}>
        <View.Port />
        <Preload all />
      </Suspense>
    </Canvas>
  )
}
