'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useCallback } from 'react'
import { useMousePosition } from './MouseTracker'

const sphereWords = [
  'Simplicity',
  'Trust',
  'Innovation',
  'AI',
  'Human',
  'Design',
  'Elegant',
  'Smart',
  'Powerful',
  'Companion',
  'Honest',
  'Code',
]

/* 3D Technique #5: Floating Word Sphere — words arranged on a sphere surface,
   rotated via direct DOM manipulation for 60fps performance */
function WordSphere() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouse = useMousePosition()
  const mouseRef = useRef(mouse)
  mouseRef.current = mouse

  const animate = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const spans = container.querySelectorAll<HTMLSpanElement>('[data-word]')
    let rotation = 0
    let frame: number

    function draw() {
      rotation += 0.002 + mouseRef.current.x * 0.002
      spans.forEach((span, i) => {
        const phi = Math.acos(-1 + (2 * i + 1) / sphereWords.length)
        const theta = Math.sqrt(sphereWords.length * Math.PI) * phi + rotation

        const x = Math.cos(theta) * Math.sin(phi)
        const y = Math.cos(phi)
        const z = Math.sin(theta) * Math.sin(phi)
        const scale = (z + 1.5) / 2.5

        span.style.transform = `translate(-50%, -50%) translate3d(${x * 160}px, ${y * 160}px, ${z * 160}px)`
        span.style.opacity = `${Math.max(0.08, (z + 1) / 2)}`
        span.style.fontSize = `${11 + scale * 5}px`
      })
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const cleanup = animate()
    return cleanup
  }, [animate])

  return (
    <div
      ref={containerRef}
      className="relative w-[340px] h-[340px] md:w-[400px] md:h-[400px] mx-auto"
      style={{ perspective: '800px' }}
    >
      {sphereWords.map((word) => (
        <span
          key={word}
          data-word
          className="absolute left-1/2 top-1/2 whitespace-nowrap font-medium pointer-events-none text-ax-blue/60 transition-none"
        >
          {word}
        </span>
      ))}
    </div>
  )
}

export default function Philosophy() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const mouse = useMousePosition()

  return (
    <section id="philosophy" className="relative py-32 md:py-44 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-5 text-xs font-medium tracking-[0.2em] uppercase rounded-full border border-ax-violet/20 text-ax-violet/80 bg-ax-violet/5">
              Who We Are
            </span>

            {/* 3D Technique #3: 3D Scroll Z-Reveal — text emerges from depth */}
            <div style={{ perspective: '1000px' }}>
              <motion.h2
                initial={{ opacity: 0, rotateX: 25, z: -80 }}
                animate={isInView ? { opacity: 1, rotateX: 0, z: 0 } : {}}
                transition={{ duration: 1, delay: 0.1 }}
                className="text-3xl md:text-5xl font-bold tracking-tight leading-tight"
              >
                More Than{' '}
                <span className="text-gradient">Just Code</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 text-white/40 leading-relaxed max-w-md"
            >
              Abhinex is a team of creators, problem-solvers, and innovators
              who focus on building solutions that truly matter. For us,
              technology is not about complexity — it&apos;s about making life
              easier, smarter, and better.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-4 text-white/40 leading-relaxed max-w-md"
            >
              We believe software should feel less like a machine and more
              like a{' '}
              <span className="text-ax-amber/80 font-medium">companion</span>
              {' '}— adapting to you, not the other way around.
            </motion.p>

            {/* 3D Technique #1 continued: mouse parallax on a decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-8 flex gap-8"
            >
              {[
                { n: '50+', l: 'Projects' },
                { n: '30+', l: 'Clients' },
                { n: '12+', l: 'Countries' },
              ].map((stat) => (
                <div
                  key={stat.l}
                  className="text-center"
                  style={{
                    transform: `translateX(${mouse.x * 3}px) translateY(${mouse.y * 2}px)`,
                    transition: 'transform 0.2s ease-out',
                  }}
                >
                  <p className="text-2xl font-bold text-gradient">{stat.n}</p>
                  <p className="text-xs text-white/30 uppercase tracking-wider mt-1">
                    {stat.l}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D Word Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center"
          >
            <WordSphere />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
