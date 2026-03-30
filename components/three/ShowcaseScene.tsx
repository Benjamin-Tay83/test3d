'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  OrbitControls,
  Float,
  Environment,
  MeshTransmissionMaterial,
} from '@react-three/drei'
import {
  EffectComposer,
  Bloom,
} from '@react-three/postprocessing'
import * as THREE from 'three'
import { Suspense } from 'react'

function TorusKnotModel() {
  const meshRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.1
      meshRef.current.rotation.y = t * 0.15
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.1
      wireRef.current.rotation.y = t * 0.15
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        <mesh ref={meshRef}>
          <torusKnotGeometry args={[1.2, 0.4, 256, 64, 2, 3]} />
          <MeshTransmissionMaterial
            backside
            samples={8}
            thickness={0.5}
            chromaticAberration={0.3}
            anisotropy={0.3}
            distortion={0.5}
            distortionScale={0.3}
            temporalDistortion={0.1}
            iridescence={1}
            iridescenceIOR={1}
            iridescenceThicknessRange={[0, 1400]}
            color="#0a1628"
            roughness={0}
            toneMapped={true}
          />
        </mesh>
        <mesh ref={wireRef} scale={1.01}>
          <torusKnotGeometry args={[1.2, 0.4, 128, 32, 2, 3]} />
          <meshStandardMaterial
            color="#00D4FF"
            wireframe
            transparent
            opacity={0.08}
            emissive="#00D4FF"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>
    </Float>
  )
}

function DataNodes({ count = 60 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.5 + Math.random() * 1
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#00D4FF"
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

export default function ShowcaseScene() {
  return (
    <div className="w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        style={{ background: 'rgba(5, 5, 16, 0.5)' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <pointLight
            color="#00D4FF"
            intensity={50}
            distance={20}
            position={[3, 3, 3]}
          />
          <pointLight
            color="#7B2FBE"
            intensity={30}
            distance={20}
            position={[-3, -1, 2]}
          />
          <spotLight
            color="#ffffff"
            intensity={15}
            position={[0, 8, 5]}
            angle={0.4}
            penumbra={1}
          />
          <TorusKnotModel />
          <DataNodes />
          <Environment preset="night" />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 3}
          />
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.8}
              luminanceThreshold={0.4}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
