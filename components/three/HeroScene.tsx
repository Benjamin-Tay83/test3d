'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, Stars, PerspectiveCamera, View } from '@react-three/drei'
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
