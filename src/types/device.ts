export type DeviceType = 'mobile' | 'tablet' | 'desktop'

export interface DeviceConfig {
  type: DeviceType
  width: number
  height: number
  label: string
}

export interface DeviceInstance {
  id: string
  type: DeviceType
  imageUrl: string
  imageName: string
}

export const DEVICE_CONFIGS: Record<DeviceType, DeviceConfig> = {
  mobile: {
    type: 'mobile',
    width: 375,
    height: 812,
    label: 'Mobile (375×812)',
  },
  tablet: {
    type: 'tablet',
    width: 768,
    height: 1024,
    label: 'Tablet (768×1024)',
  },
  desktop: {
    type: 'desktop',
    width: 1440,
    height: 900,
    label: 'Desktop (1440×900)',
  },
}

// 3D scale factors - normalize all devices to the same HEIGHT while maintaining aspect ratio
// Reference: mobile height (812px) at scale 1.0
// Formula: scaleFactor = mobileHeight / deviceHeight
export const DEVICE_SCALE_FACTORS: Record<DeviceType, number> = {
  mobile: 1,        // 812 / 812 = 1.0
  tablet: 0.793,    // 812 / 1024 = 0.793 (same height, wider)
  desktop: 0.902,   // 812 / 900 = 0.902 (same height, much wider)
}
