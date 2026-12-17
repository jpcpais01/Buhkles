import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'

export type Finish = 'holo' | 'gloss'

interface Props {
  url: string
  finish: Finish
  /** Final width of the buckle in world units. */
  width?: number
}

function upgrade(src: THREE.MeshStandardMaterial, finish: Finish) {
  const m = new THREE.MeshPhysicalMaterial({
    map: src.map,
    normalMap: src.normalMap,
    roughnessMap: src.roughnessMap,
    metalnessMap: src.metalnessMap,
    roughness: src.roughness,
    metalness: src.metalness,
    side: THREE.FrontSide,
  })
  if (src.normalMap) m.normalScale.copy(src.normalScale)
  if (finish === 'holo') {
    // Thin-film interference on top of the baked holographic texture.
    m.iridescence = 1
    m.iridescenceIOR = 1.45
    m.iridescenceThicknessMinimum = 180
    m.iridescenceThicknessMaximum = 720
    m.clearcoat = 1
    m.clearcoatRoughness = 0.06
    m.envMapIntensity = 1.6
    m.roughness = Math.min(m.roughness, 0.55)
  } else {
    m.clearcoat = 0.55
    m.clearcoatRoughness = 0.28
    m.envMapIntensity = 1.05
    m.sheen = 0.2
  }
  return m
}

export function BuckleModel({ url, finish, width = 2.6 }: Props) {
  const { scene } = useGLTF(url)

  const object = useMemo(() => {
    const root = scene.clone(true)
    root.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        mesh.material = upgrade(mesh.material as THREE.MeshStandardMaterial, finish)
        mesh.castShadow = false
        mesh.receiveShadow = false
      }
    })
    const box = new THREE.Box3().setFromObject(root)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const s = width / size.x
    const holder = new THREE.Group()
    root.position.sub(center)
    holder.add(root)
    holder.scale.setScalar(s)
    return holder
  }, [scene, finish, width])

  return <primitive object={object} />
}

export const MODELS = {
  flame: '/models/iridescent-flame.glb',
  chameleon: '/models/sleepy-chameleon.glb',
} as const

useGLTF.preload(MODELS.flame)
