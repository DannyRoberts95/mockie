import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

export interface SceneState {
  // Layout
  gridSpacing: number
  rowStagger: number
  gridRotation: number
  maxRowWidth: number
  
  // Device Appearance
  frameDepth: number
  cornerRadius: number
  bezelSize: number
  glassOpacity: number
  
  // Background Gradient
  gradientColor1: string
  gradientColor2: string
  gradientAngle: number
  
  // Background Grid
  gridEnabled: boolean
  gridColor: string
  gridOpacity: number
  gridSize: number
  gridLineWidth: number
  
  // Background Dots
  dotsEnabled: boolean
  dotsColor: string
  dotsOpacity: number
  dotsSpacing: number
  dotRadius: number
  
  // Scene Lighting
  lightIntensity: number
  stagePreset: 'rembrandt' | 'portrait' | 'upfront' | 'soft'
  environment: 'city' | 'sunset' | 'dawn' | 'night' | 'warehouse' | 'forest' | 'apartment' | 'studio' | 'park' | 'lobby'
  shadowType: 'contact' | 'accumulative'
  shadowOpacity: number
  
  // Post Processing - Bloom
  bloomEnabled: boolean
  bloomIntensity: number
  bloomThreshold: number
  bloomRadius: number
  
  // Post Processing - DOF
  dofEnabled: boolean
  focusDistance: number
  focalLength: number
  bokehScale: number
  
  // Post Processing - Vignette
  vignetteEnabled: boolean
  vignetteOffset: number
  vignetteDarkness: number
}

interface SceneActions {
  set: <K extends keyof SceneState>(key: K, value: SceneState[K]) => void
}

const initialState: SceneState = {
  // Layout
  gridSpacing: 0.3,
  rowStagger: 0,
  gridRotation: -45,
  maxRowWidth: 8,
  
  // Device Appearance
  frameDepth: 0.03,
  cornerRadius: 0.06,
  bezelSize: 0.03,
  glassOpacity: 0.02,
  
  // Background Gradient
  gradientColor1: '#c4cfc4',
  gradientColor2: '#a8b5a8',
  gradientAngle: 180,
  
  // Background Grid
  gridEnabled: false,
  gridColor: '#000000',
  gridOpacity: 0.1,
  gridSize: 0.5,
  gridLineWidth: 0.01,
  
  // Background Dots
  dotsEnabled: false,
  dotsColor: '#000000',
  dotsOpacity: 0.15,
  dotsSpacing: 0.5,
  dotRadius: 0.02,
  
  // Scene Lighting
  lightIntensity: 0.8,
  stagePreset: 'rembrandt',
  environment: 'city',
  shadowType: 'contact',
  shadowOpacity: 0.5,
  
  // Post Processing - Bloom
  bloomEnabled: true,
  bloomIntensity: 0.3,
  bloomThreshold: 0.9,
  bloomRadius: 0.8,
  
  // Post Processing - DOF
  dofEnabled: false,
  focusDistance: 4.5,
  focalLength: 5,
  bokehScale: 7,
  
  // Post Processing - Vignette
  vignetteEnabled: true,
  vignetteOffset: 0.3,
  vignetteDarkness: 0.7,
}

export const useSceneStore = create<SceneState & SceneActions>((set) => ({
  ...initialState,
  set: (key, value) => set({ [key]: value }),
}))

// Selector hooks for better performance using shallow comparison
export const useLayoutControls = () => useSceneStore(
  useShallow((state) => ({
    gridSpacing: state.gridSpacing,
    rowStagger: state.rowStagger,
    gridRotation: state.gridRotation,
    maxRowWidth: state.maxRowWidth,
  }))
)

export const useDeviceAppearanceControls = () => useSceneStore(
  useShallow((state) => ({
    frameDepth: state.frameDepth,
    cornerRadius: state.cornerRadius,
    bezelSize: state.bezelSize,
    glassOpacity: state.glassOpacity,
  }))
)

export const useBackgroundControls = () => {
  const gradientColor1 = useSceneStore((state) => state.gradientColor1)
  const gradientColor2 = useSceneStore((state) => state.gradientColor2)
  const gradientAngle = useSceneStore((state) => state.gradientAngle)
  const gridEnabled = useSceneStore((state) => state.gridEnabled)
  const gridColor = useSceneStore((state) => state.gridColor)
  const gridOpacity = useSceneStore((state) => state.gridOpacity)
  const gridSize = useSceneStore((state) => state.gridSize)
  const gridLineWidth = useSceneStore((state) => state.gridLineWidth)
  const dotsEnabled = useSceneStore((state) => state.dotsEnabled)
  const dotsColor = useSceneStore((state) => state.dotsColor)
  const dotsOpacity = useSceneStore((state) => state.dotsOpacity)
  const dotsSpacing = useSceneStore((state) => state.dotsSpacing)
  const dotRadius = useSceneStore((state) => state.dotRadius)

  return {
    gradient: {
      color1: gradientColor1,
      color2: gradientColor2,
      angle: gradientAngle,
    },
    grid: {
      enabled: gridEnabled,
      color: gridColor,
      opacity: gridOpacity,
      size: gridSize,
      lineWidth: gridLineWidth,
    },
    dots: {
      enabled: dotsEnabled,
      color: dotsColor,
      opacity: dotsOpacity,
      spacing: dotsSpacing,
      radius: dotRadius,
    },
  }
}

export const useSceneLightingControls = () => {
  const lightIntensity = useSceneStore((state) => state.lightIntensity)
  const stagePreset = useSceneStore((state) => state.stagePreset)
  const environment = useSceneStore((state) => state.environment)
  const shadowType = useSceneStore((state) => state.shadowType)
  const shadowOpacity = useSceneStore((state) => state.shadowOpacity)

  return {
    intensity: lightIntensity,
    preset: stagePreset,
    environment: environment,
    shadowType: shadowType,
    shadowOpacity: shadowOpacity,
  }
}

export const usePostProcessingControls = () => {
  const bloomEnabled = useSceneStore((state) => state.bloomEnabled)
  const bloomIntensity = useSceneStore((state) => state.bloomIntensity)
  const bloomThreshold = useSceneStore((state) => state.bloomThreshold)
  const bloomRadius = useSceneStore((state) => state.bloomRadius)
  const dofEnabled = useSceneStore((state) => state.dofEnabled)
  const focusDistance = useSceneStore((state) => state.focusDistance)
  const focalLength = useSceneStore((state) => state.focalLength)
  const bokehScale = useSceneStore((state) => state.bokehScale)
  const vignetteEnabled = useSceneStore((state) => state.vignetteEnabled)
  const vignetteOffset = useSceneStore((state) => state.vignetteOffset)
  const vignetteDarkness = useSceneStore((state) => state.vignetteDarkness)

  return {
    bloom: {
      enabled: bloomEnabled,
      intensity: bloomIntensity,
      threshold: bloomThreshold,
      radius: bloomRadius,
    },
    depthOfField: {
      enabled: dofEnabled,
      focusDistance: focusDistance,
      focalLength: focalLength,
      bokehScale: bokehScale,
    },
    vignette: {
      enabled: vignetteEnabled,
      offset: vignetteOffset,
      darkness: vignetteDarkness,
    },
  }
}
