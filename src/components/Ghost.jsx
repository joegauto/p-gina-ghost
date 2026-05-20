import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Ghost({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef()
  const bodyRef = useRef()
  const leftEyeRef = useRef()
  const rightEyeRef = useRef()
  const time = useRef(0)

  // Ghost body shape - custom geometry for a cute ghost
  const ghostShape = useMemo(() => {
    const shape = new THREE.Shape()
    
    // Start from bottom left
    shape.moveTo(-0.6, -1)
    
    // Wavy bottom (tail)
    shape.quadraticCurveTo(-0.5, -0.7, -0.3, -0.8)
    shape.quadraticCurveTo(-0.1, -0.9, 0.1, -0.8)
    shape.quadraticCurveTo(0.3, -0.7, 0.5, -0.8)
    shape.quadraticCurveTo(0.6, -0.9, 0.6, -1)
    
    // Right side going up
    shape.quadraticCurveTo(0.8, -0.5, 0.8, 0)
    shape.quadraticCurveTo(0.85, 0.6, 0.6, 1)
    
    // Rounded top
    shape.quadraticCurveTo(0.3, 1.3, 0, 1.3)
    shape.quadraticCurveTo(-0.3, 1.3, -0.6, 1)
    
    // Left side going down
    shape.quadraticCurveTo(-0.85, 0.6, -0.8, 0)
    shape.quadraticCurveTo(-0.8, -0.5, -0.6, -1)
    
    return shape
  }, [])

  const extrudeSettings = useMemo(() => ({
    steps: 2,
    depth: 0.4,
    bevelEnabled: true,
    bevelThickness: 0.15,
    bevelSize: 0.1,
    bevelSegments: 8
  }), [])

  // Animation
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    time.current += delta
    
    // Floating animation
    groupRef.current.position.y = position[1] + Math.sin(time.current * 1.5) * 0.15
    
    // Subtle rotation
    groupRef.current.rotation.y = Math.sin(time.current * 0.5) * 0.1
    groupRef.current.rotation.z = Math.sin(time.current * 0.8) * 0.03
    
    // Breathing effect
    if (bodyRef.current) {
      const breathe = 1 + Math.sin(time.current * 2) * 0.02
      bodyRef.current.scale.set(breathe, breathe, breathe)
    }
  })

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Ghost body */}
      <mesh ref={bodyRef} castShadow>
        <extrudeGeometry args={[ghostShape, extrudeSettings]} />
        <meshPhysicalMaterial
          color="#f8fafc"
          emissive="#00d4ff"
          emissiveIntensity={0.1}
          transparent
          opacity={0.85}
          roughness={0.2}
          metalness={0.1}
          clearcoat={0.5}
          clearcoatRoughness={0.3}
          transmission={0.3}
          thickness={0.5}
        />
      </mesh>
      
      {/* Glow effect */}
      <mesh scale={1.15}>
        <extrudeGeometry args={[ghostShape, extrudeSettings]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Left Eye */}
      <group ref={leftEyeRef} position={[-0.22, 0.5, 0.35]}>
        <mesh>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        {/* Eye highlight */}
        <mesh position={[0.03, 0.04, 0.08]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Right Eye */}
      <group ref={rightEyeRef} position={[0.22, 0.5, 0.35]}>
        <mesh>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        {/* Eye highlight */}
        <mesh position={[0.03, 0.04, 0.08]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Cute mouth (small smile) */}
      <mesh position={[0, 0.2, 0.4]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#8b5cf6" />
      </mesh>

      {/* Blush cheeks */}
      <mesh position={[-0.4, 0.3, 0.35]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#f9a8d4" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0.4, 0.3, 0.35]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#f9a8d4" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

export default Ghost
