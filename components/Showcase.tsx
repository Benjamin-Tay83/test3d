'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import dynamic from 'next/dynamic'

const ShowcaseScene = dynamic(
  () => import('@/components/three/ShowcaseScene'),
  { ssr: false }
)

const techStack = [
  { name: 'Three.js', category: 'WebGL' },
  { name: 'React Three Fiber', category: 'Framework' },
  { name: 'Next.js', category: 'Framework' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'GLSL Shaders', category: 'Graphics' },
  { name: 'Framer Motion', category: 'Animation' },
]

export default function Showcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="showcase" className="relative py-32 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium tracking-widest uppercase rounded-full border border-nexus-cyan/30 text-nexus-cyan bg-nexus-cyan/5">
            Interactive Demo
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Experience{' '}
            <span className="text-gradient">Interactive 3D</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">
            Drag to explore. This is just a glimpse of what&apos;s possible
            with modern 3D web technology.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden border border-white/5"
        >
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs text-white/30 font-mono">
              showcase.scene
            </span>
          </div>

          <ShowcaseScene />

          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
            <span className="text-xs text-white/30">
              Click &amp; drag to rotate
            </span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-nexus-cyan animate-pulse" />
              <span className="text-xs text-white/40">Live</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="glass rounded-xl p-4 text-center hover:border-white/10 transition-all duration-300 group"
            >
              <p className="text-xs text-nexus-cyan/60 uppercase tracking-wider mb-1">
                {tech.category}
              </p>
              <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                {tech.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
