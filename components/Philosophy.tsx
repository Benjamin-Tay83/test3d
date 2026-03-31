'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useCallback, useMemo } from 'react'
import { useMousePosition } from './MouseTracker'

const SPHERE_WORDS = [
  'Simplicity',
  'Trust',
  'Innovation',
  'Human',
  'AI',
  'Design',
  'Code',
  'Companion',
  'Honest',
  'Elegant',
  'Smart',
  'Powerful',
]

/** Fibonacci sphere — even distribution on a unit sphere */
function fibonacciPoint(i: number, n: number) {
  const golden = (1 + Math.sqrt(5)) / 2
  const theta = (2 * Math.PI * i) / golden
  const y = n > 1 ? 1 - (i / (n - 1)) * 2 : 0
  const r = Math.sqrt(Math.max(0, 1 - y * y))
  return {
    x: Math.cos(theta) * r,
    y,
    z: Math.sin(theta) * r,
  }
}

function rotateY(x: number, y: number, z: number, angle: number) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return {
    x: x * c + z * s,
    y,
    z: -x * s + z * c,
  }
}

function rotateX(x: number, y: number, z: number, angle: number) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return {
    x,
    y: y * c - z * s,
    z: y * s + z * c,
  }
}

/**
 * Whole words on a sphere — each span is one word; motion is translation + sphere spin only
 * (no per-letter rotation)
 */
function WordSphere() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouse = useMousePosition()
  const mouseRef = useRef(mouse)
  mouseRef.current = mouse

  const words = useMemo(() => [...SPHERE_WORDS], [])
  const n = words.length

  const animate = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const spans = container.querySelectorAll<HTMLSpanElement>('[data-word]')
    let spinY = 0
    let spinX = 0
    let frame: number

    const radius = 248

    function draw() {
      spinY += 0.0028 + mouseRef.current.x * 0.0035
      spinX += 0.0011 + mouseRef.current.y * 0.0018

      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const tiltY = mx * 0.35
      const tiltX = my * -0.28

      spans.forEach((span, i) => {
        const p = fibonacciPoint(i, n)
        let r = rotateY(p.x, p.y, p.z, spinY)
        r = rotateX(r.x, r.y, r.z, spinX + tiltX * 0.15)
        r = rotateY(r.x, r.y, r.z, tiltY)
        const { x, y, z } = r

        const scale = (z + 1.6) / 2.6
        const opacity = Math.max(0.08, (z + 1.1) / 2.1)
        const fontSize = 11 + scale * 6

        /* Whole word: position only — readable, no letter-level tumbling */
        span.style.transform = `translate(-50%, -50%) translate3d(${x * radius}px, ${y * radius}px, ${z * radius}px)`

        span.style.opacity = `${opacity}`
        span.style.fontSize = `${fontSize}px`
      })

      if (container) {
        container.style.transform = [
          `perspective(900px)`,
          `rotateX(${my * 14}deg)`,
          `rotateY(${mx * 18}deg)`,
        ].join(' ')
      }

      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [n])

  useEffect(() => {
    const cleanup = animate()
    return cleanup
  }, [animate])

  return (
    <div
      ref={containerRef}
      className="relative w-[380px] h-[380px] md:w-[460px] md:h-[460px] mx-auto transition-none"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '900px',
      }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          data-word
          className="absolute left-1/2 top-1/2 whitespace-nowrap font-semibold pointer-events-none text-ax-blue/70 transition-none"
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
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-5 text-xs font-medium tracking-[0.2em] uppercase rounded-full border border-ax-violet/20 text-ax-violet/80 bg-ax-violet/5">
              Who We Are
            </span>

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
              className="mt-6 text-white/50 leading-relaxed max-w-md"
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
              className="mt-4 text-white/50 leading-relaxed max-w-md"
            >
              We believe software should feel less like a machine and more
              like a{' '}
              <span className="text-ax-amber/80 font-medium">companion</span>
              {' '}— adapting to you, not the other way around.
            </motion.p>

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
                  <p className="text-xs text-white/40 uppercase tracking-wider mt-1">
                    {stat.l}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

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
