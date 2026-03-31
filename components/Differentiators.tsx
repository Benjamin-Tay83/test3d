'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useCallback } from 'react'
import { useMousePosition } from './MouseTracker'

const features = [
  {
    title: 'Human-Centered Design',
    description:
      'Every product is designed with real people in mind. Easy to use, beautiful to look at, and powerful inside.',
    color: '#3B82F6',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  },
  {
    title: 'Simplicity in Innovation',
    description:
      'The best software doesn\'t need a manual. It should just work — smoothly and intuitively.',
    color: '#8B5CF6',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
  {
    title: 'AI-Powered Intelligence',
    description:
      'We integrate cutting-edge AI to make our products smarter, faster, and more efficient than the rest.',
    color: '#F59E0B',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Zm.75-12h9v9h-9v-9Z" />
      </svg>
    ),
  },
  {
    title: 'Trust & Transparency',
    description:
      'Our approach is honest and client-first. No hidden complexity, no unnecessary features — only what adds value.',
    color: '#10B981',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
]

/* Hover: slight scale + rotateX (hinge around horizontal axis — top into screen, bottom toward viewer) */
function TiltCard({
  feature,
  index,
}: {
  feature: (typeof features)[0]
  index: number
}) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, margin: '-80px' })
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ lx: 50, ly: 50 })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({ lx: x * 100, ly: y * 100 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHovered(false)
    setTilt({ lx: 50, ly: 50 })
  }, [])

  const scale = hovered ? 1.04 : 1
  /* Negative rotateX: top into screen, bottom toward viewer */
  const rotateX = hovered ? -8 : 0

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="h-full"
    >
      {/* Inner wrapper: Framer’s translateY lives on the outer motion.div; hover 3D
          transform must be here or Framer overwrites style.transform on motion */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full rounded-2xl glass overflow-hidden cursor-default"
        style={{
          transform: `perspective(1100px) scale(${scale}) rotateX(${rotateX}deg)`,
          transition: 'transform 0.32s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          transformStyle: 'preserve-3d',
          transformOrigin: 'center center',
          willChange: 'transform',
        }}
      >
        {/* Dynamic light reflection */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${tilt.lx}% ${tilt.ly}%, rgba(255,255,255,0.12) 0%, transparent 60%)`,
          }}
        />

        <div className="relative p-7 md:p-8" style={{ transform: 'translateZ(12px)' }}>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
            style={{
              background: `${feature.color}15`,
              color: feature.color,
            }}
          >
            {feature.icon}
          </div>
          <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
          <p className="text-white/45 text-sm leading-relaxed">
            {feature.description}
          </p>
        </div>

        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-30"
          style={{
            background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)`,
          }}
        />
      </div>
    </motion.div>
  )
}

export default function Differentiators() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })
  const mouse = useMousePosition()

  const mx = mouse.x
  const my = mouse.y
  /* Subtle gradient field — anchor positions follow cursor (normalized -1…1) */
  const bgGradient = `
    radial-gradient(ellipse 88% 72% at ${50 + mx * 42}% ${50 + my * 34}%,
      rgba(59, 130, 246, 0.13) 0%,
      transparent 58%),
    radial-gradient(ellipse 78% 58% at ${50 - mx * 32}% ${50 - my * 26}%,
      rgba(139, 92, 246, 0.11) 0%,
      transparent 52%),
    radial-gradient(ellipse 55% 48% at ${50 + my * 22}% ${50 - mx * 18}%,
      rgba(16, 185, 129, 0.07) 0%,
      transparent 48%),
    radial-gradient(ellipse 50% 40% at ${50 - my * 20}% ${50 + mx * 24}%,
      rgba(245, 158, 11, 0.05) 0%,
      transparent 45%),
    linear-gradient(180deg,
      rgba(12, 20, 36, 0.38) 0%,
      transparent 42%,
      rgba(12, 20, 36, 0.32) 100%)
  `

  return (
    <section id="differentiators" className="relative py-32 md:py-44 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        style={{ background: bgGradient }}
        aria-hidden
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 mb-5 text-xs font-medium tracking-[0.2em] uppercase rounded-full border border-ax-blue/20 text-ax-blue/80 bg-ax-blue/5">
            Our Approach
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            What Makes Us{' '}
            <span className="text-gradient-warm">Different</span>
          </h2>
          <p className="mt-4 text-white/45 max-w-lg mx-auto">
            Most software companies stop at functionality. We take a different
            path.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          style={{ perspective: '1200px' }}
        >
          {features.map((feature, i) => (
            <TiltCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

