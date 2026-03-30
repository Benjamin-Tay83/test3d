'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  Float,
  Stars,
  PerspectiveCamera,
  View,
} from '@react-three/drei'
import * as THREE from 'three'

function FloatingParticles({ count = 100 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.015
      mesh.current.rotation.x = state.clock.elapsedTime * 0.008
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#3B82F6"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function FloatingShapes() {
  const shapes = useMemo(
    () => [
      { pos: [5, 2, -4] as const, s: 0.2, c: '#3B82F6', speed: 1.2 },
      { pos: [-5, -2, -3] as const, s: 0.15, c: '#8B5CF6', speed: 1.5 },
      { pos: [4, -3, -5] as const, s: 0.12, c: '#3B82F6', speed: 1 },
      { pos: [-3, 3, -6] as const, s: 0.25, c: '#F59E0B', speed: 0.8 },
      { pos: [6, 1, -7] as const, s: 0.1, c: '#8B5CF6', speed: 1.3 },
    ],
    []
  )

  return (
    <>
      {shapes.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={2} floatIntensity={1.5}>
          <mesh
            position={s.pos as unknown as [number, number, number]}
            scale={s.s}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={s.c}
              wireframe
              transparent
              opacity={0.2}
              emissive={s.c}
              emissiveIntensity={0.4}
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function Lights() {
  const lightRef = useRef<THREE.PointLight>(null)
  const { pointer } = useThree()

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = pointer.x * 4
      lightRef.current.position.y = pointer.y * 4
    }
  })

  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight
        ref={lightRef}
        color="#3B82F6"
        intensity={30}
        distance={20}
        position={[2, 2, 5]}
      />
      <pointLight
        color="#8B5CF6"
        intensity={20}
        distance={20}
        position={[-3, -1, 4]}
      />
    </>
  )
}

function HeroContent() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      <Lights />
      <Stars
        radius={60}
        depth={50}
        count={1200}
        factor={3}
        saturation={0}
        fade
        speed={0.4}
      />
      <FloatingParticles />
      <FloatingShapes />
    </>
  )
}

export default function HeroScene() {
  return (
    <View className="absolute inset-0" style={{ zIndex: 1 }}>
      <HeroContent />
    </View>
  )
}
