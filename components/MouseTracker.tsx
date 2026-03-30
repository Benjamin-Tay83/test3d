'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from 'react'

interface MousePosition {
  x: number
  y: number
  cx: number
  cy: number
}

const MouseContext = createContext<MousePosition>({
  x: 0,
  y: 0,
  cx: 0,
  cy: 0,
})

export function useMousePosition() {
  return useContext(MouseContext)
}

export function MouseProvider({ children }: { children: ReactNode }) {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    cx: 0,
    cy: 0,
  })
  const frameRef = useRef<number>()
  const rawRef = useRef<MousePosition>({ x: 0, y: 0, cx: 0, cy: 0 })

  const handleMouseMove = useCallback((e: MouseEvent) => {
    rawRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: (e.clientY / window.innerHeight) * 2 - 1,
      cx: e.clientX,
      cy: e.clientY,
    }
    if (!frameRef.current) {
      frameRef.current = requestAnimationFrame(() => {
        setPosition(rawRef.current)
        frameRef.current = undefined
      })
    }
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return (
    <MouseContext.Provider value={position}>
      {children}
      <div
        className="fixed pointer-events-none z-[100] w-[500px] h-[500px] rounded-full hidden md:block"
        style={{
          left: position.cx - 250,
          top: position.cy - 250,
          background:
            'radial-gradient(circle, rgba(59,130,246,0.05) 0%, rgba(139,92,246,0.025) 40%, transparent 70%)',
          transition: 'left 0.12s ease-out, top 0.12s ease-out',
        }}
      />
    </MouseContext.Provider>
  )
}
