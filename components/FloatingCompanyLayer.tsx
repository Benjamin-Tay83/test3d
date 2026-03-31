'use client'

import { useMemo } from 'react'

/**
 * Decorative foreground: abstract org silhouettes drift across the viewport.
 * pointer-events-none — does not block UI.
 */

const stroke = 'stroke-[rgba(30,41,59,0.92)]' /* slate-800 — reads on bright bg */
const strokeMid = 'stroke-[rgba(51,65,85,0.88)]'
const fillSoft = 'fill-[rgba(37,99,235,0.32)]'
const fillViolet = 'fill-[rgba(109,40,217,0.28)]'
const fillAmber = 'fill-[rgba(217,119,6,0.26)]'

function IconBuilding({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <rect x="8" y="18" width="14" height="38" rx="2" className={fillSoft} />
      <rect x="25" y="10" width="14" height="46" rx="2" className={fillViolet} />
      <rect x="42" y="22" width="14" height="34" rx="2" className={fillSoft} />
      <path className={stroke} strokeWidth="1.25" d="M8 56h48M15 28h2M15 36h2M32 28h2M32 36h2M49 32h2" />
    </svg>
  )
}

function IconNodes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <path
        className={strokeMid}
        strokeWidth="1.25"
        d="M12 40 L28 22 L44 38 L52 16"
        strokeLinecap="round"
      />
      <circle cx="12" cy="40" r="5" className={fillSoft} />
      <circle cx="28" cy="22" r="5" className={fillViolet} />
      <circle cx="44" cy="38" r="5" className={fillAmber} />
      <circle cx="52" cy="16" r="4" className={fillSoft} />
      <circle cx="12" cy="40" r="2.5" className="fill-slate-700/90" />
      <circle cx="28" cy="22" r="2.5" className="fill-slate-700/90" />
      <circle cx="44" cy="38" r="2.5" className="fill-slate-700/90" />
      <circle cx="52" cy="16" r="2" className="fill-slate-700/90" />
    </svg>
  )
}

function IconHex({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <path
        d="M32 6 L54 19 V45 L32 58 L10 45 V19 Z"
        className={`${fillViolet} ${stroke}`}
        strokeWidth="1.35"
      />
      <circle cx="32" cy="32" r="8" className={fillSoft} />
      <path className={strokeMid} strokeWidth="1.15" d="M32 24v16M24 32h16" />
    </svg>
  )
}

function IconBars({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <rect x="10" y="36" width="9" height="18" rx="1" className={fillSoft} />
      <rect x="23" y="24" width="9" height="30" rx="1" className={fillViolet} />
      <rect x="36" y="30" width="9" height="24" rx="1" className={fillSoft} />
      <rect x="49" y="18" width="9" height="36" rx="1" className={fillAmber} />
      <path className={stroke} strokeWidth="1.1" d="M8 56h48" />
    </svg>
  )
}

function IconGlobe({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <circle cx="32" cy="32" r="22" className={fillSoft} />
      <ellipse cx="32" cy="32" rx="22" ry="9" className={strokeMid} strokeWidth="1.2" />
      <ellipse cx="32" cy="32" rx="9" ry="22" className={strokeMid} strokeWidth="1.2" />
      <path
        className={strokeMid}
        strokeWidth="1.1"
        d="M14 32h36M32 14c8 6 8 36 0 42M32 14c-8 6-8 36 0 42"
      />
    </svg>
  )
}

function IconLayers({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <path
        d="M8 40 L32 52 L56 40 L32 48 Z"
        className={fillViolet}
        stroke="rgba(30,41,59,0.88)"
        strokeWidth="1.1"
      />
      <path
        d="M8 32 L32 44 L56 32 L32 40 Z"
        className={fillSoft}
        stroke="rgba(30,41,59,0.88)"
        strokeWidth="1.1"
      />
      <path
        d="M8 24 L32 36 L56 24 L32 32 Z"
        className={fillAmber}
        stroke="rgba(30,41,59,0.88)"
        strokeWidth="1.1"
      />
    </svg>
  )
}

function IconOrbit({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <circle
        cx="32"
        cy="32"
        r="20"
        className={strokeMid}
        strokeWidth="1.15"
        strokeDasharray="4 6"
      />
      <circle cx="32" cy="32" r="12" className={strokeMid} strokeWidth="1" opacity="0.85" />
      <circle cx="32" cy="12" r="4" className={fillSoft} />
      <circle cx="50" cy="38" r="3.5" className={fillViolet} />
      <circle cx="18" cy="42" r="3" className={fillAmber} />
      <circle cx="32" cy="32" r="5" className={fillSoft} />
    </svg>
  )
}

function IconShield({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <path
        d="M32 8 L52 18 V34 C52 46 42 54 32 58 C22 54 12 46 12 34 V18 Z"
        className={fillSoft}
        stroke="rgba(30,41,59,0.9)"
        strokeWidth="1.35"
      />
      <path
        className={stroke}
        strokeWidth="1.35"
        d="M24 32 L30 38 L42 24"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconGrid({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={14 + col * 14}
            y={14 + row * 14}
            width="11"
            height="11"
            rx="2"
            className={fillSoft}
            opacity={0.55 + (row + col) * 0.1}
          />
        ))
      )}
      <path className={strokeMid} strokeWidth="1" d="M14 14h36v36h-36z" opacity="0.75" />
    </svg>
  )
}

function IconSpark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <path
        className={fillViolet}
        d="M32 4 L36 24 L56 28 L36 32 L32 52 L28 32 L8 28 L28 24 Z"
        stroke="rgba(30,41,59,0.75)"
        strokeWidth="1"
      />
      <circle cx="32" cy="28" r="4" className={fillAmber} />
    </svg>
  )
}

function IconPipeline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <rect x="6" y="26" width="14" height="12" rx="2" className={fillSoft} />
      <rect x="25" y="26" width="14" height="12" rx="2" className={fillViolet} />
      <rect x="44" y="26" width="14" height="12" rx="2" className={fillAmber} />
      <path className={stroke} strokeWidth="1.1" d="M20 32h4M39 32h4" />
      <path d="M22 29v6l-4-3z" fill="rgba(30,41,59,0.85)" />
      <path d="M41 29v6l-4-3z" fill="rgba(30,41,59,0.85)" />
    </svg>
  )
}

const ICONS = [
  IconBuilding,
  IconNodes,
  IconHex,
  IconBars,
  IconGlobe,
  IconLayers,
  IconOrbit,
  IconGrid,
  IconShield,
  IconSpark,
  IconPipeline,
] as const

/** ~¼ previous linear size (factor of 4) */
const SIZE_CLASSES = [
  'w-2.5 h-2.5',
  'w-3 h-3',
  'w-3.5 h-3.5',
  'w-4 h-4',
  'w-4 h-4',
  'w-5 h-5',
  'w-5 h-5',
  'w-6 h-6',
  'w-7 h-7',
  'w-8 h-8',
  'w-9 h-9 md:w-11 md:h-11',
  'w-10 h-10 md:w-12 md:h-12',
] as const

const COUNT = 80

function buildFloaters() {
  const out: {
    id: string
    top: string
    delay: string
    duration: string
    size: string
    opacity: number
    Icon: (typeof ICONS)[number]
  }[] = []

  for (let i = 0; i < COUNT; i++) {
    const row = Math.floor(i / 10)
    const col = i % 10
    /* Full viewport: staggered grid + jitter so coverage isn’t mechanical */
    const topBase = (row / 7.2) * 94
    const jitter = ((i * 17) % 7) * 0.35 + (col % 3) * 0.9
    const top = Math.min(97, Math.max(0.5, topBase + jitter))

    const delayS = -((i * 2.17 + col * 5.91 + (i % 4) * 11.3) % 95)
    const durationS = 30 + (i % 13) * 5 + (row % 3) * 4

    const size = SIZE_CLASSES[i % SIZE_CLASSES.length]
    const Icon = ICONS[i % ICONS.length]
    /* Slightly higher opacity on smaller glyphs for legibility */
    const opacity = 0.42 + (i % 6) * 0.045 + (row % 2) * 0.04

    out.push({
      id: `org-${i}`,
      top: `${top.toFixed(2)}%`,
      delay: `${delayS.toFixed(2)}s`,
      duration: `${durationS}s`,
      size,
      opacity: Math.min(0.82, opacity),
      Icon,
    })
  }

  return out
}

export default function FloatingCompanyLayer() {
  const floaters = useMemo(() => buildFloaters(), [])

  return (
    <div
      className="floating-company-layer fixed inset-0 z-[40] pointer-events-none overflow-hidden"
      aria-hidden
    >
      {floaters.map(({ id, top, delay, duration, size, opacity, Icon }) => (
        <div
          key={id}
          className={`fixed left-0 ${size} will-change-transform [filter:drop-shadow(0_1px_1px_rgba(15,23,42,0.55))_drop-shadow(0_0_6px_rgba(59,130,246,0.18))]`}
          style={{
            top,
            opacity,
            animation: `drift-horizontal ${duration} linear infinite`,
            animationDelay: delay,
          }}
        >
          <Icon className="h-full w-full" />
        </div>
      ))}
    </div>
  )
}
