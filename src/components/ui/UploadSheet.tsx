import { useState, useCallback, type DragEvent } from 'react'
import { Upload, Images, X, Trash2 } from 'lucide-react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useDeviceStore } from '@/hooks/useDeviceStore'
import { DEVICE_CONFIGS, type DeviceType } from '@/types/device'

interface UploadSheetProps {
  children: React.ReactNode
}

interface PendingImage {
  id: string
  file: File
  preview: string
  deviceType: DeviceType
}

export const UploadSheet = ({ children }: UploadSheetProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const [pendingImages, setPendingImages] = useState<PendingImage[]>([])
  const [isOpen, setIsOpen] = useState(false)
  
  const addDevice = useDeviceStore((state) => state.addDevice)
  
  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])
  
  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])
  
  const processFiles = useCallback((files: FileList | File[]) => {
    const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'))
    
    imageFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const newImage: PendingImage = {
          id: `pending-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          file,
          preview: e.target?.result as string,
          deviceType: 'desktop', // Default device type
        }
        setPendingImages(prev => [...prev, newImage])
      }
      reader.readAsDataURL(file)
    })
  }, [])
  
  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    
    if (e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files)
    }
  }, [processFiles])
  
  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files)
    }
    // Reset input so same files can be selected again
    e.target.value = ''
  }, [processFiles])
  
  const updateDeviceType = useCallback((id: string, deviceType: DeviceType) => {
    setPendingImages(prev => 
      prev.map(img => img.id === id ? { ...img, deviceType } : img)
    )
  }, [])
  
  const removeImage = useCallback((id: string) => {
    setPendingImages(prev => prev.filter(img => img.id !== id))
  }, [])
  
  const clearAllImages = useCallback(() => {
    setPendingImages([])
  }, [])
  
  const handleAddAllToScene = useCallback(() => {
    pendingImages.forEach(img => {
      addDevice(img.preview, img.file.name, img.deviceType)
    })
    setPendingImages([])
    setIsOpen(false)
  }, [pendingImages, addDevice])
  
  const handleOpenChange = useCallback((open: boolean) => {
    setIsOpen(open)
    if (!open) {
      // Clear pending images when closing without adding
      setPendingImages([])
    }
  }, [])
  
  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent side="left" className="w-[400px] sm:w-[540px] flex flex-col">
        <SheetHeader>
          <SheetTitle>Add Device Mockups</SheetTitle>
          <SheetDescription>
            Drop multiple images to add them as device mockups
          </SheetDescription>
        </SheetHeader>
        
        <div className="flex-1 overflow-hidden flex flex-col gap-4 px-4">
          {/* Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative border-2 border-dashed rounded-lg p-6
              transition-colors duration-200 cursor-pointer shrink-0
              ${isDragging 
                ? 'border-primary bg-primary/5' 
                : 'border-muted-foreground/25 hover:border-muted-foreground/50'
              }
            `}
          >
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <div className="p-3 rounded-full bg-muted">
                <Upload className="w-6 h-6" />
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground text-sm">Drop images here</p>
                <p className="text-xs">or click to browse (multiple allowed)</p>
              </div>
            </div>
          </div>
          
          {/* Pending Images List */}
          {pendingImages.length > 0 && (
            <div className="flex-1 overflow-hidden flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-2 shrink-0">
                <span className="text-sm font-medium text-foreground">
                  {pendingImages.length} image{pendingImages.length !== 1 ? 's' : ''} ready
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllImages}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Clear all
                </Button>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {pendingImages.map((img) => (
                  <div
                    key={img.id}
                    className="flex items-center gap-3 p-2 rounded-lg border bg-card"
                  >
                    {/* Thumbnail */}
                    <div className="w-12 h-12 rounded overflow-hidden bg-muted shrink-0">
                      <img
                        src={img.preview}
                        alt={img.file.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* File info and device selector */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate text-foreground">
                        {img.file.name}
                      </p>
                      <Select
                        value={img.deviceType}
                        onValueChange={(v) => updateDeviceType(img.id, v as DeviceType)}
                      >
                        <SelectTrigger className="h-7 text-xs mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(DEVICE_CONFIGS).map((config) => (
                            <SelectItem key={config.type} value={config.type}>
                              {config.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Remove button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => removeImage(img.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Empty state */}
          {pendingImages.length === 0 && (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Images className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No images added yet</p>
              </div>
            </div>
          )}
        </div>
        
        <SheetFooter>
          <Button
            onClick={handleAddAllToScene}
            disabled={pendingImages.length === 0}
            className="w-full"
          >
            <Images className="w-4 h-4 mr-2" />
            Add {pendingImages.length || ''} to Scene
          </Button>
          <SheetClose asChild>
            <Button variant="outline" className="w-full">Cancel</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
