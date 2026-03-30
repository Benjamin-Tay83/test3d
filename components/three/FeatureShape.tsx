'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { Suspense } from 'react'

type ShapeType = 'sphere' | 'torus' | 'octahedron'

function Shape({
  type,
  color,
}: {
  type: ShapeType
  color: string
}) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3
      ref.current.rotation.y = state.clock.elapsedTime * 0.4
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={ref}>
        {type === 'sphere' && <sphereGeometry args={[1, 64, 64]} />}
        {type === 'torus' && <torusGeometry args={[0.8, 0.35, 32, 64]} />}
        {type === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
        {type === 'sphere' ? (
          <MeshDistortMaterial
            color={color}
            roughness={0.2}
            metalness={0.8}
            distort={0.3}
            speed={3}
          />
        ) : (
          <meshStandardMaterial
            color={color}
            roughness={0.15}
            metalness={0.9}
            emissive={color}
            emissiveIntensity={0.2}
          />
        )}
      </mesh>
    </Float>
  )
}

export default function FeatureShape({
  type = 'sphere',
  color = '#00D4FF',
}: {
  type?: ShapeType
  color?: string
}) {
  return (
    <div className="w-full h-40 md:h-48">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight
            color={color}
            intensity={30}
            position={[2, 2, 3]}
          />
          <pointLight
            color="#7B2FBE"
            intensity={15}
            position={[-2, -1, 2]}
          />
          <Shape type={type} color={color} />
        </Suspense>
      </Canvas>
    </div>
  )
}
