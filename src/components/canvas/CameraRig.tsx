import { CameraControls } from '@react-three/drei'
import { forwardRef, useImperativeHandle, useRef, useEffect } from 'react'
import type { CameraControls as CameraControlsType } from '@react-three/drei'
import CameraControlsImpl from 'camera-controls'

// Get action constants for mouse/touch configuration
const { ACTION } = CameraControlsImpl

// Default camera configuration - isometric-like view
const DEFAULT_CAMERA = {
  azimuthAngle: Math.PI / 4, // 45 degrees
  polarAngle: Math.PI * 0.35, // ~63 degrees from top
  distance: 12,
}

export interface CameraRigHandle {
  reset: () => void
}

interface CameraRigProps {
  makeDefault?: boolean
}

export const CameraRig = forwardRef<CameraRigHandle, CameraRigProps>(
  ({ makeDefault = true }, ref) => {
    const controlsRef = useRef<CameraControlsType>(null)
    
    // Set initial camera position on mount
    useEffect(() => {
      if (controlsRef.current) {
        controlsRef.current.setLookAt(
          // Camera position (calculated from spherical coords)
          DEFAULT_CAMERA.distance * Math.sin(DEFAULT_CAMERA.polarAngle) * Math.cos(DEFAULT_CAMERA.azimuthAngle),
          DEFAULT_CAMERA.distance * Math.cos(DEFAULT_CAMERA.polarAngle),
          DEFAULT_CAMERA.distance * Math.sin(DEFAULT_CAMERA.polarAngle) * Math.sin(DEFAULT_CAMERA.azimuthAngle),
          // Target position (center)
          0, 0, 0,
          // Animate
          false
        )
      }
    }, [])
    
    // Expose reset function to parent
    useImperativeHandle(ref, () => ({
      reset: () => {
        if (controlsRef.current) {
          controlsRef.current.setLookAt(
            DEFAULT_CAMERA.distance * Math.sin(DEFAULT_CAMERA.polarAngle) * Math.cos(DEFAULT_CAMERA.azimuthAngle),
            DEFAULT_CAMERA.distance * Math.cos(DEFAULT_CAMERA.polarAngle),
            DEFAULT_CAMERA.distance * Math.sin(DEFAULT_CAMERA.polarAngle) * Math.sin(DEFAULT_CAMERA.azimuthAngle),
            0, 0, 0,
            true // Animate the transition
          )
        }
      },
    }))
    
    return (
      <CameraControls
        ref={controlsRef}
        makeDefault={makeDefault}
        minDistance={3}
        maxDistance={30}
        dollySpeed={0.5}
        truckSpeed={1}
        // Mouse button configuration
        mouseButtons={{
          left: ACTION.ROTATE,
          middle: ACTION.TRUCK, // Pan with middle mouse button
          right: ACTION.TRUCK,  // Also pan with right click
          wheel: ACTION.DOLLY,
        }}
        // Touch configuration
        touches={{
          one: ACTION.TOUCH_ROTATE,
          two: ACTION.TOUCH_DOLLY_TRUCK,
          three: ACTION.TOUCH_TRUCK,
        }}
      />
    )
  }
)

CameraRig.displayName = 'CameraRig'
