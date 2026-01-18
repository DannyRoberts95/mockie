import { RoundedBox, Image } from '@react-three/drei'
import { DEVICE_CONFIGS, DEVICE_SCALE_FACTORS, type DeviceType } from '@/types/device'

export interface DeviceAppearance {
  frameDepth: number
  cornerRadius: number
  bezelSize: number
  glassOpacity: number
}

interface DeviceFrameProps {
  imageUrl: string
  deviceType: DeviceType
  position?: [number, number, number]
  rotation?: [number, number, number]
  appearance?: DeviceAppearance
}

const DEFAULT_APPEARANCE: DeviceAppearance = {
  frameDepth: 0.03,
  cornerRadius: 0.06,
  bezelSize: 0.03,
  glassOpacity: 0.02,
}

export const DeviceFrame = ({
  imageUrl,
  deviceType,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  appearance = DEFAULT_APPEARANCE,
}: DeviceFrameProps) => {
  const config = DEVICE_CONFIGS[deviceType]
  const scaleFactor = DEVICE_SCALE_FACTORS[deviceType]
  
  // Normalize dimensions to reasonable 3D sizes
  const baseScale = 0.003 * scaleFactor
  const width = config.width * baseScale
  const height = config.height * baseScale
  
  // Screen dimensions (inside the bezel) - bezelSize is a multiplier of min dimension
  const bezelWidth = Math.min(width, height) * appearance.bezelSize
  const screenWidth = width - bezelWidth * 2
  const screenHeight = height - bezelWidth * 2
  
  const { frameDepth, cornerRadius, glassOpacity } = appearance
  
  return (
    <group position={position} rotation={rotation}>
      {/* Device frame/bezel */}
      <RoundedBox
        args={[width, height, frameDepth]}
        radius={cornerRadius}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.6}
          roughness={0.3}
        />
      </RoundedBox>
      
      {/* Screen with image using drei Image component */}
      <Image
        url={imageUrl}
        scale={[screenWidth, screenHeight]}
        position={[0, 0, frameDepth / 2 + 0.001]}
        toneMapped={false}
        transparent
      />
      
      {/* Screen glass effect - subtle reflection */}
      {glassOpacity > 0 && (
        <mesh position={[0, 0, frameDepth / 2 + 0.003]}>
          <planeGeometry args={[screenWidth, screenHeight]} />
          <meshPhysicalMaterial
            transparent
            opacity={glassOpacity}
            roughness={0}
            metalness={0}
            clearcoat={1}
            clearcoatRoughness={0}
          />
        </mesh>
      )}
    </group>
  )
}
