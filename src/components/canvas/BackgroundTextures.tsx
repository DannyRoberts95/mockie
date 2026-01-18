import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'

interface GradientConfig {
  color1: string
  color2: string
  angle: number
}

interface GridConfig {
  enabled: boolean
  color: string
  opacity: number
  size: number
  lineWidth: number
}

interface DotsConfig {
  enabled: boolean
  color: string
  opacity: number
  spacing: number
  radius: number
}

interface BackgroundTexturesProps {
  gradient: GradientConfig
  grid: GridConfig
  dots: DotsConfig
  rotation: number // Grid rotation in degrees to align with device grid
}

// Create a gradient texture
const createGradientTexture = (color1: string, color2: string, angle: number): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  // Convert angle to radians and calculate gradient endpoints
  const angleRad = (angle * Math.PI) / 180
  const centerX = canvas.width / 2
  const centerY = canvas.height / 2
  const length = Math.sqrt(canvas.width ** 2 + canvas.height ** 2) / 2

  const x1 = centerX - Math.cos(angleRad) * length
  const y1 = centerY - Math.sin(angleRad) * length
  const x2 = centerX + Math.cos(angleRad) * length
  const y2 = centerY + Math.sin(angleRad) * length

  const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
  gradient.addColorStop(0, color1)
  gradient.addColorStop(1, color2)

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

// Grid background component using thin rectangles for visible lines
const GridBackground = ({ 
  color, 
  opacity, 
  size, 
  lineWidth,
  rotation 
}: GridConfig & { rotation: number }) => {
  const gridCount = 40
  const totalSize = size * gridCount
  const halfSize = totalSize / 2

  const rotationRad = (rotation * Math.PI) / 180

  // Generate grid line meshes
  const lines = useMemo(() => {
    const result: { position: [number, number, number]; scale: [number, number, number]; isVertical: boolean }[] = []

    // Horizontal lines
    for (let i = 0; i <= gridCount; i++) {
      const y = -halfSize + i * size
      result.push({
        position: [0, y, 0],
        scale: [totalSize, lineWidth, 1],
        isVertical: false,
      })
    }

    // Vertical lines
    for (let i = 0; i <= gridCount; i++) {
      const x = -halfSize + i * size
      result.push({
        position: [x, 0, 0],
        scale: [lineWidth, totalSize, 1],
        isVertical: true,
      })
    }

    return result
  }, [size, gridCount, totalSize, halfSize, lineWidth])

  return (
    <group position={[0, 0, -0.5]} rotation={[0, 0, rotationRad]}>
      {lines.map((line, i) => (
        <mesh key={i} position={line.position} scale={line.scale}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

// Optimized dots using InstancedMesh
const DotsBackground = ({ 
  color, 
  opacity, 
  spacing, 
  radius,
  rotation 
}: DotsConfig & { rotation: number }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dotCount = 30
  const count = (dotCount + 1) * (dotCount + 1)

  const tempMatrix = useMemo(() => new THREE.Matrix4(), [])
  const tempColor = useMemo(() => new THREE.Color(), [])

  // Update instance matrices when spacing changes
  useEffect(() => {
    if (!meshRef.current) return

    const totalSize = spacing * dotCount
    const halfSize = totalSize / 2
    let idx = 0

    for (let i = 0; i <= dotCount; i++) {
      for (let j = 0; j <= dotCount; j++) {
        const x = -halfSize + i * spacing
        const y = -halfSize + j * spacing
        tempMatrix.makeTranslation(x, y, 0)
        meshRef.current.setMatrixAt(idx, tempMatrix)
        idx++
      }
    }

    meshRef.current.instanceMatrix.needsUpdate = true
  }, [spacing, dotCount, tempMatrix])

  // Update color
  useEffect(() => {
    if (!meshRef.current) return
    tempColor.set(color)
    for (let i = 0; i < count; i++) {
      meshRef.current.setColorAt(i, tempColor)
    }
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true
    }
  }, [color, count, tempColor])

  const rotationRad = (rotation * Math.PI) / 180

  return (
    <group position={[0, 0, -0.5]} rotation={[0, 0, rotationRad]}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <circleGeometry args={[radius, 16]} />
        <meshBasicMaterial transparent opacity={opacity} />
      </instancedMesh>
    </group>
  )
}

export const BackgroundTextures = ({
  gradient,
  grid,
  dots,
  rotation,
}: BackgroundTexturesProps) => {
  // Create gradient texture
  const gradientTexture = useMemo(
    () => createGradientTexture(gradient.color1, gradient.color2, gradient.angle),
    [gradient.color1, gradient.color2, gradient.angle]
  )

  return (
    <group>
      {/* Gradient background plane */}
      <mesh position={[0, 0, -1]} renderOrder={-1000}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial map={gradientTexture} depthWrite={false} />
      </mesh>

      {/* Grid overlay */}
      {grid.enabled && (
        <GridBackground
          enabled={grid.enabled}
          color={grid.color}
          opacity={grid.opacity}
          size={grid.size}
          lineWidth={grid.lineWidth}
          rotation={rotation}
        />
      )}

      {/* Dots overlay */}
      {dots.enabled && (
        <DotsBackground
          enabled={dots.enabled}
          color={dots.color}
          opacity={dots.opacity}
          spacing={dots.spacing}
          radius={dots.radius}
          rotation={rotation}
        />
      )}
    </group>
  )
}
