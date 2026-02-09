export interface Store {
  id: string
  name: string
  branches: Branch[]
  email: string
  socials: SocialMedia[]
}

export interface Branch {
  id: string
  name: string
  address: string
  phone: string
  whatsapp: string
  isMain: boolean
  operatingHours: OperatingHours[]
  coordinates: {
    latitude: number
    longitude: number
  }
}

export interface OperatingHours {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
  open: string
  close: string
  isClosed: boolean
}

export interface SocialMedia {
  platform: 'Instagram' | 'TikTok' | 'Facebook' | 'Twitter' | 'WhatsApp'
  url: string
  username: string
}
