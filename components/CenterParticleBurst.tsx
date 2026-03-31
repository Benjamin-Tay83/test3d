'use client'

import { useEffect, useRef } from 'react'

/**
 * Pseudo-3D depth field + screen-space ricochet when the cursor moves near a dot.
 */
type Particle = {
  wx: number
  wy: number
  z: number
  vz: number
  bx: number
  by: number
  bvx: number
  bvy: number
}

const MAX_PARTICLES = 900

const Z_NEAR = 0.14
const Z_FAR = 10.5

/** Cursor influence radius (CSS px) */
const HIT_RADIUS = 68

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n))
}

function zeroBounce(p: Particle) {
  p.bx = 0
  p.by = 0
  p.bvx = 0
  p.bvy = 0
}

export default function CenterParticleBurst() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ cx: 0, cy: 0 })
  const prevMouseRef = useRef({ cx: 0, cy: 0 })
  const mouseInitRef = useRef(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.cx = e.clientX
      mouseRef.current.cy = e.clientY
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let w = 0
    let h = 0
    let dpr = 1
    let focal = 400

    const cx = () => w / 2
    const cy = () => h / 2

    const respawnFar = (p: Particle) => {
      const span = 4.8
      p.wx = (Math.random() - 0.5) * span
      p.wy = (Math.random() - 0.5) * span
      p.z = Z_FAR * (0.55 + Math.random() * 0.45)
      p.vz = 0.0055 + Math.random() * 0.012
      zeroBounce(p)
    }

    const seedField = () => {
      const list: Particle[] = []
      for (let i = 0; i < MAX_PARTICLES; i++) {
        const span = 4.8
        list.push({
          wx: (Math.random() - 0.5) * span,
          wy: (Math.random() - 0.5) * span,
          z: Z_NEAR + Math.random() * (Z_FAR - Z_NEAR),
          vz: 0.0055 + Math.random() * 0.012,
          bx: 0,
          by: 0,
          bvx: 0,
          bvy: 0,
        })
      }
      particlesRef.current = list
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      focal = Math.min(w, h) * 0.42
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seedField()
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const tick = () => {
      const list = particlesRef.current
      const cxi = cx()
      const cyi = cy()

      const mx = mouseRef.current.cx
      const my = mouseRef.current.cy
      const pm = prevMouseRef.current
      if (!mouseInitRef.current) {
        pm.cx = mx
        pm.cy = my
        mouseInitRef.current = true
      }
      const mdx = mx - pm.cx
      const mdy = my - pm.cy
      pm.cx = mx
      pm.cy = my
      const mouseSpeed = Math.hypot(mdx, mdy)

      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < list.length; i++) {
        const p = list[i]!
        p.z -= p.vz

        if (p.z < Z_NEAR) {
          respawnFar(p)
        }

        const sx = cxi + (p.wx / p.z) * focal
        const sy = cyi + (p.wy / p.z) * focal

        /* Integrate ricochet from last frame */
        p.bx += p.bvx
        p.by += p.bvy
        p.bvx *= 0.9
        p.bvy *= 0.9
        p.bx *= 0.986
        p.by *= 0.986

        let sxDraw = sx + p.bx
        let syDraw = sy + p.by

        /* Strike + ricochet while the cursor is moving */
        if (mouseSpeed > 0.035) {
          const dx = sxDraw - mx
          const dy = syDraw - my
          const dist = Math.hypot(dx, dy)
          if (dist < HIT_RADIUS && dist > 0.5) {
            const nx = dx / dist
            const ny = dy / dist
            const pen = 1 - dist / HIT_RADIUS
            const boost = pen * (0.45 + Math.min(mouseSpeed * 0.24, 2.6))
            p.bvx += nx * boost
            p.bvy += ny * boost
            /* Tangential “rake” from cursor motion */
            const tx = -ny
            const ty = nx
            const rake = (mdx * tx + mdy * ty) * pen * 0.09
            p.bvx += tx * rake
            p.bvy += ty * rake
            p.bvx = clamp(p.bvx, -14, 14)
            p.bvy = clamp(p.bvy, -14, 14)
          }
        }

        const radius = clamp(2.6 / p.z, 0.3, 3.2)

        const depthT = clamp((p.z - Z_NEAR) / (Z_FAR - Z_NEAR), 0, 1)
        const alpha = clamp(0.035 + 0.2 * (1 - depthT) + 0.04 / p.z, 0.025, 0.34)
        const lift = (1 - depthT) * 22
        const r = Math.round(118 + lift)
        const g = Math.round(126 + lift * 0.85)
        const b = Math.round(142 + lift * 0.95)

        if (sxDraw < -120 || sxDraw > w + 120 || syDraw < -120 || syDraw > h + 120) {
          continue
        }

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`
        ctx.beginPath()
        ctx.arc(sxDraw, syDraw, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafRef.current)
      particlesRef.current = []
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[38] pointer-events-none"
      aria-hidden
    />
  )
}
