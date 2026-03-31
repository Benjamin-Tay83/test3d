'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useCallback, useState } from 'react'
import { useMousePosition } from './MouseTracker'

/** Earth texture — NASA-style blue marble (Three.js examples CDN, CORS-enabled) */
const EARTH_TEXTURE =
  'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg'

/** Major tech / business hubs (lat°, lon°) — IT space activation points */
const IT_HUBS: {
  name: string
  lat: number
  lon: number
}[] = [
  { name: 'SF', lat: 37.77, lon: -122.42 },
  { name: 'NYC', lat: 40.71, lon: -74.01 },
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'Berlin', lat: 52.52, lon: 13.41 },
  { name: 'Bangalore', lat: 12.97, lon: 77.59 },
  { name: 'Singapore', lat: 1.35, lon: 103.82 },
  { name: 'Tokyo', lat: 35.68, lon: 139.65 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
  { name: 'São Paulo', lat: -23.55, lon: -46.63 },
  { name: 'Dubai', lat: 25.2, lon: 55.27 },
]

function degToRad(d: number) {
  return (d * Math.PI) / 180
}

/** Project lat/lon (degrees) to 3D unit sphere, then rotate around Y, return screen + z */
function projectPoint(
  latDeg: number,
  lonDeg: number,
  rotationY: number,
  cx: number,
  cy: number,
  r: number
) {
  const lat = degToRad(latDeg)
  const lon = degToRad(lonDeg) + rotationY

  const x = Math.cos(lat) * Math.cos(lon)
  const y = Math.sin(lat)
  const z = Math.cos(lat) * Math.sin(lon)

  return {
    sx: cx + x * r,
    sy: cy - y * r,
    z,
    x3: x,
    y3: y,
    z3: z,
  }
}

/**
 * Canvas globe: real-world Earth texture + virtual IT grid + hub nodes + data lines
 */
function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useMousePosition()
  const mouseRef = useRef(mouse)
  mouseRef.current = mouse

  const [texture, setTexture] = useState<HTMLImageElement | null>(null)
  const textureRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      textureRef.current = img
      setTexture(img)
    }
    img.onerror = () => {
      textureRef.current = null
      setTexture(null)
    }
    img.src = EARTH_TEXTURE
  }, [])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const c2d = ctx

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = 520
    const h = 520
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0)

    const cx = w / 2
    const cy = h / 2
    const r = 175

    let rotation = 0
    let t = 0
    let frame: number

    function render() {
      c2d.clearRect(0, 0, w, h)
      t += 0.016
      rotation += 0.0022 + mouseRef.current.x * 0.0025

      const img = textureRef.current

      /* --- Atmosphere glow (real-world rim) --- */
      const glow = c2d.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.35)
      glow.addColorStop(0, 'rgba(59, 130, 246, 0)')
      glow.addColorStop(0.7, 'rgba(59, 130, 246, 0.12)')
      glow.addColorStop(1, 'rgba(8, 47, 73, 0)')
      c2d.fillStyle = glow
      c2d.fillRect(0, 0, w, h)

      /* --- Textured Earth sphere (equirectangular → sphere scanlines) --- */
      c2d.save()
      c2d.beginPath()
      c2d.arc(cx, cy, r, 0, Math.PI * 2)
      c2d.clip()

      if (img && img.complete && img.naturalWidth > 0) {
        const iw = img.naturalWidth
        const ih = img.naturalHeight
        const step = 3

        for (let py = -r; py <= r; py += step) {
          const lat = Math.asin(py / r)
          if (Number.isNaN(lat)) continue
          const cosLat = Math.cos(lat)
          const rowHalf = cosLat * r
          if (rowHalf < 0.5) continue

          const v = ((lat + Math.PI / 2) / Math.PI) * (ih - 1)
          const srcY = Math.max(0, Math.min(ih - 2, Math.floor(v)))

          for (let px = -rowHalf; px <= rowHalf; px += step) {
            const depth = Math.sqrt(r * r - py * py)
            const lon = Math.atan2(px, depth) + rotation
            let u = (lon + Math.PI) / (2 * Math.PI)
            u = ((u % 1) + 1) % 1
            const srcX = Math.floor(u * (iw - 1))

            c2d.drawImage(
              img,
              srcX,
              srcY,
              Math.max(1, step),
              1,
              cx + px - step / 2,
              cy + py - step / 2,
              step + 1,
              step + 1
            )
          }
        }

        /* Night-side darkening + blue IT tint on lit hemisphere */
        const nightGrad = c2d.createRadialGradient(
          cx - r * 0.3,
          cy - r * 0.2,
          0,
          cx,
          cy,
          r * 1.1
        )
        nightGrad.addColorStop(0, 'rgba(15, 23, 42, 0.15)')
        nightGrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.35)')
        nightGrad.addColorStop(1, 'rgba(15, 23, 42, 0.55)')
        c2d.fillStyle = nightGrad
        c2d.fillRect(cx - r, cy - r, r * 2, r * 2)

        const itTint = c2d.createRadialGradient(cx, cy, r * 0.2, cx, cy, r)
        itTint.addColorStop(0, 'rgba(59, 130, 246, 0.08)')
        itTint.addColorStop(1, 'rgba(139, 92, 246, 0.04)')
        c2d.fillStyle = itTint
        c2d.fillRect(cx - r, cy - r, r * 2, r * 2)
      } else {
        /* Fallback: ocean gradient until texture loads */
        const fb = c2d.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r)
        fb.addColorStop(0, '#1e4976')
        fb.addColorStop(0.5, '#0c1929')
        fb.addColorStop(1, '#050a12')
        c2d.fillStyle = fb
        c2d.fillRect(cx - r, cy - r, r * 2, r * 2)
      }

      /* --- Virtual latitude / longitude grid (IT space lines) --- */
      c2d.globalCompositeOperation = 'screen'
      c2d.strokeStyle = 'rgba(59, 130, 246, 0.18)'
      c2d.lineWidth = 0.6

      const latStep = 15
      for (let la = -75; la <= 75; la += latStep) {
        c2d.beginPath()
        let started = false
        for (let lon = -180; lon <= 180; lon += 4) {
          const p = projectPoint(la, lon, rotation, cx, cy, r)
          if (p.z > -0.05) {
            if (!started) {
              c2d.moveTo(p.sx, p.sy)
              started = true
            } else {
              c2d.lineTo(p.sx, p.sy)
            }
          } else {
            started = false
          }
        }
        c2d.stroke()
      }

      const lonStep = 15
      for (let lo = -180; lo < 180; lo += lonStep) {
        c2d.beginPath()
        let started = false
        for (let la = -89; la <= 89; la += 3) {
          const p = projectPoint(la, lo, rotation, cx, cy, r)
          if (p.z > -0.05) {
            if (!started) {
              c2d.moveTo(p.sx, p.sy)
              started = true
            } else {
              c2d.lineTo(p.sx, p.sy)
            }
          } else {
            started = false
          }
        }
        c2d.stroke()
      }

      /* Equator highlight */
      c2d.strokeStyle = 'rgba(139, 92, 246, 0.35)'
      c2d.lineWidth = 1
      c2d.beginPath()
      let eqStarted = false
      for (let lo = -180; lo <= 180; lo += 2) {
        const p = projectPoint(0, lo, rotation, cx, cy, r)
        if (p.z > -0.02) {
          if (!eqStarted) {
            c2d.moveTo(p.sx, p.sy)
            eqStarted = true
          } else {
            c2d.lineTo(p.sx, p.sy)
          }
        } else {
          eqStarted = false
        }
      }
      c2d.stroke()

      c2d.globalCompositeOperation = 'source-over'
      c2d.restore()

      /* --- Outer ring --- */
      c2d.beginPath()
      c2d.arc(cx, cy, r + 1.5, 0, Math.PI * 2)
      c2d.strokeStyle = 'rgba(59, 130, 246, 0.25)'
      c2d.lineWidth = 1.5
      c2d.stroke()

      /* --- IT hubs + virtual data lines --- */
      const hubScreen = IT_HUBS.map((hub) => ({
        ...hub,
        ...projectPoint(hub.lat, hub.lon, rotation, cx, cy, r),
      }))

      /* Connection graph: hub-to-hub (visible side only) */
      const links: [number, number][] = [
        [0, 1],
        [1, 2],
        [2, 3],
        [2, 4],
        [4, 5],
        [5, 6],
        [6, 0],
        [3, 7],
        [7, 8],
        [8, 9],
        [9, 2],
        [5, 9],
      ]

      c2d.lineWidth = 1.2
      for (const [ia, ib] of links) {
        const a = hubScreen[ia]
        const b = hubScreen[ib]
        if (!a || !b) continue
        if (a.z < 0.08 && b.z < 0.08) continue
        if (a.z < -0.1 || b.z < -0.1) continue

        const pulse = 0.35 + Math.sin(t * 3 + ia + ib) * 0.25
        c2d.strokeStyle = `rgba(59, 130, 246, ${pulse * 0.45})`
        c2d.shadowColor = 'rgba(59, 130, 246, 0.6)'
        c2d.shadowBlur = 6

        c2d.beginPath()
        c2d.moveTo(a.sx, a.sy)
        const mx = (a.sx + b.sx) / 2
        const my = (a.sy + b.sy) / 2 - 18 - Math.sin(t * 2 + ia) * 6
        c2d.quadraticCurveTo(mx, my, b.sx, b.sy)
        c2d.stroke()
        c2d.shadowBlur = 0
      }

      /* Hub nodes */
      for (const hub of hubScreen) {
        if (hub.z < -0.12) continue

        const pulse = 0.6 + Math.sin(t * 4 + hub.lon) * 0.35
        const br = hub.z > 0.15 ? 1.1 : 0.75

        c2d.beginPath()
        c2d.arc(hub.sx, hub.sy, 5 * br, 0, Math.PI * 2)
        c2d.fillStyle = `rgba(251, 191, 36, ${0.5 + pulse * 0.35})`
        c2d.shadowColor = 'rgba(251, 191, 36, 0.9)'
        c2d.shadowBlur = 12
        c2d.fill()
        c2d.shadowBlur = 0

        c2d.beginPath()
        c2d.arc(hub.sx, hub.sy, 2.2, 0, Math.PI * 2)
        c2d.fillStyle = 'rgba(255, 255, 255, 0.95)'
        c2d.fill()

        if (hub.z > 0.05) {
          c2d.font = '600 9px system-ui, sans-serif'
          c2d.fillStyle = 'rgba(248, 250, 252, 0.85)'
          c2d.textAlign = 'center'
          c2d.fillText(hub.name, hub.sx, hub.sy - 12)
        }
      }

      frame = requestAnimationFrame(render)
    }

    frame = requestAnimationFrame(render)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const cleanup = draw()
    return cleanup
  }, [draw, texture])

  return (
    <canvas
      ref={canvasRef}
      className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[520px] lg:h-[520px] mx-auto"
      aria-label="Rotating Earth with global IT network"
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
            A connected world — real geography, virtual infrastructure, and IT
            hubs linked across continents.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex justify-center items-center min-h-[320px] md:min-h-[420px]"
        >
          <Globe />

          {[
            { label: 'Uptime', value: '99.9%', angle: -32, dist: 268 },
            { label: 'Faster', value: '3x', angle: 92, dist: 252 },
            { label: 'Regions', value: '10+', angle: 208, dist: 260 },
          ].map((stat) => {
            const rad = (stat.angle * Math.PI) / 180
            const x = Math.cos(rad) * stat.dist
            const y = Math.sin(rad) * stat.dist * 0.58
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

        <p className="text-center text-xs text-white/25 mt-6 max-w-md mx-auto">
          Earth imagery maps to the globe; amber nodes mark IT hubs. Curved
          lines show virtual data paths between regions.
        </p>
      </div>
    </section>
  )
}
