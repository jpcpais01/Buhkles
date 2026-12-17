import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * A Canvas that only renders while it is on screen, so two 3D scenes on
 * one page never cost anything when you are reading something else.
 */
export function Stage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={className}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {children}
      </Canvas>
    </div>
  )
}

/** Layout helper: responsive placement in world units. */
export function useLayout() {
  const { viewport, size } = useThree()
  const wide = size.width / size.height > 1.05
  return { viewport, wide }
}
