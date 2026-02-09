export const HERO_CONTENT = {
  title: [
    "Pusat Jual Beli",
    "Gadget Premium",
    "Kualitas Terbaik",
    "Harga Terjangkau"
  ],
  subtitle: "Solusi terpercaya untuk kebutuhan gadget Anda di Kendari sejak 2024. Kami menyediakan iPhone, MacBook, dan iPad bekas berkualitas dengan garansi dan layanan purna jual terbaik.",
  cta: "Hubungi Kami via WhatsApp",
  ctaLink: "https://wa.me/6281234567890", // Ganti dengan nomor WA yang sesuai
  stats: [
    { label: "Unit Terjual", value: 200, suffix: "+" },
    { label: "Pelanggan Puas", value: 180, suffix: "+" },
    { label: "Garansi Hari", value: 30, suffix: "" },
  ]
}

export const BERANDA_NAV = {
  title: "Arima Store",
  description: "Destinasi terpercaya untuk gadget premium berkualitas di Kendari dengan layanan antar jemput gratis dan garansi resmi.",
  href: "/",
  sections: [
    {
      label: "Kenapa Kami",
      href: "/#features",
      description: "Temukan keunggulan layanan kami: COD & antar jemput gratis, garansi resmi toko, terima jual & tukar tambah, serta quality control ketat."
    },
    {
      label: "Produk Unggulan",
      href: "/#products",
      description: "Jelajahi koleksi iPhone, MacBook, iPad, dan gadget premium pilihan dengan kondisi terbaik dan harga kompetitif."
    },
    {
      label: "FAQ",
      href: "/#faq",
      description: "Pertanyaan yang sering ditanyakan seputar COD, garansi, tukar tambah, kelengkapan produk, dan layanan pengiriman."
    }
  ]
}

export const FEATURES_CONTENT = [
  {
    title: "COD & Antar Jemput",
    description: "Layanan gratis antar jemput untuk area Kendari dan sekitarnya. Transaksi aman dan nyaman di tempat Anda.",
    icon: "map-pin",
    className: "md:col-span-2",
    background: "bg-blue-100 dark:bg-blue-900/20"
  },
  {
    title: "Garansi Resmi Toko",
    description: "Setiap unit yang kami jual dilengkapi dengan garansi toko hingga 30 hari untuk ketenangan pikiran Anda.",
    icon: "shield-check",
    className: "md:col-span-1",
    background: "bg-green-100 dark:bg-green-900/20"
  },
  {
    title: "Terima Jual & Tukar Tambah",
    description: "Punya gadget lama? Kami terima jual atau tukar tambah dengan harga bersaing. Proses cepat dan transparan.",
    icon: "arrow-right-left",
    className: "md:col-span-1",
    background: "bg-purple-100 dark:bg-purple-900/20"
  },
  {
    title: "Kualitas Terjamin",
    description: "Semua unit telah melewati proses Quality Control (QC) ketat untuk memastikan fungsi dan kondisi fisik terbaik.",
    icon: "check-circle",
    className: "md:col-span-2",
    background: "bg-orange-100 dark:bg-orange-900/20"
  }
]

export const FAQ_CONTENT = [
  {
    value: "item-1",
    question: "Apakah bisa COD di luar Kendari?",
    answer: "Untuk saat ini layanan COD gratis kami fokuskan di area kota Kendari. Namun untuk area Sulawesi Tenggara lainnya, kami bisa membantu pengiriman melalui travel atau ekspedisi terpercaya."
  },
  {
    value: "item-2",
    question: "Bagaimana sistem garansinya?",
    answer: "Kami memberikan garansi toko selama 30 hari meliputi kerusakan fungsi (bukan human error seperti jatuh atau terkena air). Jika ada kendala, unit bisa ditukar atau diservis gratis."
  },
  {
    value: "item-3",
    question: "Apakah menerima tukar tambah?",
    answer: "Ya, kami menerima tukar tambah (trade-in) untuk iPhone, iPad, dan MacBook. Silakan bawa unit lama Anda ke toko atau kirim foto detail via WhatsApp untuk estimasi harga."
  },
  {
    value: "item-4",
    question: "Apa saja kelengkapan unit yang dijual?",
    answer: "Sebagian besar unit kami fullset (lengkap dus dan aksesoris). Namun ada juga unit 'batangan' (hanya unit dan charger) dengan harga yang lebih hemat. Keterangan kelengkapan selalu kami infokan di deskripsi produk."
  }
]

export const FOOTER_CONTENT = {
  about: {
    title: "Tentang Arima Store",
    description: "Destinasi utama gadget bekas berkualitas di Kendari. Kami menyediakan iPhone, MacBook, dan iPad dengan garansi serta layanan purna jual yang terpercaya."
  },
  links: [
    { label: "Beranda", href: "/" },
    { label: "Koleksi Produk", href: "/#products" },
    { label: "Tentang Kami", href: "/about" },
    { label: "Kontak", href: "https://wa.me/6281234567890" }
  ],
  socials: [
    { label: "Instagram", icon: "instagram", href: "https://instagram.com/arimastore" },
    { label: "TikTok", icon: "music-2", href: "https://tiktok.com/@arimastore" },
    { label: "WhatsApp", icon: "message-circle", href: "https://wa.me/6281234567890" }
  ],
  contact: {
    address: "Asrama Idola Kamar 14, Lorong Sikato, Jln. Lumba-Lumba, Kambu, Kendari, Sulawesi Tenggara",
    phone: "+62 812-3456-7890",
    email: "halo@arimastore.com"
  },
  copyright: "© 2024-2026 Arima Store. All rights reserved."
}
