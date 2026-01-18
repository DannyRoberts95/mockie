import { useState } from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useSceneStore, type SceneState } from '@/hooks/useSceneStore'
import {
  Layout,
  Smartphone,
  Palette,
  Sun,
  Sparkles,
  Grid3X3,
  Circle,
  Settings2,
  PanelRight,
} from 'lucide-react'

interface SliderControlProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}

const SliderControl = ({ label, value, min, max, step, onChange }: SliderControlProps) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <span className="text-xs font-mono text-muted-foreground w-12 text-right">{value.toFixed(step < 1 ? 2 : 0)}</span>
    </div>
    <Slider
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={([v]) => onChange(v)}
      className="w-full"
    />
  </div>
)

interface ColorControlProps {
  label: string
  value: string
  onChange: (value: string) => void
}

const ColorControl = ({ label, value, onChange }: ColorControlProps) => (
  <div className="flex items-center justify-between">
    <Label className="text-xs text-muted-foreground">{label}</Label>
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent"
      />
      <span className="text-xs font-mono text-muted-foreground w-16">{value}</span>
    </div>
  </div>
)

interface SwitchControlProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

const SwitchControl = ({ label, checked, onChange }: SwitchControlProps) => (
  <div className="flex items-center justify-between">
    <Label className="text-xs text-muted-foreground">{label}</Label>
    <Switch checked={checked} onCheckedChange={onChange} />
  </div>
)

interface SelectControlProps<T extends string> {
  label: string
  value: T
  options: T[]
  onChange: (value: T) => void
}

const SelectControl = <T extends string>({ label, value, options, onChange }: SelectControlProps<T>) => (
  <div className="space-y-2">
    <Label className="text-xs text-muted-foreground">{label}</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-8 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-xs capitalize">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
)

interface ControlsSidebarContentProps {
  children: React.ReactNode
}

export const ControlsSidebarContent = ({ children }: ControlsSidebarContentProps) => {
  const store = useSceneStore()
  const set = useSceneStore((s) => s.set)
  
  const [openSections, setOpenSections] = useState<string[]>(['layout', 'device'])
  
  return (
    <SidebarProvider defaultOpen={true}>
      <SidebarInset className="flex-1">
        {children}
      </SidebarInset>
      
      <Sidebar side="right" variant="sidebar" collapsible="offcanvas" className="border-l">
        <SidebarHeader className="border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-muted-foreground" />
            <span className="font-semibold text-sm group-data-[collapsible=icon]:hidden">Scene Controls</span>
          </div>
        </SidebarHeader>
        
        <SidebarContent className="px-2 py-2">
          <Accordion
            type="multiple"
            value={openSections}
            onValueChange={setOpenSections}
            className="w-full"
          >
            {/* Layout Section */}
            <AccordionItem value="layout" className="border-none">
              <AccordionTrigger className="py-2 px-2 hover:no-underline hover:bg-accent rounded-md group-data-[collapsible=icon]:hidden">
                <div className="flex items-center gap-2">
                  <Layout className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Layout</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-1 pb-3 space-y-4">
                <SliderControl
                  label="Device Padding"
                  value={store.gridSpacing}
                  min={0.05}
                  max={1.5}
                  step={0.05}
                  onChange={(v) => set('gridSpacing', v)}
                />
                <SliderControl
                  label="Row Stagger"
                  value={store.rowStagger}
                  min={0}
                  max={1}
                  step={0.05}
                  onChange={(v) => set('rowStagger', v)}
                />
                <SliderControl
                  label="Grid Rotation"
                  value={store.gridRotation}
                  min={-90}
                  max={90}
                  step={1}
                  onChange={(v) => set('gridRotation', v)}
                />
                <SliderControl
                  label="Max Row Width"
                  value={store.maxRowWidth}
                  min={2}
                  max={20}
                  step={0.5}
                  onChange={(v) => set('maxRowWidth', v)}
                />
              </AccordionContent>
            </AccordionItem>
            
            {/* Device Appearance */}
            <AccordionItem value="device" className="border-none">
              <AccordionTrigger className="py-2 px-2 hover:no-underline hover:bg-accent rounded-md group-data-[collapsible=icon]:hidden">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Device Appearance</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-1 pb-3 space-y-4">
                <SliderControl
                  label="Device Thickness"
                  value={store.frameDepth}
                  min={0.005}
                  max={0.15}
                  step={0.005}
                  onChange={(v) => set('frameDepth', v)}
                />
                <SliderControl
                  label="Corner Radius"
                  value={store.cornerRadius}
                  min={0}
                  max={0.2}
                  step={0.01}
                  onChange={(v) => set('cornerRadius', v)}
                />
                <SliderControl
                  label="Bezel Width"
                  value={store.bezelSize}
                  min={0.01}
                  max={0.15}
                  step={0.005}
                  onChange={(v) => set('bezelSize', v)}
                />
                <SliderControl
                  label="Glass Reflection"
                  value={store.glassOpacity}
                  min={0}
                  max={0.15}
                  step={0.01}
                  onChange={(v) => set('glassOpacity', v)}
                />
              </AccordionContent>
            </AccordionItem>
            
            {/* Background */}
            <AccordionItem value="background" className="border-none">
              <AccordionTrigger className="py-2 px-2 hover:no-underline hover:bg-accent rounded-md group-data-[collapsible=icon]:hidden">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Background</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-1 pb-3 space-y-4">
                {/* Gradient */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                    <span className="text-xs font-medium text-foreground">Gradient</span>
                  </div>
                  <div className="pl-5 space-y-3">
                    <ColorControl
                      label="Color 1"
                      value={store.gradientColor1}
                      onChange={(v) => set('gradientColor1', v)}
                    />
                    <ColorControl
                      label="Color 2"
                      value={store.gradientColor2}
                      onChange={(v) => set('gradientColor2', v)}
                    />
                    <SliderControl
                      label="Angle"
                      value={store.gradientAngle}
                      min={0}
                      max={360}
                      step={15}
                      onChange={(v) => set('gradientAngle', v)}
                    />
                  </div>
                </div>
                
                <Separator />
                
                {/* Grid Pattern */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Grid3X3 className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Grid Pattern</span>
                  </div>
                  <div className="pl-5 space-y-3">
                    <SwitchControl
                      label="Enabled"
                      checked={store.gridEnabled}
                      onChange={(v) => set('gridEnabled', v)}
                    />
                    {store.gridEnabled && (
                      <>
                        <ColorControl
                          label="Color"
                          value={store.gridColor}
                          onChange={(v) => set('gridColor', v)}
                        />
                        <SliderControl
                          label="Opacity"
                          value={store.gridOpacity}
                          min={0}
                          max={1}
                          step={0.05}
                          onChange={(v) => set('gridOpacity', v)}
                        />
                        <SliderControl
                          label="Cell Size"
                          value={store.gridSize}
                          min={0.1}
                          max={2}
                          step={0.1}
                          onChange={(v) => set('gridSize', v)}
                        />
                        <SliderControl
                          label="Line Width"
                          value={store.gridLineWidth}
                          min={0.005}
                          max={0.05}
                          step={0.005}
                          onChange={(v) => set('gridLineWidth', v)}
                        />
                      </>
                    )}
                  </div>
                </div>
                
                <Separator />
                
                {/* Dots Pattern */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Circle className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Dots Pattern</span>
                  </div>
                  <div className="pl-5 space-y-3">
                    <SwitchControl
                      label="Enabled"
                      checked={store.dotsEnabled}
                      onChange={(v) => set('dotsEnabled', v)}
                    />
                    {store.dotsEnabled && (
                      <>
                        <ColorControl
                          label="Color"
                          value={store.dotsColor}
                          onChange={(v) => set('dotsColor', v)}
                        />
                        <SliderControl
                          label="Opacity"
                          value={store.dotsOpacity}
                          min={0}
                          max={1}
                          step={0.05}
                          onChange={(v) => set('dotsOpacity', v)}
                        />
                        <SliderControl
                          label="Spacing"
                          value={store.dotsSpacing}
                          min={0.1}
                          max={2}
                          step={0.1}
                          onChange={(v) => set('dotsSpacing', v)}
                        />
                        <SliderControl
                          label="Dot Size"
                          value={store.dotRadius}
                          min={0.005}
                          max={0.1}
                          step={0.005}
                          onChange={(v) => set('dotRadius', v)}
                        />
                      </>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            {/* Scene / Lighting */}
            <AccordionItem value="scene" className="border-none">
              <AccordionTrigger className="py-2 px-2 hover:no-underline hover:bg-accent rounded-md group-data-[collapsible=icon]:hidden">
                <div className="flex items-center gap-2">
                  <Sun className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Scene & Lighting</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-1 pb-3 space-y-4">
                <SliderControl
                  label="Intensity"
                  value={store.lightIntensity}
                  min={0}
                  max={2}
                  step={0.1}
                  onChange={(v) => set('lightIntensity', v)}
                />
                <SelectControl
                  label="Lighting Preset"
                  value={store.stagePreset}
                  options={['rembrandt', 'portrait', 'upfront', 'soft'] as const}
                  onChange={(v) => set('stagePreset', v as SceneState['stagePreset'])}
                />
                <SelectControl
                  label="Environment"
                  value={store.environment}
                  options={['city', 'sunset', 'dawn', 'night', 'warehouse', 'forest', 'apartment', 'studio', 'park', 'lobby'] as const}
                  onChange={(v) => set('environment', v as SceneState['environment'])}
                />
                <SelectControl
                  label="Shadow Type"
                  value={store.shadowType}
                  options={['contact', 'accumulative'] as const}
                  onChange={(v) => set('shadowType', v as SceneState['shadowType'])}
                />
                <SliderControl
                  label="Shadow Opacity"
                  value={store.shadowOpacity}
                  min={0}
                  max={1}
                  step={0.1}
                  onChange={(v) => set('shadowOpacity', v)}
                />
              </AccordionContent>
            </AccordionItem>
            
            {/* Post Processing */}
            <AccordionItem value="postprocessing" className="border-none">
              <AccordionTrigger className="py-2 px-2 hover:no-underline hover:bg-accent rounded-md group-data-[collapsible=icon]:hidden">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Post Processing</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-1 pb-3 space-y-4">
                {/* Bloom */}
                <div className="space-y-3">
                  <SwitchControl
                    label="Bloom"
                    checked={store.bloomEnabled}
                    onChange={(v) => set('bloomEnabled', v)}
                  />
                  {store.bloomEnabled && (
                    <div className="pl-0 space-y-3">
                      <SliderControl
                        label="Intensity"
                        value={store.bloomIntensity}
                        min={0}
                        max={2}
                        step={0.1}
                        onChange={(v) => set('bloomIntensity', v)}
                      />
                      <SliderControl
                        label="Threshold"
                        value={store.bloomThreshold}
                        min={0}
                        max={1}
                        step={0.05}
                        onChange={(v) => set('bloomThreshold', v)}
                      />
                      <SliderControl
                        label="Radius"
                        value={store.bloomRadius}
                        min={0}
                        max={1}
                        step={0.1}
                        onChange={(v) => set('bloomRadius', v)}
                      />
                    </div>
                  )}
                </div>
                
                <Separator />
                
                {/* Depth of Field */}
                <div className="space-y-3">
                  <SwitchControl
                    label="Depth of Field"
                    checked={store.dofEnabled}
                    onChange={(v) => set('dofEnabled', v)}
                  />
                  {store.dofEnabled && (
                    <div className="pl-0 space-y-3">
                      <SliderControl
                        label="Focus Distance"
                        value={store.focusDistance}
                        min={0}
                        max={10}
                        step={0.5}
                        onChange={(v) => set('focusDistance', v)}
                      />
                      <SliderControl
                        label="Focal Length"
                        value={store.focalLength}
                        min={0}
                        max={10}
                        step={0.5}
                        onChange={(v) => set('focalLength', v)}
                      />
                      <SliderControl
                        label="Bokeh Scale"
                        value={store.bokehScale}
                        min={0}
                        max={10}
                        step={0.5}
                        onChange={(v) => set('bokehScale', v)}
                      />
                    </div>
                  )}
                </div>
                
                <Separator />
                
                {/* Vignette */}
                <div className="space-y-3">
                  <SwitchControl
                    label="Vignette"
                    checked={store.vignetteEnabled}
                    onChange={(v) => set('vignetteEnabled', v)}
                  />
                  {store.vignetteEnabled && (
                    <div className="pl-0 space-y-3">
                      <SliderControl
                        label="Offset"
                        value={store.vignetteOffset}
                        min={0}
                        max={1}
                        step={0.1}
                        onChange={(v) => set('vignetteOffset', v)}
                      />
                      <SliderControl
                        label="Darkness"
                        value={store.vignetteDarkness}
                        min={0}
                        max={1}
                        step={0.1}
                        onChange={(v) => set('vignetteDarkness', v)}
                      />
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </SidebarContent>
      </Sidebar>
      
      {/* Floating trigger button when sidebar is closed */}
      <div className="fixed top-4 right-4 z-50">
        <SidebarTrigger className="bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background/90 border">
          <PanelRight className="h-4 w-4" />
        </SidebarTrigger>
      </div>
    </SidebarProvider>
  )
}
