import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Particles({ count = 500 }) {
  const mesh = useRef()
  const light = useRef()

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100
      const factor = 20 + Math.random() * 100
      const speed = 0.01 + Math.random() / 200
      const x = Math.random() * 2000 - 1000
      const y = Math.random() * 2000 - 1000
      const z = Math.random() * 2000 - 1000

      temp.push({ time, factor, speed, x, y, z, mx: 0, my: 0 })
    }
    return temp
  }, [count])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    return positions
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    
    const time = state.clock.getElapsedTime()
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      
      // Animate particles
      const x = particlesPosition[i3]
      const y = particlesPosition[i3 + 1]
      const z = particlesPosition[i3 + 2]
      
      dummy.position.set(
        x + Math.sin(time + i * 0.1) * 0.3,
        y + Math.cos(time + i * 0.1) * 0.3,
        z
      )
      
      // Scale based on "distance"
      const scale = 0.02 + Math.sin(time + i) * 0.01
      dummy.scale.set(scale, scale, scale)
      dummy.updateMatrix()
      
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial 
        color="#00d4ff" 
        transparent 
        opacity={0.6}
      />
    </instancedMesh>
  )
}

export function FloatingOrbs() {
  const group = useRef()
  
  useFrame((state) => {
    if (!group.current) return
    const time = state.clock.getElapsedTime()
    
    group.current.children.forEach((child, i) => {
      child.position.y = child.userData.baseY + Math.sin(time + i * 2) * 0.5
      child.position.x = child.userData.baseX + Math.cos(time * 0.5 + i) * 0.3
    })
  })

  const orbPositions = [
    { pos: [-5, 2, -5], color: '#8b5cf6', scale: 0.3 },
    { pos: [5, -1, -3], color: '#00d4ff', scale: 0.25 },
    { pos: [-3, -2, -4], color: '#3b82f6', scale: 0.2 },
    { pos: [4, 3, -6], color: '#a855f7', scale: 0.35 },
    { pos: [-6, 0, -8], color: '#60a5fa', scale: 0.28 },
    { pos: [6, 1, -7], color: '#c084fc', scale: 0.22 },
  ]

  return (
    <group ref={group}>
      {orbPositions.map((orb, i) => (
        <mesh
          key={i}
          position={orb.pos}
          userData={{ baseY: orb.pos[1], baseX: orb.pos[0] }}
        >
          <sphereGeometry args={[orb.scale, 16, 16]} />
          <meshBasicMaterial
            color={orb.color}
            transparent
            opacity={0.7}
          />
          <pointLight
            color={orb.color}
            intensity={0.5}
            distance={5}
          />
        </mesh>
      ))}
    </group>
  )
}

export default Particles
