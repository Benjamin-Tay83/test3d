'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <footer className="relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ax-blue to-ax-violet flex items-center justify-center font-bold text-sm">
                Ax
              </div>
              <span className="text-xl font-bold tracking-tight">
                Abhi<span className="text-gradient">nex</span>
              </span>
            </div>
            <p className="text-sm text-white/35 leading-relaxed">
              Where Technology Meets Simplicity &amp; Trust. Building software
              that adapts to you.
            </p>
          </div>

          {[
            {
              title: 'Navigate',
              links: [
                { label: 'Home', href: '#hero' },
                { label: 'Philosophy', href: '#philosophy' },
                { label: 'Services', href: '#differentiators' },
                { label: 'Vision', href: '#vision' },
              ],
            },
            {
              title: 'Values',
              links: [
                { label: 'Human-Centered', href: '#differentiators' },
                { label: 'Simplicity', href: '#differentiators' },
                { label: 'AI-Powered', href: '#differentiators' },
                { label: 'Trust', href: '#differentiators' },
              ],
            },
            {
              title: 'Connect',
              links: [
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhinav-rathore00' },
                { label: 'GitHub', href: '#' },
                { label: 'Twitter', href: '#' },
                { label: 'Email', href: 'mailto:hello@abhinex.com' },
              ],
            },
          ].map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/35 hover:text-ax-blue transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} Abhinex. All rights reserved.
          </p>
          <p className="text-xs text-white/25">
            Where Technology Meets Simplicity &amp; Trust
          </p>
        </div>
      </div>
    </footer>
  )
}
