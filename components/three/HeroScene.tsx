'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  Float,
  Stars,
  PerspectiveCamera,
  View,
  MeshDistortMaterial,
  Sphere,
} from '@react-three/drei'
import * as THREE from 'three'
import { useMousePosition } from '../MouseTracker'

/** Single shared smoothed cursor — all layers read this in useFrame */
const smoothed = { x: 0, y: 0 }

function MouseSmooth() {
  const mouse = useMousePosition()
  useFrame(() => {
    smoothed.x += (mouse.x - smoothed.x) * 0.065
    smoothed.y += (mouse.y - smoothed.y) * 0.065
  })
  return null
}

/** Camera orbits slightly — feels like looking around a 3D space */
function CameraRig() {
  const { camera } = useThree()

  useFrame(() => {
    const mx = smoothed.x
    const my = smoothed.y
    const tx = mx * 3.2
    const ty = my * 2.4
    const tz = 8 - Math.abs(mx * my) * 0.4
    camera.position.lerp(new THREE.Vector3(tx, ty, tz), 0.08)
    camera.lookAt(0, 0, 0)
  })

  return null
}

/** Far field — moves least (depth parallax) */
function StarField() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const mx = smoothed.x
    const my = smoothed.y
    group.current.rotation.y = state.clock.elapsedTime * 0.012 + my * 0.08
    group.current.rotation.x = state.clock.elapsedTime * 0.006 + mx * -0.06
  })

  return (
    <group ref={group}>
      <Stars
        radius={90}
        depth={70}
        count={2500}
        factor={4}
        saturation={0}
        fade
        speed={0.35}
      />
    </group>
  )
}

/** Mid layer — particle cloud, stronger parallax */
function ParticleCloud({ count = 180 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28
      pos[i * 3 + 2] = (Math.random() - 0.5) * 28
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    const mx = smoothed.x
    const my = smoothed.y
    mesh.current.rotation.y =
      state.clock.elapsedTime * 0.022 + my * 0.28
    mesh.current.rotation.x =
      state.clock.elapsedTime * 0.012 + mx * -0.22
    mesh.current.position.x = mx * 0.6
    mesh.current.position.y = my * 0.45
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
        size={0.055}
        color="#3B82F6"
        transparent
        opacity={0.65}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/** Secondary particle layer — violet, opposite drift for depth */
function ParticleCloudViolet({ count = 80 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    const mx = smoothed.x
    const my = smoothed.y
    mesh.current.rotation.y =
      -state.clock.elapsedTime * 0.018 + mx * -0.2
    mesh.current.rotation.x =
      state.clock.elapsedTime * 0.01 + my * 0.18
    mesh.current.position.x = mx * -0.4
    mesh.current.position.z = my * 0.35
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
        color="#8B5CF6"
        transparent
        opacity={0.45}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/** Central focal — morphing sphere + rings (trust / innovation metaphor) */
function CentralFocus() {
  const group = useRef<THREE.Group>(null)
  const blob = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!group.current || !blob.current) return
    const mx = smoothed.x
    const my = smoothed.y
    const t = state.clock.elapsedTime
    group.current.rotation.y = t * 0.08 + my * 0.35
    group.current.rotation.x = mx * -0.28 + Math.sin(t * 0.3) * 0.05
    blob.current.rotation.y = t * 0.12 + mx * 0.4
    blob.current.rotation.x = t * 0.06 + my * 0.25
  })

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.6}>
        <Sphere ref={blob} args={[1.35, 96, 96]}>
          <MeshDistortMaterial
            color="#2563eb"
            roughness={0.12}
            metalness={0.92}
            distort={0.42}
            speed={2.8}
            envMapIntensity={1.1}
          />
        </Sphere>
      </Float>
      {/* Orbital rings — react strongly to cursor */}
      <TorusRing radius={2.2} tube={0.015} color="#3B82F6" speed={0.4} axis="y" />
      <TorusRing radius={2.65} tube={0.012} color="#8B5CF6" speed={-0.28} axis="x" />
      <TorusRing radius={3.1} tube={0.01} color="#F59E0B" speed={0.22} axis="z" />
    </group>
  )
}

function TorusRing({
  radius,
  tube,
  color,
  speed,
  axis,
}: {
  radius: number
  tube: number
  color: string
  speed: number
  axis: 'x' | 'y' | 'z'
}) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed
    const mx = smoothed.x
    const my = smoothed.y
    if (axis === 'y') {
      ref.current.rotation.x = Math.PI / 2.4 + mx * 0.4
      ref.current.rotation.z = t + my * 0.5
    } else if (axis === 'x') {
      ref.current.rotation.y = t + my * 0.35
      ref.current.rotation.x = mx * 0.35
    } else {
      ref.current.rotation.x = t + mx * 0.3
      ref.current.rotation.y = my * 0.4
    }
  })

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, tube, 32, 128]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.2}
        toneMapped={false}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}

/** Foreground wireframe shapes — strongest parallax */
function FloatingShapes() {
  const group = useRef<THREE.Group>(null)

  const shapes = useMemo(
    () => [
      { pos: [5.5, 2.2, -3.5] as const, s: 0.22, c: '#3B82F6', speed: 1.2 },
      { pos: [-5.2, -2, -3] as const, s: 0.18, c: '#8B5CF6', speed: 1.5 },
      { pos: [4.5, -3.2, -5.5] as const, s: 0.14, c: '#3B82F6', speed: 1 },
      { pos: [-3.2, 3.2, -6] as const, s: 0.28, c: '#F59E0B', speed: 0.85 },
      { pos: [6.2, 0.8, -7] as const, s: 0.11, c: '#8B5CF6', speed: 1.25 },
      { pos: [-4.8, 1.5, -4.5] as const, s: 0.16, c: '#60A5FA', speed: 1.1 },
    ],
    []
  )

  useFrame((state) => {
    if (!group.current) return
    const mx = smoothed.x
    const my = smoothed.y
    group.current.rotation.y = state.clock.elapsedTime * 0.04 + my * 0.45
    group.current.rotation.x = mx * -0.38
    group.current.position.x = mx * 0.35
    group.current.position.y = my * 0.28
  })

  return (
    <group ref={group}>
      {shapes.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={2.2} floatIntensity={1.4}>
          <mesh position={s.pos as unknown as [number, number, number]} scale={s.s}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={s.c}
              wireframe
              transparent
              opacity={0.28}
              emissive={s.c}
              emissiveIntensity={0.55}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function Lights() {
  const blueRef = useRef<THREE.PointLight>(null)
  const violetRef = useRef<THREE.PointLight>(null)

  useFrame(() => {
    const mx = smoothed.x
    const my = smoothed.y
    if (blueRef.current) {
      blueRef.current.position.x = 3 + mx * 5
      blueRef.current.position.y = 2 + my * 4
      blueRef.current.position.z = 4
    }
    if (violetRef.current) {
      violetRef.current.position.x = -3 + mx * -3
      violetRef.current.position.y = -1 + my * -2
      violetRef.current.position.z = 5
    }
  })

  return (
    <>
      <ambientLight intensity={0.08} />
      <pointLight
        ref={blueRef}
        color="#3B82F6"
        intensity={55}
        distance={22}
      />
      <pointLight
        ref={violetRef}
        color="#8B5CF6"
        intensity={38}
        distance={22}
      />
      <spotLight
        color="#ffffff"
        intensity={28}
        position={[0, 12, 6]}
        angle={0.35}
        penumbra={1}
      />
    </>
  )
}

function HeroContent() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={52} />
      <MouseSmooth />
      <CameraRig />
      <Lights />
      <StarField />
      <group>
        <ParticleCloud />
        <ParticleCloudViolet />
      </group>
      <CentralFocus />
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
