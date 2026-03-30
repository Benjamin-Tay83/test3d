'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useCallback } from 'react'
import { useMousePosition } from './MouseTracker'

/* 3D Technique #6: Canvas 2D Rotating Globe — dots placed on a sphere surface,
   projected with perspective, rotated continuously with mouse influence.
   Works without WebGL on every device. */
function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useMousePosition()
  const mouseRef = useRef(mouse)
  mouseRef.current = mouse

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const w = 500
    const h = 500
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    ctx.scale(dpr, dpr)

    const dots: { lat: number; lon: number }[] = []
    for (let lat = -80; lat <= 80; lat += 9) {
      const latRad = (lat * Math.PI) / 180
      const numDots = Math.round(32 * Math.cos(latRad))
      for (let j = 0; j < numDots; j++) {
        dots.push({ lat: latRad, lon: ((j / numDots) * 360 * Math.PI) / 180 })
      }
    }

    const connections = [
      [0, 40], [40, 80], [80, 120], [120, 20], [20, 60],
      [60, 100], [100, 140], [140, 180], [10, 50], [50, 90],
    ]

    let rotation = 0
    let frame: number

    function render() {
      ctx.clearRect(0, 0, w, h)
      rotation += 0.004 + mouseRef.current.x * 0.003

      const cx = w / 2
      const cy = h / 2
      const r = 180

      const projected: { sx: number; sy: number; z: number }[] = []

      for (const dot of dots) {
        const x = Math.cos(dot.lat) * Math.cos(dot.lon + rotation)
        const y = Math.sin(dot.lat)
        const z = Math.cos(dot.lat) * Math.sin(dot.lon + rotation)

        const sx = cx + x * r
        const sy = cy - y * r
        projected.push({ sx, sy, z })

        if (z < -0.15) continue

        const brightness = (z + 1) / 2
        const size = 1 + brightness * 1.8

        ctx.beginPath()
        ctx.arc(sx, sy, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(59, 130, 246, ${0.1 + brightness * 0.5})`
        ctx.fill()
      }

      ctx.strokeStyle = 'rgba(59, 130, 246, 0.06)'
      ctx.lineWidth = 0.8
      for (const [a, b] of connections) {
        if (a >= projected.length || b >= projected.length) continue
        const da = projected[a]
        const db = projected[b]
        if (da.z < 0 || db.z < 0) continue
        ctx.beginPath()
        ctx.moveTo(da.sx, da.sy)
        ctx.lineTo(db.sx, db.sy)
        ctx.stroke()
      }

      ctx.beginPath()
      ctx.arc(cx, cy, r + 2, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.05)'
      ctx.lineWidth = 1
      ctx.stroke()

      frame = requestAnimationFrame(render)
    }

    frame = requestAnimationFrame(render)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const cleanup = draw()
    return cleanup
  }, [draw])

  return (
    <canvas
      ref={canvasRef}
      className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] mx-auto"
    />
  )
}

export default function Vision() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="vision" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ax-blue/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 mb-5 text-xs font-medium tracking-[0.2em] uppercase rounded-full border border-ax-amber/20 text-ax-amber/80 bg-ax-amber/5">
            Our Vision
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Empowering Businesses{' '}
            <span className="text-gradient">Globally</span>
          </h2>
          <p className="mt-4 text-white/35 max-w-xl mx-auto">
            We dream of a world where software feels less like a machine and
            more like a companion — technology that adapts to you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex justify-center"
        >
          <Globe />

          {/* Orbiting stats around globe */}
          {[
            { label: 'Uptime', value: '99.9%', angle: -30, dist: 260 },
            { label: 'Faster', value: '3x', angle: 90, dist: 240 },
            { label: 'Languages', value: '10+', angle: 210, dist: 250 },
          ].map((stat) => {
            const rad = (stat.angle * Math.PI) / 180
            const x = Math.cos(rad) * stat.dist
            const y = Math.sin(rad) * stat.dist * 0.6
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute left-1/2 top-1/2 glass rounded-xl px-4 py-2.5 text-center hidden md:block"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                <p className="text-lg font-bold text-gradient">{stat.value}</p>
                <p className="text-[10px] text-white/30 uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
