import type { Store } from '~~/types'

export const STORE_INFO: Store = {
  id: 'arima-store',
  name: 'Arima Store',
  email: 'halo@arimastore.com',
  branches: [
    {
      id: 'kendari-main',
      name: 'Arima Store Kendari',
      address: 'Asrama Idola Kamar 14, Lorong Sikato, Jln. Lumba-Lumba, Kambu, Kendari, Sulawesi Tenggara',
      phone: '+62 812-3456-7890',
      whatsapp: '6281234567890',
      isMain: true,
      coordinates: {
        latitude: -3.9778,
        longitude: 122.5159
      },
      operatingHours: [
        { day: 'Monday', open: '09:00', close: '21:00', isClosed: false },
        { day: 'Tuesday', open: '09:00', close: '21:00', isClosed: false },
        { day: 'Wednesday', open: '09:00', close: '21:00', isClosed: false },
        { day: 'Thursday', open: '09:00', close: '21:00', isClosed: false },
        { day: 'Friday', open: '09:00', close: '21:00', isClosed: false },
        { day: 'Saturday', open: '09:00', close: '22:00', isClosed: false },
        { day: 'Sunday', open: '10:00', close: '20:00', isClosed: false }
      ]
    },
  ],
  socials: [
    {
      platform: 'Instagram',
      url: 'https://instagram.com/arimastore',
      username: '@arimastore'
    },
    {
      platform: 'TikTok',
      url: 'https://tiktok.com/@arimastore',
      username: '@arimastore'
    },
    {
      platform: 'WhatsApp',
      url: 'https://wa.me/6281234567890',
      username: '+62 812-3456-7890'
    },
    {
      platform: 'Facebook',
      url: 'https://facebook.com/arimastore',
      username: 'Arima Store Kendari'
    }
  ]
}
