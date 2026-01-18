import { useMemo } from 'react'
import { DeviceFrame, type DeviceAppearance } from './DeviceFrame'
import { useDeviceStore } from '@/hooks/useDeviceStore'
import { DEVICE_CONFIGS, DEVICE_SCALE_FACTORS, type DeviceType, type DeviceInstance } from '@/types/device'

interface DeviceGridProps {
  spacing?: number
  rowStagger?: number
  gridRotation?: number
  maxRowWidth?: number
  appearance?: DeviceAppearance
}

// Calculate 3D dimensions for a device type (must match DeviceFrame calculations)
const getDeviceDimensions = (deviceType: DeviceType): { width: number; height: number } => {
  const config = DEVICE_CONFIGS[deviceType]
  const scaleFactor = DEVICE_SCALE_FACTORS[deviceType]
  const baseScale = 0.003 * scaleFactor
  
  return {
    width: config.width * baseScale,
    height: config.height * baseScale,
  }
}

// Calculate positions with consistent padding between devices
// Break rows when accumulated width exceeds maxRowWidth
const calculateGridPositions = (
  devices: DeviceInstance[],
  padding: number,
  rowStagger: number,
  maxRowWidth: number
): [number, number, number][] => {
  if (devices.length === 0) return []
  
  const positions: [number, number, number][] = []
  
  // Group devices into rows based on maxRowWidth
  const rows: DeviceInstance[][] = []
  let currentRow: DeviceInstance[] = []
  let currentRowWidth = 0
  
  for (const device of devices) {
    const deviceWidth = getDeviceDimensions(device.type).width
    const widthWithPadding = currentRow.length > 0 ? deviceWidth + padding : deviceWidth
    
    // Check if adding this device would exceed maxRowWidth
    if (currentRow.length > 0 && currentRowWidth + widthWithPadding > maxRowWidth) {
      // Start a new row
      rows.push(currentRow)
      currentRow = [device]
      currentRowWidth = deviceWidth
    } else {
      // Add to current row
      currentRow.push(device)
      currentRowWidth += widthWithPadding
    }
  }
  
  // Don't forget the last row
  if (currentRow.length > 0) {
    rows.push(currentRow)
  }
  
  // Calculate row heights (max height in each row)
  const rowHeights = rows.map(row => 
    Math.max(...row.map(d => getDeviceDimensions(d.type).height))
  )
  
  // Calculate average device width for stagger calculation
  const allWidths = devices.map(d => getDeviceDimensions(d.type).width)
  const avgWidth = allWidths.reduce((sum, w) => sum + w, 0) / allWidths.length
  
  // Calculate cumulative Y positions for each row
  let currentY = 0
  const rowYPositions: number[] = []
  for (let i = 0; i < rows.length; i++) {
    if (i === 0) {
      rowYPositions.push(0)
    } else {
      // Move down by half of previous row height + padding + half of current row height
      currentY -= (rowHeights[i - 1] / 2) + padding + (rowHeights[i] / 2)
      rowYPositions.push(currentY)
    }
  }
  
  // Calculate positions for each device
  for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
    const row = rows[rowIndex]
    const rowY = rowYPositions[rowIndex]
    
    // Calculate total width of this row (including padding between devices)
    const rowWidths = row.map(d => getDeviceDimensions(d.type).width)
    const totalRowWidth = rowWidths.reduce((sum, w) => sum + w, 0) + (row.length - 1) * padding
    
    // Start X position (center the row)
    let currentX = -totalRowWidth / 2
    
    // Stagger odd rows for checkerboard effect (based on average device width)
    const staggerOffset = (rowIndex % 2) * avgWidth * rowStagger
    
    for (let colIndex = 0; colIndex < row.length; colIndex++) {
      const deviceWidth = rowWidths[colIndex]
      
      // Position at center of this device's space
      const x = currentX + deviceWidth / 2 + staggerOffset
      const y = rowY
      const z = rowIndex * -0.05 // Slight depth variation
      
      positions.push([x, y, z])
      
      // Move X for next device
      currentX += deviceWidth + padding
    }
  }
  
  return positions
}

export const DeviceGrid = ({
  spacing = 0.3,
  rowStagger = 0,
  gridRotation = -45,
  maxRowWidth = 8,
  appearance,
}: DeviceGridProps) => {
  const devices = useDeviceStore((state) => state.devices)
  
  // Calculate positions based on actual device sizes and maxRowWidth
  const positions = useMemo(
    () => calculateGridPositions(devices, spacing, rowStagger, maxRowWidth),
    [devices, spacing, rowStagger, maxRowWidth]
  )
  
  // Convert rotation from degrees to radians
  const rotationRad = (gridRotation * Math.PI) / 180
  
  return (
    <group rotation={[0, 0, rotationRad]}>
      {devices.map((device, index) => (
        <DeviceFrame
          key={device.id}
          imageUrl={device.imageUrl}
          deviceType={device.type}
          position={positions[index] || [0, 0, 0]}
          appearance={appearance}
        />
      ))}
    </group>
  )
}
