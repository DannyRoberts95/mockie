import { useRef, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { Leva } from 'leva'
import { Plus, RotateCcw, Camera, Trash2, Shuffle } from 'lucide-react'
import { Scene } from '@/components/canvas/Scene'
import { UploadSheet } from '@/components/ui/UploadSheet'
import { Button } from '@/components/ui/button'
import { useDeviceStore } from '@/hooks/useDeviceStore'
import type { CameraRigHandle } from '@/components/canvas/CameraRig'

const App = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cameraRigRef = useRef<CameraRigHandle>(null)
  const devices = useDeviceStore((state) => state.devices)
  const clearDevices = useDeviceStore((state) => state.clearDevices)
  const shuffleDevices = useDeviceStore((state) => state.shuffleDevices)
  
  const handleResetCamera = useCallback(() => {
    cameraRigRef.current?.reset()
  }, [])
  
  const handleScreenshot = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const dataUrl = canvas.toDataURL('image/png', 1.0)
    const link = document.createElement('a')
    link.download = `mockup-${Date.now()}.png`
    link.href = dataUrl
    link.click()
  }, [])
  
  return (
    <div className="w-full h-screen relative bg-background">
      {/* Leva Controls Panel */}
      <Leva
        collapsed={false}
        oneLineLabels={false}
        flat={false}
        theme={{
          sizes: {
            rootWidth: '320px',
            controlWidth: '160px',
          },
        }}
      />
      
      {/* Three.js Canvas - Maximum Quality Settings */}
      <Canvas
        ref={canvasRef}
        gl={{
          preserveDrawingBuffer: true, // Required for screenshots
          antialias: true,             // Enable MSAA antialiasing
          precision: 'highp',          // Highest shader precision
          powerPreference: 'high-performance',
          stencil: true,
          depth: true,
          alpha: true,
        }}
        dpr={[1, 3]}                   // Allow up to 3x pixel ratio for sharp rendering
        camera={{ fov: 45, near: 0.1, far: 100, position: [8, 6, 8] }}
        shadows="soft"                 // Use PCFSoftShadowMap for higher quality shadows
        flat={false}                   // Use ACESFilmicToneMapping for better color reproduction
      >
        <Scene ref={cameraRigRef} />
      </Canvas>
      
      {/* UI Overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
        <UploadSheet>
          <Button size="lg" className="shadow-lg">
            <Plus className="w-5 h-5 mr-2" />
            Add Devices
          </Button>
        </UploadSheet>
        
        <Button
          variant="outline"
          size="lg"
          onClick={handleResetCamera}
          className="shadow-lg bg-background/80 backdrop-blur-sm"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Reset Camera
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          onClick={handleScreenshot}
          className="shadow-lg bg-background/80 backdrop-blur-sm"
        >
          <Camera className="w-5 h-5 mr-2" />
          Screenshot
        </Button>
        
        {devices.length > 1 && (
          <Button
            variant="outline"
            size="lg"
            onClick={shuffleDevices}
            className="shadow-lg bg-background/80 backdrop-blur-sm"
          >
            <Shuffle className="w-5 h-5 mr-2" />
            Shuffle
          </Button>
        )}
        
        {devices.length > 0 && (
          <Button
            variant="destructive"
            size="lg"
            onClick={clearDevices}
            className="shadow-lg"
          >
            <Trash2 className="w-5 h-5 mr-2" />
            Clear All
          </Button>
        )}
      </div>
      
      {/* Device count indicator */}
      {devices.length > 0 && (
        <div className="absolute top-4 left-4 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-sm font-medium shadow-lg">
          {devices.length} device{devices.length !== 1 ? 's' : ''} in scene
        </div>
      )}
      
      {/* Empty state hint */}
      {devices.length === 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <p className="text-lg text-muted-foreground/50">
            Click "Add Device" to upload your first mockup
          </p>
        </div>
      )}
    </div>
  )
}

export default App
