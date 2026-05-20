import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Stars, Float } from '@react-three/drei'
import * as THREE from 'three'
import Ghost from './Ghost'
import { Particles, FloatingOrbs } from './Particles'

function CameraRig() {
  const { camera, pointer } = useThree()
  
  useFrame(() => {
    // Subtle camera movement based on mouse position
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.5, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.3 + 1, 0.05)
    camera.lookAt(0, 0, 0)
  })
  
  return null
}

function GhostWithEffects() {
  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
      floatingRange={[-0.1, 0.2]}
    >
      <Ghost scale={1.5} />
    </Float>
  )
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshBasicMaterial color="#00d4ff" wireframe />
    </mesh>
  )
}

export function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none'
      }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={<LoadingFallback />}>
        {/* Ambient lighting */}
        <ambientLight intensity={0.3} />
        
        {/* Main directional light */}
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.8}
          color="#ffffff"
          castShadow
        />
        
        {/* Accent lights */}
        <pointLight position={[-5, 2, 2]} intensity={1} color="#8b5cf6" />
        <pointLight position={[5, -2, 2]} intensity={0.8} color="#00d4ff" />
        <pointLight position={[0, 5, -3]} intensity={0.6} color="#3b82f6" />
        
        {/* Ghost */}
        <GhostWithEffects />
        
        {/* Floating orbs */}
        <FloatingOrbs />
        
        {/* Stars background */}
        <Stars 
          radius={50} 
          depth={50} 
          count={1000} 
          factor={3} 
          saturation={0} 
          fade 
          speed={1}
        />
        
        {/* Subtle fog for depth */}
        <fog attach="fog" args={['#0a0a0f', 10, 50]} />
        
        {/* Camera rig for subtle mouse parallax */}
        <CameraRig />
      </Suspense>
    </Canvas>
  )
}

export default Scene3D
