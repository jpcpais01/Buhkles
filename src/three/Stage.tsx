import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Pauses or resumes a canvas. Switching the frameloop back to 'always' does not
 * by itself restart three-fiber's render loop once every canvas on the page has
 * been paused, so we kick it with invalidate(); without this the 3D view could
 * stay frozen (or blank) until something else, like a click, woke it up.
 */
function Wake({ visible }: { visible: boolean }) {
  const setFrameloop = useThree((s) => s.setFrameloop)
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    setFrameloop(visible ? 'always' : 'never')
    if (visible) invalidate()
  }, [visible, setFrameloop, invalidate])
  return null
}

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
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Wake visible={visible} />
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
