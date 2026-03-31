'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useCallback } from 'react'
import { useMousePosition } from './MouseTracker'

const IT_HUBS: { name: string; lat: number; lon: number }[] = [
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
  }
}

/** Dense sphere point field — reads as a continuous “infinite” dot surface */
function buildSphereDots(): { lat: number; lon: number }[] {
  const dots: { lat: number; lon: number }[] = []
  for (let lat = -88; lat <= 88; lat += 4) {
    const latRad = (lat * Math.PI) / 180
    const numDots = Math.max(12, Math.round(52 * Math.cos(latRad)))
    for (let j = 0; j < numDots; j++) {
      dots.push({
        lat: latRad,
        lon: ((j / numDots) * 360 * Math.PI) / 180,
      })
    }
  }
  return dots
}

function strokeDashedPath(
  c2d: CanvasRenderingContext2D,
  points: { sx: number; sy: number }[],
  dashOffset: number,
  color: string,
  width: number
) {
  if (points.length < 2) return
  c2d.save()
  c2d.strokeStyle = color
  c2d.lineWidth = width
  c2d.setLineDash([10, 6])
  c2d.lineDashOffset = dashOffset
  c2d.lineCap = 'round'
  c2d.beginPath()
  c2d.moveTo(points[0].sx, points[0].sy)
  for (let i = 1; i < points.length; i++) {
    c2d.lineTo(points[i].sx, points[i].sy)
  }
  c2d.stroke()
  c2d.restore()
}

function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useMousePosition()
  const mouseRef = useRef(mouse)
  mouseRef.current = mouse

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const c2d = ctx

    const dots = buildSphereDots()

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
    const dashPhase = { v: 0 }

    function render() {
      c2d.clearRect(0, 0, w, h)
      t += 0.016
      dashPhase.v -= 0.45
      /* Faster spin (~2.5× previous base) + mouse */
      rotation += 0.0058 + mouseRef.current.x * 0.0045

      /* Outer atmosphere */
      const glow = c2d.createRadialGradient(cx, cy, r * 0.88, cx, cy, r * 1.38)
      glow.addColorStop(0, 'rgba(59, 130, 246, 0)')
      glow.addColorStop(0.65, 'rgba(59, 130, 246, 0.12)')
      glow.addColorStop(1, 'rgba(8, 47, 73, 0)')
      c2d.fillStyle = glow
      c2d.fillRect(0, 0, w, h)

      c2d.save()
      c2d.beginPath()
      c2d.arc(cx, cy, r, 0, Math.PI * 2)
      c2d.clip()

      /* Dark sphere interior (no photo texture) */
      const base = c2d.createRadialGradient(
        cx - r * 0.28,
        cy - r * 0.22,
        0,
        cx,
        cy,
        r
      )
      base.addColorStop(0, '#0f172a')
      base.addColorStop(0.55, '#0c1424')
      base.addColorStop(1, '#0a111f')
      c2d.fillStyle = base
      c2d.fillRect(cx - r, cy - r, r * 2, r * 2)

      /* Point cloud surface — original “infinite dots” look */
      for (const dot of dots) {
        const x = Math.cos(dot.lat) * Math.cos(dot.lon + rotation)
        const y = Math.sin(dot.lat)
        const z = Math.cos(dot.lat) * Math.sin(dot.lon + rotation)
        const sx = cx + x * r
        const sy = cy - y * r
        if (z < -0.14) continue

        const depth = (z + 1) / 2
        const size = 0.65 + depth * 2.1
        c2d.beginPath()
        c2d.arc(sx, sy, size, 0, Math.PI * 2)
        c2d.fillStyle = `rgba(59, 130, 246, ${0.1 + depth * 0.48})`
        c2d.fill()
      }

      /* Virtual lat/lon grid (unchanged behavior) */
      c2d.globalCompositeOperation = 'screen'

      const gridStep = 12
      c2d.lineWidth = 1.05
      c2d.setLineDash([8, 5])
      c2d.lineDashOffset = dashPhase.v

      for (let la = -78; la <= 78; la += gridStep) {
        c2d.strokeStyle = 'rgba(56, 189, 248, 0.36)'
        c2d.beginPath()
        let started = false
        for (let lo = -180; lo <= 180; lo += 3) {
          const p = projectPoint(la, lo, rotation, cx, cy, r)
          if (p.z > -0.02) {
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

      for (let lo = -180; lo < 180; lo += gridStep) {
        c2d.strokeStyle = 'rgba(167, 139, 250, 0.32)'
        c2d.beginPath()
        let started = false
        for (let la = -89; la <= 89; la += 3) {
          const p = projectPoint(la, lo, rotation, cx, cy, r)
          if (p.z > -0.02) {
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

      c2d.setLineDash([])
      c2d.lineDashOffset = 0
      c2d.strokeStyle = 'rgba(34, 211, 238, 0.45)'
      c2d.lineWidth = 1.2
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

      /* Rim */
      c2d.beginPath()
      c2d.arc(cx, cy, r + 1.5, 0, Math.PI * 2)
      c2d.strokeStyle = 'rgba(56, 189, 248, 0.32)'
      c2d.lineWidth = 1.5
      c2d.stroke()

      const hubScreen = IT_HUBS.map((hub) => ({
        ...hub,
        ...projectPoint(hub.lat, hub.lon, rotation, cx, cy, r),
      }))

      /* Hub glow rings */
      for (const hub of hubScreen) {
        if (hub.z < -0.08) continue
        const pulse = 0.65 + Math.sin(t * 3 + hub.lon * 0.02) * 0.22
        const rad = 12 + pulse * 5
        const g = c2d.createRadialGradient(hub.sx, hub.sy, 0, hub.sx, hub.sy, rad)
        g.addColorStop(0, `rgba(34, 211, 238, ${0.28 * pulse})`)
        g.addColorStop(0.5, `rgba(59, 130, 246, ${0.1 * pulse})`)
        g.addColorStop(1, 'rgba(59, 130, 246, 0)')
        c2d.fillStyle = g
        c2d.beginPath()
        c2d.arc(hub.sx, hub.sy, rad, 0, Math.PI * 2)
        c2d.fill()
        c2d.strokeStyle = `rgba(34, 211, 238, ${0.42 + hub.z * 0.25})`
        c2d.lineWidth = 1.1
        c2d.setLineDash([4, 3])
        c2d.lineDashOffset = -t * 25
        c2d.beginPath()
        c2d.arc(hub.sx, hub.sy, 7 + pulse * 2, 0, Math.PI * 2)
        c2d.stroke()
        c2d.setLineDash([])
      }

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

      for (const [ia, ib] of links) {
        const a = hubScreen[ia]
        const b = hubScreen[ib]
        if (!a || !b) continue
        if (a.z < 0.05 && b.z < 0.05) continue
        if (a.z < -0.12 || b.z < -0.12) continue

        const steps = 28
        const pts: { sx: number; sy: number }[] = []
        const mcx = (a.sx + b.sx) / 2
        const mcy = (a.sy + b.sy) / 2 - 26
        for (let s = 0; s <= steps; s++) {
          const u = s / steps
          const sx =
            (1 - u) * (1 - u) * a.sx + 2 * (1 - u) * u * mcx + u * u * b.sx
          const sy =
            (1 - u) * (1 - u) * a.sy + 2 * (1 - u) * u * mcy + u * u * b.sy
          pts.push({ sx, sy })
        }
        if (pts.length < 2) continue
        const pulse = 0.45 + Math.sin(t * 2.5 + ia) * 0.22
        c2d.shadowColor = 'rgba(56, 189, 248, 0.4)'
        c2d.shadowBlur = 6
        strokeDashedPath(
          c2d,
          pts,
          dashPhase.v * 1.5 + ia * 4,
          `rgba(56, 189, 248, ${0.58 * pulse})`,
          1.75
        )
        c2d.shadowBlur = 0
      }

      for (const hub of hubScreen) {
        if (hub.z < -0.12) continue
        const pulse = 0.5 + Math.sin(t * 4 + hub.lon) * 0.32
        const br = hub.z > 0.12 ? 1.12 : 0.78
        c2d.beginPath()
        c2d.arc(hub.sx, hub.sy, 5.2 * br, 0, Math.PI * 2)
        c2d.fillStyle = `rgba(251, 191, 36, ${0.62 + pulse * 0.28})`
        c2d.shadowColor = 'rgba(34, 211, 238, 0.75)'
        c2d.shadowBlur = 12
        c2d.fill()
        c2d.shadowBlur = 0
        c2d.beginPath()
        c2d.arc(hub.sx, hub.sy, 2.1, 0, Math.PI * 2)
        c2d.fillStyle = '#fff'
        c2d.fill()
        if (hub.z > 0.04) {
          c2d.font = '600 9px system-ui, sans-serif'
          c2d.fillStyle = 'rgba(226, 232, 240, 0.95)'
          c2d.textAlign = 'center'
          c2d.fillText(hub.name, hub.sx, hub.sy - 13)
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
  }, [draw])

  return (
    <canvas
      ref={canvasRef}
      className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[520px] lg:h-[520px] mx-auto"
      aria-label="Point-cloud globe with IT hub network"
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
          <p className="mt-4 text-white/45 max-w-xl mx-auto">
            A dense field of points forms the globe; hubs stay linked by virtual
            data paths as it spins.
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
                <p className="text-[10px] text-white/40 uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        <p className="text-center text-xs text-white/35 mt-6 max-w-lg mx-auto tracking-wide">
          Point-cloud surface · virtual grid · hub-to-hub connections preserved
        </p>
      </div>
    </section>
  )
}
