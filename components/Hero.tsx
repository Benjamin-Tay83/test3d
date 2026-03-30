'use client'

import { motion } from 'framer-motion'
import { useMousePosition } from './MouseTracker'
import dynamic from 'next/dynamic'

const HeroScene = dynamic(
  () => import('@/components/three/HeroScene'),
  { ssr: false }
)

const heroWords = [
  { text: 'Where', z: 0, color: '#f8fafc' },
  { text: 'Technology', z: 50, color: '#3B82F6' },
  { text: 'Meets', z: 15, color: '#f8fafc' },
  { text: 'Simplicity', z: 65, color: '#8B5CF6' },
  { text: '&', z: 25, color: '#f8fafc80' },
  { text: 'Trust.', z: 55, color: '#F59E0B' },
]

function HeroCSSFallback() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-ax-blue opacity-[0.04] blur-[150px]" />
      <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-ax-violet opacity-[0.04] blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/3 left-1/4 w-56 h-56 rounded-full bg-ax-amber opacity-[0.03] blur-[80px] animate-pulse [animation-delay:1.5s]" />
    </div>
  )
}

export default function Hero() {
  const mouse = useMousePosition()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <HeroCSSFallback />
      <HeroScene />

      {/* 3D Perspective Grid Floor */}
      <div className="grid-3d" />

      {/* 3D Parallax Text */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1.5 mb-8 text-xs font-medium tracking-[0.2em] uppercase rounded-full border border-ax-blue/20 text-ax-blue/80 bg-ax-blue/5">
            Innovating The Digital World
          </span>
        </motion.div>

        {/* 3D Technique #2: Text at different Z-depths with mouse parallax */}
        <div
          className="preserve-3d"
          style={{ perspective: '1200px' }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.1] tracking-tight flex flex-wrap justify-center gap-x-[0.3em] gap-y-1">
            {heroWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60, rotateX: 40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.4 + i * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="inline-block will-change-transform"
                style={{
                  color: word.color,
                  transform: `translateZ(${word.z}px) translateX(${mouse.x * word.z * 0.15}px) translateY(${mouse.y * word.z * 0.1}px)`,
                  transition: 'transform 0.15s ease-out',
                  textShadow:
                    word.z > 30
                      ? `0 0 40px ${word.color}30`
                      : 'none',
                }}
              >
                {word.text}
              </motion.span>
            ))}
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-8 text-base md:text-lg text-white/40 max-w-xl mx-auto leading-relaxed"
          style={{
            transform: `translateX(${mouse.x * 5}px) translateY(${mouse.y * 3}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          Software that feels personal, simple, and built for humans.
          Empowering businesses globally.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#philosophy"
            className="group relative px-8 py-3.5 text-sm font-medium rounded-full bg-gradient-to-r from-ax-blue to-ax-violet text-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
          >
            <span className="relative z-10">Discover Our Story</span>
            <div className="absolute inset-0 bg-gradient-to-r from-ax-violet to-ax-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 text-sm font-medium rounded-full border border-white/10 text-white/70 hover:text-white hover:border-white/25 transition-all duration-300"
          >
            Start a Project
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-white/20">
            <span className="text-[10px] tracking-[0.25em] uppercase">
              Scroll to explore
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
