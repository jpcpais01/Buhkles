import { Environment, Lightformer } from '@react-three/drei'

/**
 * A procedural photo studio: soft boxes and rim strips baked into an
 * environment map. No HDR download needed, and chrome / holographic
 * surfaces get crisp, flattering reflections.
 */
export function Studio({ warm = false }: { warm?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <directionalLight position={[-4, -2, 3]} intensity={0.35} color={warm ? '#ffd9b0' : '#cfe4ff'} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#050506']} />
        {/* key soft box */}
        <Lightformer form="rect" intensity={3.2} position={[0, 4.5, 3]} scale={[9, 2.2, 1]} />
        {/* front fill */}
        <Lightformer form="rect" intensity={1.4} position={[0, 0, 6]} scale={[6, 3, 1]} />
        {/* coloured rims, these paint the chrome */}
        <Lightformer
          form="rect"
          intensity={3}
          color={warm ? '#ffcf9e' : '#9fe6ff'}
          position={[-6, 0.5, 1]}
          scale={[2, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          color={warm ? '#ffe7a8' : '#ffa8e0'}
          position={[6, 0.5, 1]}
          scale={[2, 7, 1]}
        />
        <Lightformer form="ring" intensity={2.2} color="#ffffff" position={[3, 3, 4]} scale={1.6} />
        <Lightformer form="rect" intensity={1.2} color="#c8b6ff" position={[0, -4, 2]} scale={[8, 1.5, 1]} />
      </Environment>
    </>
  )
}
