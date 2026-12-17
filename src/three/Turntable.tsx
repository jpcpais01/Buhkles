import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { useRef, type ReactNode, type RefObject } from 'react'
import * as THREE from 'three'
import type { TurnState } from './turn'

interface Props {
  turn: RefObject<TurnState>
  children: ReactNode
  /** 0..1 scroll progress of the parent section, optional. */
  scroll?: MotionValue<number>
  sway?: number
  position?: [number, number, number]
  scale?: number
}

const TAU = Math.PI * 2

export function Turntable({ turn, children, scroll, sway = 0.42, position = [0, 0, 0], scale = 1 }: Props) {
  const outer = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Group>(null)
  const tilt = useRef({ x: 0, y: 0 })
  const reduce = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useFrame((state, delta) => {
    const s = turn.current
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 1 / 20)

    if (!s.dragging) {
      // inertia, then ease back to the nearest full turn
      s.offset += s.velocity
      s.velocity *= Math.pow(0.9, dt * 60)
      if (Math.abs(s.velocity) < 0.004) {
        const home = Math.round(s.offset / TAU) * TAU
        s.offset += (home - s.offset) * (1 - Math.pow(0.96, dt * 60))
      }
    }

    // pointer parallax tilt
    const px = state.pointer.x
    const py = state.pointer.y
    tilt.current.x += (-py * 0.18 - tilt.current.x) * 0.06
    tilt.current.y += (px * 0.28 - tilt.current.y) * 0.06

    const swayY = reduce.current ? 0 : Math.sin(t * 0.45) * sway
    const bob = reduce.current ? 0 : Math.sin(t * 0.9) * 0.05

    const p = scroll ? scroll.get() : 0

    if (inner.current) {
      inner.current.rotation.y = s.offset + swayY + tilt.current.y + p * 0.9
      inner.current.rotation.x = tilt.current.x + Math.sin(t * 0.6) * 0.04 + p * 0.5
      inner.current.rotation.z = Math.sin(t * 0.35) * 0.03
    }
    if (outer.current) {
      outer.current.position.set(position[0], position[1] + bob + p * 0.9, position[2])
      outer.current.scale.setScalar(scale * (1 - p * 0.18))
    }
  })

  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
    </group>
  )
}
