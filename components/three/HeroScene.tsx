'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  MeshDistortMaterial,
  Float,
  Environment,
  Sphere,
} from '@react-three/drei'
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
} from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import { Suspense } from 'react'

function MorphingBlob() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { pointer } = useThree()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.x = t * 0.1 + pointer.y * 0.3
    meshRef.current.rotation.y = t * 0.15 + pointer.x * 0.3
    meshRef.current.rotation.z = t * 0.05
  })

  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8}>
      <Sphere ref={meshRef} args={[1.8, 128, 128]}>
        <MeshDistortMaterial
          color="#1a6fff"
          roughness={0.15}
          metalness={0.9}
          distort={0.45}
          speed={2.5}
          envMapIntensity={1}
        />
      </Sphere>
    </Float>
  )
}

function OrbitalRing({
  radius,
  count,
  speed,
  color,
  tilt,
  size = 0.04,
}: {
  radius: number
  count: number
  speed: number
  color: string
  tilt: [number, number, number]
  size?: number
}) {
  const groupRef = useRef<THREE.Group>(null)

  const spheres = useMemo(() => {
    const items = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      items.push({
        position: [
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        scale: 0.5 + Math.random() * 0.5,
      })
    }
    return items
  }, [radius, count])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * speed
    }
  })

  return (
    <group ref={groupRef} rotation={tilt}>
      {spheres.map((sphere, i) => (
        <mesh key={i} position={sphere.position} scale={sphere.scale}>
          <sphereGeometry args={[size, 12, 12]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={3}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function FloatingShapes() {
  const shapesData = useMemo(
    () => [
      {
        position: [4, 2, -3] as [number, number, number],
        rotation: [0.5, 0.3, 0] as [number, number, number],
        scale: 0.3,
        geometry: 'octahedron' as const,
        color: '#00D4FF',
      },
      {
        position: [-4.5, -1.5, -2] as [number, number, number],
        rotation: [0.2, 0.7, 0.1] as [number, number, number],
        scale: 0.25,
        geometry: 'tetrahedron' as const,
        color: '#7B2FBE',
      },
      {
        position: [3.5, -2.5, -4] as [number, number, number],
        rotation: [0.8, 0.1, 0.3] as [number, number, number],
        scale: 0.2,
        geometry: 'icosahedron' as const,
        color: '#00D4FF',
      },
      {
        position: [-3, 3, -5] as [number, number, number],
        rotation: [0.3, 0.5, 0.2] as [number, number, number],
        scale: 0.35,
        geometry: 'dodecahedron' as const,
        color: '#9B4DFF',
      },
      {
        position: [5, 0.5, -6] as [number, number, number],
        rotation: [0.6, 0.2, 0.4] as [number, number, number],
        scale: 0.15,
        geometry: 'octahedron' as const,
        color: '#00B4D8',
      },
    ],
    []
  )

  return (
    <>
      {shapesData.map((shape, i) => (
        <Float
          key={i}
          speed={1 + i * 0.3}
          rotationIntensity={1.5}
          floatIntensity={1.2}
        >
          <mesh
            position={shape.position}
            rotation={shape.rotation}
            scale={shape.scale}
          >
            {shape.geometry === 'octahedron' && (
              <octahedronGeometry args={[1, 0]} />
            )}
            {shape.geometry === 'tetrahedron' && (
              <tetrahedronGeometry args={[1, 0]} />
            )}
            {shape.geometry === 'icosahedron' && (
              <icosahedronGeometry args={[1, 0]} />
            )}
            {shape.geometry === 'dodecahedron' && (
              <dodecahedronGeometry args={[1, 0]} />
            )}
            <meshStandardMaterial
              color={shape.color}
              wireframe
              transparent
              opacity={0.25}
              emissive={shape.color}
              emissiveIntensity={0.5}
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
      lightRef.current.position.x = pointer.x * 5
      lightRef.current.position.y = pointer.y * 5
    }
  })

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight
        ref={lightRef}
        color="#00D4FF"
        intensity={60}
        distance={20}
        position={[2, 3, 5]}
      />
      <pointLight
        color="#7B2FBE"
        intensity={40}
        distance={20}
        position={[-3, -2, 4]}
      />
      <spotLight
        color="#ffffff"
        intensity={20}
        position={[0, 10, 5]}
        angle={0.3}
        penumbra={1}
      />
    </>
  )
}

function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={1.2}
        luminanceThreshold={0.3}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new THREE.Vector2(0.0005, 0.0005)}
        radialModulation={false}
        modulationOffset={0}
      />
    </EffectComposer>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
      >
        <Suspense fallback={null}>
          <Lights />
          <MorphingBlob />
          <OrbitalRing
            radius={3}
            count={40}
            speed={0.3}
            color="#00D4FF"
            tilt={[0.5, 0, 0.2]}
          />
          <OrbitalRing
            radius={3.6}
            count={30}
            speed={-0.2}
            color="#7B2FBE"
            tilt={[-0.3, 0, -0.5]}
            size={0.03}
          />
          <OrbitalRing
            radius={4.2}
            count={20}
            speed={0.15}
            color="#9B4DFF"
            tilt={[0.8, 0.3, 0]}
            size={0.025}
          />
          <FloatingShapes />
          <Environment preset="night" />
          <Effects />
        </Suspense>
      </Canvas>
    </div>
  )
}
