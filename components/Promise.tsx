'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useMousePosition } from './MouseTracker'

/* 3D Technique #9: Character-level 3D Wave — each character undulates
   along the Z-axis with a staggered delay, creating a wave effect */
function WaveText({
  text,
  delay = 0,
  className = '',
}: {
  text: string
  delay?: number
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, rotateX: 60 }}
          animate={
            isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}
          }
          transition={{
            duration: 0.6,
            delay: delay + i * 0.025,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="inline-block"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

const promiseLines = [
  { text: "We don't just write code.", delay: 0 },
  { text: "We don't just launch products.", delay: 0.6 },
  {
    text: 'We craft experiences that solve real problems',
    delay: 1.2,
  },
  { text: 'and build real connections.', delay: 1.8 },
]

export default function Promise() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const mouse = useMousePosition()

  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1.5 mb-8 text-xs font-medium tracking-[0.2em] uppercase rounded-full border border-ax-violet/20 text-ax-violet/80 bg-ax-violet/5">
            Our Promise
          </span>
        </motion.div>

        {/* 3D Technique #7: 3D Scroll Z-Reveal — each line emerges from a
            different Z-depth with perspective, creating a dramatic assembly */}
        <div
          className="space-y-4 md:space-y-6 text-center"
          style={{ perspective: '1200px' }}
        >
          {promiseLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                z: -120 - i * 40,
                rotateX: 15,
                y: 30,
              }}
              animate={
                isInView
                  ? { opacity: 1, z: 0, rotateX: 0, y: 0 }
                  : {}
              }
              transition={{
                duration: 1,
                delay: i * 0.25,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="preserve-3d"
              style={{
                transform: isInView
                  ? `translateX(${mouse.x * (3 + i * 2)}px) translateY(${mouse.y * (2 + i)}px)`
                  : undefined,
                transition: 'transform 0.2s ease-out',
              }}
            >
              <WaveText
                text={line.text}
                delay={line.delay}
                className={`text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight ${
                  i === promiseLines.length - 1
                    ? 'text-gradient-warm'
                    : i === promiseLines.length - 2
                      ? 'text-white/90'
                      : 'text-white/50'
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
