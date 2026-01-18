import {
  useLayoutControls,
  useDeviceAppearanceControls,
  useBackgroundControls,
  useSceneLightingControls,
  usePostProcessingControls,
} from './useSceneStore'

export const useSceneControls = () => {
  const layout = useLayoutControls()
  const deviceAppearance = useDeviceAppearanceControls()
  const background = useBackgroundControls()
  const lighting = useSceneLightingControls()
  const postProcessing = usePostProcessingControls()

  return {
    layout,
    deviceAppearance,
    background,
    scene: {
      lighting,
    },
    postProcessing,
  }
}
