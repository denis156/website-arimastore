import type { Service } from '~~/types'

export const SERVICES: Service[] = [
  {
    id: 'trade-in',
    name: 'Trade-In / Tukar Tambah',
    slug: 'trade-in',
    description: 'Tukar gadget lama Anda dengan yang lebih baru. Kami menerima iPhone, MacBook, iPad, dan Android flagship. Proses cepat, harga fair, dan transparan.',
    priceRange: {
      min: 0,
      max: 0
    },
    icon: 'arrow-right-left',
    duration: '30 menit',
    features: [
      'Penilaian gratis dan transparan',
      'Harga kompetitif sesuai kondisi',
      'Proses cepat hanya 30 menit',
      'Bisa langsung tukar tambah',
      'Data lama dijamin aman dihapus'
    ],
    isAvailable: true
  },
  {
    id: 'repair',
    name: 'Service & Repair',
    slug: 'repair',
    description: 'Layanan perbaikan untuk iPhone, iPad, dan MacBook. Teknisi berpengalaman dengan spare part original. Garansi service 30 hari.',
    priceRange: {
      min: 150000,
      max: 5000000
    },
    icon: 'wrench',
    duration: '1-3 hari kerja',
    features: [
      'Teknisi bersertifikat',
      'Spare part original',
      'Garansi service 30 hari',
      'Free konsultasi & diagnosa',
      'Estimasi biaya transparan'
    ],
    isAvailable: true
  },
  {
    id: 'cleaning',
    name: 'Deep Cleaning',
    slug: 'cleaning',
    description: 'Bersihkan gadget Anda secara menyeluruh dari debu dan kotoran. Membuat performa lebih optimal dan awet.',
    priceRange: {
      min: 50000,
      max: 200000
    },
    icon: 'sparkles',
    duration: '1-2 jam',
    features: [
      'Pembersihan menyeluruh luar dalam',
      'Cooling system optimization',
      'Perawatan port & speaker',
      'Pengecekan kondisi battery',
      'Hasil dijamin bersih maksimal'
    ],
    isAvailable: true
  },
  {
    id: 'upgrade',
    name: 'Upgrade Hardware',
    slug: 'upgrade',
    description: 'Tingkatkan performa gadget dengan upgrade RAM atau SSD. Cocok untuk MacBook yang terasa lemot.',
    priceRange: {
      min: 500000,
      max: 8000000
    },
    icon: 'arrow-up-circle',
    duration: '2-5 hari kerja',
    features: [
      'Upgrade RAM & SSD',
      'Komponen berkualitas tinggi',
      'Garansi komponen & instalasi',
      'Konsultasi kebutuhan gratis',
      'Performa meningkat signifikan'
    ],
    isAvailable: true
  },
  {
    id: 'consultation',
    name: 'Konsultasi Gadget',
    slug: 'consultation',
    description: 'Butuh saran gadget yang cocok? Tim kami siap membantu rekomendasi sesuai budget dan kebutuhan Anda.',
    priceRange: {
      min: 0,
      max: 0
    },
    icon: 'message-circle',
    duration: '15-30 menit',
    features: [
      'Konsultasi gratis via WhatsApp',
      'Rekomendasi sesuai budget',
      'Penjelasan detail spesifikasi',
      'Perbandingan produk',
      'Tips memilih gadget second'
    ],
    isAvailable: true
  },
  {
    id: 'data-transfer',
    name: 'Transfer Data',
    slug: 'data-transfer',
    description: 'Pindahkan semua data dari gadget lama ke gadget baru dengan aman dan cepat. Foto, kontak, aplikasi semua bisa dipindahkan.',
    priceRange: {
      min: 100000,
      max: 300000
    },
    icon: 'hard-drive',
    duration: '1-3 jam',
    features: [
      'Transfer semua jenis data',
      'Dijamin aman & privat',
      'Backup data sebelum transfer',
      'Setup aplikasi di gadget baru',
      'Penghapusan data lama jika perlu'
    ],
    isAvailable: true
  }
]
