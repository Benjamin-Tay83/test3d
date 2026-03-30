'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'Services', href: '#features' },
      { label: 'Showcase', href: '#showcase' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Technology',
    links: [
      { label: 'Three.js', href: 'https://threejs.org' },
      { label: 'React Three Fiber', href: 'https://r3f.docs.pmnd.rs' },
      { label: 'Next.js', href: 'https://nextjs.org' },
      { label: 'Framer Motion', href: 'https://www.framer.com/motion' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'GitHub', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Twitter', href: '#' },
      { label: 'Email', href: 'mailto:hello@nexus.studio' },
    ],
  },
]

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-nexus-cyan to-nexus-purple flex items-center justify-center font-bold text-sm">
                N
              </div>
              <span className="text-xl font-bold tracking-tight">
                NEX<span className="text-gradient">US</span>
              </span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed">
              Crafting immersive 3D digital experiences that push the boundaries
              of web technology.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/30 hover:text-nexus-cyan transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} NEXUS Studio. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Built with Next.js, Three.js &amp; React Three Fiber
          </p>
        </div>
      </div>
    </footer>
  )
}
