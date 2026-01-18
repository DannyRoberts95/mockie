import { forwardRef, Suspense } from 'react'
import { Stage, Center } from '@react-three/drei'
import { DeviceGrid } from './DeviceGrid'
import { CameraRig, type CameraRigHandle } from './CameraRig'
import { PostProcessing } from './PostProcessing'
import { BackgroundTextures } from './BackgroundTextures'
import { useSceneControls } from '@/hooks/useSceneControls'

interface SceneProps {}

export const Scene = forwardRef<CameraRigHandle, SceneProps>((_, cameraRef) => {
  const { layout, deviceAppearance, background, scene, postProcessing } = useSceneControls()
  
  return (
    <>
      {/* Camera with CameraControls */}
      <CameraRig ref={cameraRef} makeDefault />
      
      {/* Background with gradient and optional textures */}
      <BackgroundTextures
        gradient={background.gradient}
        grid={background.grid}
        dots={background.dots}
        rotation={layout.gridRotation}
      />
      
      {/* Stage provides studio lighting, shadows, and environment */}
      <Stage
        preset={scene.lighting.preset}
        intensity={scene.lighting.intensity}
        shadows={{ type: scene.lighting.shadowType, opacity: scene.lighting.shadowOpacity }}
        adjustCamera={false}
        environment={scene.lighting.environment}
      >
        {/* Center the device grid */}
        <Center>
          <Suspense fallback={null}>
            <DeviceGrid
              spacing={layout.gridSpacing}
              rowStagger={layout.rowStagger}
              gridRotation={layout.gridRotation}
              maxRowWidth={layout.maxRowWidth}
              appearance={deviceAppearance}
            />
          </Suspense>
        </Center>
      </Stage>
      
      {/* Post-processing effects */}
      <PostProcessing
        bloom={postProcessing.bloom}
        depthOfField={postProcessing.depthOfField}
        vignette={postProcessing.vignette}
      />
    </>
  )
})

Scene.displayName = 'Scene'
