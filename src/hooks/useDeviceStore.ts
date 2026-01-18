import { create } from 'zustand'
import type { DeviceInstance, DeviceType } from '@/types/device'

interface DeviceStore {
  devices: DeviceInstance[]
  addDevice: (imageUrl: string, imageName: string, type: DeviceType) => void
  removeDevice: (id: string) => void
  clearDevices: () => void
  shuffleDevices: () => void
}

const generateId = () => `device-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export const useDeviceStore = create<DeviceStore>((set) => ({
  devices: [],
  
  addDevice: (imageUrl, imageName, type) => {
    set((state) => ({
      devices: [
        ...state.devices,
        {
          id: generateId(),
          type,
          imageUrl,
          imageName,
        },
      ],
    }))
  },
  
  removeDevice: (id) => {
    set((state) => ({
      devices: state.devices.filter((d) => d.id !== id),
    }))
  },
  
  clearDevices: () => {
    set({ devices: [] })
  },
  
  shuffleDevices: () => {
    set((state) => ({
      devices: shuffleArray(state.devices),
    }))
  },
}))
