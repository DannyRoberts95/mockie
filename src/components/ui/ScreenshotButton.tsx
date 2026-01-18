import { Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ScreenshotButtonProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>
}

export const ScreenshotButton = ({ canvasRef }: ScreenshotButtonProps) => {
  const handleScreenshot = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    // Get the canvas data as PNG
    const dataUrl = canvas.toDataURL('image/png', 1.0)
    
    // Create download link
    const link = document.createElement('a')
    link.download = `mockup-${Date.now()}.png`
    link.href = dataUrl
    link.click()
  }
  
  return (
    <Button onClick={handleScreenshot} variant="outline" size="sm">
      <Camera className="w-4 h-4 mr-2" />
      Screenshot
    </Button>
  )
}
