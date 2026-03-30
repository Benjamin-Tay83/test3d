'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import dynamic from 'next/dynamic'

const FeatureShape = dynamic(
  () => import('@/components/three/FeatureShape'),
  { ssr: false }
)

const features = [
  {
    title: 'Immersive 3D Experiences',
    description:
      'Building cutting-edge three-dimensional web experiences that captivate and engage users from the very first interaction.',
    shape: 'sphere' as const,
    color: '#00D4FF',
    stat: '60fps',
    statLabel: 'Smooth Animations',
  },
  {
    title: 'Performance Obsessed',
    description:
      'Every millisecond matters. We optimize for blazing-fast load times and butter-smooth animations across all devices.',
    shape: 'torus' as const,
    color: '#7B2FBE',
    stat: '<2s',
    statLabel: 'Load Time',
  },
  {
    title: 'Creative Engineering',
    description:
      'Where artistry meets technology. We combine creative design with robust engineering to deliver exceptional digital products.',
    shape: 'octahedron' as const,
    color: '#9B4DFF',
    stat: '100%',
    statLabel: 'Responsive',
  },
]

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group relative rounded-2xl glass shimmer overflow-hidden hover:border-white/10 transition-all duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-nexus-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-6 md:p-8">
        <FeatureShape type={feature.shape} color={feature.color} />

        <div className="mt-4">
          <div className="flex items-baseline gap-3 mb-3">
            <span
              className="text-3xl font-bold"
              style={{ color: feature.color }}
            >
              {feature.stat}
            </span>
            <span className="text-xs text-white/40 uppercase tracking-wider">
              {feature.statLabel}
            </span>
          </div>

          <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
          <p className="text-white/40 text-sm leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Features() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative py-32 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium tracking-widest uppercase rounded-full border border-nexus-purple/30 text-nexus-purple bg-nexus-purple/5">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            What Sets Us{' '}
            <span className="text-gradient">Apart</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">
            We don&apos;t just build websites. We craft digital experiences
            that leave lasting impressions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
