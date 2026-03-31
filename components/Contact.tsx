'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useMousePosition } from './MouseTracker'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const mouse = useMousePosition()
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  return (
    <section id="contact" className="relative py-32 md:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ax-violet/[0.045] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-5 text-xs font-medium tracking-[0.2em] uppercase rounded-full border border-ax-blue/20 text-ax-blue/80 bg-ax-blue/5">
              Get In Touch
            </span>

            <div style={{ perspective: '1000px' }}>
              <motion.h2
                initial={{ opacity: 0, rotateX: 20, z: -60 }}
                animate={isInView ? { opacity: 1, rotateX: 0, z: 0 } : {}}
                transition={{ duration: 1 }}
                className="text-3xl md:text-5xl font-bold tracking-tight leading-tight"
              >
                Let&apos;s Build Something{' '}
                <span className="text-gradient-warm">That Matters</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 text-white/45 leading-relaxed max-w-md"
            >
              Ready to transform your digital presence? We&apos;d love to hear
              about your vision and explore how we can bring it to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 space-y-5"
            >
              {[
                { label: 'Email', value: 'hello@abhinex.com' },
                { label: 'Approach', value: 'Human-Centered & AI-Powered' },
                { label: 'Availability', value: 'Full-time & Contract' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4"
                  style={{
                    transform: `translateX(${mouse.x * 3}px)`,
                    transition: 'transform 0.2s ease-out',
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-ax-blue/50" />
                  <div>
                    <p className="text-[10px] text-white/35 uppercase tracking-widest">
                      {item.label}
                    </p>
                    <p className="text-white/70 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D Technique #10: 3D-tilted form card with depth */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div
              className="glass rounded-2xl p-8 relative overflow-hidden"
              style={{
                transform: `perspective(1000px) rotateY(${mouse.x * 2}deg) rotateX(${-mouse.y * 2}deg)`,
                transition: 'transform 0.2s ease-out',
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${(mouse.x + 1) * 50}% ${(mouse.y + 1) * 50}%, white 0%, transparent 60%)`,
                }}
              />

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setForm({ name: '', email: '', message: '' })
                }}
                className="relative space-y-5"
                style={{ transform: 'translateZ(15px)' }}
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[10px] text-white/40 uppercase tracking-widest mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className="w-full bg-white/[0.05] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-ax-blue/30 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[10px] text-white/40 uppercase tracking-widest mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full bg-white/[0.05] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-ax-blue/30 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10px] text-white/40 uppercase tracking-widest mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-white/[0.05] border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-ax-blue/30 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-ax-blue to-ax-violet text-sm font-medium hover:shadow-[0_0_30px_rgba(59,130,246,0.25)] transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="relative z-10">Send Message</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-ax-violet to-ax-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
