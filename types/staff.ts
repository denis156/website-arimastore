export interface Staff {
  id: string
  name: string
  role: 'Owner' | 'Manager' | 'Sales' | 'CS'
  photo: string
  whatsapp: string
  isOnline: boolean
  description?: string
}
