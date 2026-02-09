export interface Service {
  id: string
  name: string
  slug: string
  description: string
  priceRange: {
    min: number
    max: number
  }
  icon: string
  duration: string
  features: string[]
  isAvailable: boolean
}
