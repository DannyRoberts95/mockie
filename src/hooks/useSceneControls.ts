import { useControls, folder } from 'leva'

export const useSceneControls = () => {
  const layout = useControls('Layout', {
    gridSpacing: { value: 0.3, min: 0.05, max: 1.5, step: 0.05, label: 'Device Padding' },
    rowStagger: { value: 0, min: 0, max: 1, step: 0.05, label: 'Row Stagger' },
    gridRotation: { value: -45, min: -90, max: 90, step: 1, label: 'Grid Rotation' },
  })

  const deviceAppearance = useControls('Device Appearance', {
    frameDepth: { value: 0.03, min: 0.005, max: 0.15, step: 0.005, label: 'Device Thickness' },
    cornerRadius: { value: 0.06, min: 0, max: 0.2, step: 0.01, label: 'Corner Radius' },
    bezelSize: { value: 0.03, min: 0.01, max: 0.15, step: 0.005, label: 'Bezel Width' },
    glassOpacity: { value: 0.02, min: 0, max: 0.15, step: 0.01, label: 'Glass Reflection' },
  })

  const background = useControls('Background', {
    gradient: folder({
      color1: { value: '#c4cfc4', label: 'Color 1' },
      color2: { value: '#a8b5a8', label: 'Color 2' },
      gradientAngle: { value: 180, min: 0, max: 360, step: 15, label: 'Angle' },
    }),
    grid: folder({
      gridEnabled: { value: false, label: 'Enabled' },
      gridColor: { value: '#000000', label: 'Color' },
      gridOpacity: { value: 0.1, min: 0, max: 1, step: 0.05, label: 'Opacity' },
      gridSize: { value: 0.5, min: 0.1, max: 2, step: 0.1, label: 'Cell Size' },
      gridLineWidth: { value: 0.01, min: 0.005, max: 0.05, step: 0.005, label: 'Line Width' },
    }),
    dots: folder({
      dotsEnabled: { value: false, label: 'Enabled' },
      dotsColor: { value: '#000000', label: 'Color' },
      dotsOpacity: { value: 0.15, min: 0, max: 1, step: 0.05, label: 'Opacity' },
      dotsSize: { value: 0.5, min: 0.1, max: 2, step: 0.1, label: 'Spacing' },
      dotRadius: { value: 0.02, min: 0.005, max: 0.1, step: 0.005, label: 'Dot Size' },
    }),
  })

  const scene = useControls('Scene', {
    lighting: folder({
      lightIntensity: { value: 0.8, min: 0, max: 2, step: 0.1, label: 'Intensity' },
      stagePreset: {
        value: 'rembrandt',
        options: ['rembrandt', 'portrait', 'upfront', 'soft'],
        label: 'Preset',
      },
      environment: {
        value: 'city',
        options: ['city', 'sunset', 'dawn', 'night', 'warehouse', 'forest', 'apartment', 'studio', 'park', 'lobby'],
        label: 'Environment',
      },
      shadowType: {
        value: 'contact',
        options: ['contact', 'accumulative'],
        label: 'Shadow Type',
      },
      shadowOpacity: { value: 0.5, min: 0, max: 1, step: 0.1, label: 'Shadow Opacity' },
    }),
  })

  const postProcessing = useControls('Post Processing', {
    bloom: folder({
      bloomEnabled: { value: true, label: 'Enabled' },
      bloomIntensity: { value: 0.3, min: 0, max: 2, step: 0.1, label: 'Intensity' },
      bloomThreshold: { value: 0.9, min: 0, max: 1, step: 0.05, label: 'Threshold' },
      bloomRadius: { value: 0.8, min: 0, max: 1, step: 0.1, label: 'Radius' },
    }),
    depthOfField: folder({
      dofEnabled: { value: false, label: 'Enabled' },
      focusDistance: { value: 4.5, min: 0, max: 10, step: 0.5, label: 'Focus Distance' },
      focalLength: { value: 5, min: 0, max: 10, step: 0.5, label: 'Focal Length' },
      bokehScale: { value: 7, min: 0, max: 10, step: 0.5, label: 'Bokeh Scale' },
    }),
    vignette: folder({
      vignetteEnabled: { value: true, label: 'Enabled' },
      vignetteOffset: { value: 0.3, min: 0, max: 1, step: 0.1, label: 'Offset' },
      vignetteDarkness: { value: 0.7, min: 0, max: 1, step: 0.1, label: 'Darkness' },
    }),
  })

  return {
    layout: {
      gridSpacing: layout.gridSpacing,
      rowStagger: layout.rowStagger,
      gridRotation: layout.gridRotation,
    },
    deviceAppearance: {
      frameDepth: deviceAppearance.frameDepth,
      cornerRadius: deviceAppearance.cornerRadius,
      bezelSize: deviceAppearance.bezelSize,
      glassOpacity: deviceAppearance.glassOpacity,
    },
    background: {
      gradient: {
        color1: background.color1,
        color2: background.color2,
        angle: background.gradientAngle,
      },
      grid: {
        enabled: background.gridEnabled,
        color: background.gridColor,
        opacity: background.gridOpacity,
        size: background.gridSize,
        lineWidth: background.gridLineWidth,
      },
      dots: {
        enabled: background.dotsEnabled,
        color: background.dotsColor,
        opacity: background.dotsOpacity,
        spacing: background.dotsSize,
        radius: background.dotRadius,
      },
    },
    scene: {
      lighting: {
        intensity: scene.lightIntensity,
        preset: scene.stagePreset,
        environment: scene.environment,
        shadowType: scene.shadowType,
        shadowOpacity: scene.shadowOpacity,
      },
    },
    postProcessing: {
      bloom: {
        enabled: postProcessing.bloomEnabled,
        intensity: postProcessing.bloomIntensity,
        threshold: postProcessing.bloomThreshold,
        radius: postProcessing.bloomRadius,
      },
      depthOfField: {
        enabled: postProcessing.dofEnabled,
        focusDistance: postProcessing.focusDistance,
        focalLength: postProcessing.focalLength,
        bokehScale: postProcessing.bokehScale,
      },
      vignette: {
        enabled: postProcessing.vignetteEnabled,
        offset: postProcessing.vignetteOffset,
        darkness: postProcessing.vignetteDarkness,
      },
    },
  }
}
