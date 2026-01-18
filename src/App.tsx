import { useRef, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { Plus, RotateCcw, Download, Trash2, Shuffle } from 'lucide-react'
import { Scene } from '@/components/canvas/Scene'
import { UploadDrawer } from '@/components/ui/UploadDrawer'
import { Button } from '@/components/ui/button'
import { ControlsSidebarContent } from '@/components/ui/ControlsSidebar'
import { useDeviceStore } from '@/hooks/useDeviceStore'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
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
    <TooltipProvider delayDuration={200}>
      <ControlsSidebarContent>
        <div className="w-full h-screen relative bg-background">
          {/* Three.js Canvas - Maximum Quality Settings */}
          <Canvas
            ref={canvasRef}
            gl={{
              preserveDrawingBuffer: true,
              antialias: true,
              precision: 'highp',
              powerPreference: 'high-performance',
              stencil: true,
              depth: true,
              alpha: true,
            }}
            dpr={[1, 3]}
            camera={{ fov: 45, near: 0.1, far: 100, position: [8, 6, 8] }}
            shadows="soft"
            flat={false}
          >
            <Scene ref={cameraRigRef} />
          </Canvas>
          
          {/* Bottom Left - Camera Controls */}
          <div className="absolute bottom-6 left-6">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleResetCamera}
                  className="h-10 w-10 rounded-full shadow-lg bg-background/80 backdrop-blur-sm border-border/50"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top">Reset Camera</TooltipContent>
            </Tooltip>
          </div>
          
          {/* Bottom Center - Primary Action */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <UploadDrawer>
              <Button className="shadow-lg h-10 px-5 rounded-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Device
              </Button>
            </UploadDrawer>
          </div>
          
          {/* Bottom Right - Actions Toolbar */}
          <div className="absolute bottom-6 right-6 flex items-center gap-1.5 bg-background/80 backdrop-blur-sm rounded-full p-1.5 shadow-lg border border-border/50">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleScreenshot}
                  className="h-8 w-8 rounded-full hover:bg-foreground/10"
                >
                  <Download className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top">Export PNG</TooltipContent>
            </Tooltip>
            
            {devices.length > 1 && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={shuffleDevices}
                    className="h-8 w-8 rounded-full hover:bg-foreground/10"
                  >
                    <Shuffle className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Shuffle Layout</TooltipContent>
              </Tooltip>
            )}
            
            {devices.length > 0 && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={clearDevices}
                    className="h-8 w-8 rounded-full hover:bg-destructive/10 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Clear All</TooltipContent>
              </Tooltip>
            )}
          </div>
          
          {/* Top Left - Device Count Badge */}
          {devices.length > 0 && (
            <div className="absolute top-4 left-4 px-2.5 py-1 bg-background/70 backdrop-blur-sm rounded-full text-xs font-medium shadow-md border border-border/50 text-muted-foreground">
              {devices.length} device{devices.length !== 1 ? 's' : ''}
            </div>
          )}
          
          {/* Empty State */}
          {devices.length === 0 && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <p className="text-base text-muted-foreground/40">
                Click "Add Device" to get started
              </p>
            </div>
          )}
        </div>
      </ControlsSidebarContent>
    </TooltipProvider>
  )
}

export default App
