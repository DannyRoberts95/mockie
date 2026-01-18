import {
  EffectComposer,
  Bloom,
  DepthOfField,
  Vignette,
  SMAA,
} from '@react-three/postprocessing'
import { BlendFunction, SMAAPreset } from 'postprocessing'

interface PostProcessingProps {
  bloom: {
    enabled: boolean
    intensity: number
    threshold: number
    radius: number
  }
  depthOfField: {
    enabled: boolean
    focusDistance: number
    focalLength: number
    bokehScale: number
  }
  vignette: {
    enabled: boolean
    offset: number
    darkness: number
  }
}

export const PostProcessing = ({
  bloom,
  depthOfField,
  vignette,
}: PostProcessingProps) => {
  return (
    <EffectComposer
      multisampling={8}           // Enable 8x MSAA for high quality
      disableNormalPass={false}   // Keep normal pass for better effects
    >
      {/* SMAA for high quality edge antialiasing */}
      <SMAA preset={SMAAPreset.ULTRA} />
      
      {bloom.enabled && (
        <Bloom
          intensity={bloom.intensity}
          luminanceThreshold={bloom.threshold}
          luminanceSmoothing={bloom.radius}
          mipmapBlur
          levels={8}              // More mip levels for smoother bloom
        />
      )}
      
      {depthOfField.enabled && (
        <DepthOfField
          focusDistance={depthOfField.focusDistance}
          focalLength={depthOfField.focalLength}
          bokehScale={depthOfField.bokehScale}
        />
      )}
      
      {vignette.enabled && (
        <Vignette
          offset={vignette.offset}
          darkness={vignette.darkness}
          blendFunction={BlendFunction.NORMAL}
        />
      )}
    </EffectComposer>
  )
}
