import type {
  NavItem,
  PillFeature,
  AudienceTab,
  BentoFeature,
  PersonaFeature,
  Testimonial,
  PricingPlan,
  FaqItem,
  HowItWorksStep,
  BlogPost,
  FooterLinkGroup,
  SiteMetadata,
} from '../types/landing';

export const siteMetadata: SiteMetadata = {
  name: 'Monic',
  tagline: 'Aplikasi Pencatat Keuangan, Anggaran & Aset Harian',
  description:
    'Catat pengeluaran dan pemasukan dalam hitungan detik, pantau total saldo Bank, E-Wallet, dan Tunai, serta atur pengingat batas anggaran otomatis bersama Monic.',
  year: 2026,
};

export const navItems: NavItem[] = [
  { label: 'Fitur', href: '/#features' },
  { label: 'Tentang', href: '/#about' },
  { label: 'Cara Kerja', href: '/#how-it-works' },
  // { label: 'Artikel', href: '/#blog' }, // Dikomentari sementara sampai artikel tersedia
  // { label: 'Harga', href: '/#pricing' }, // Dikomentari: Monic 100% gratis
  { label: 'FAQ', href: '/#faq' },
  { label: 'Unduh', href: '/#download' },
];

export const pillFeatures: PillFeature[] = [
  { id: 'discovery', title: 'Catat Transaksi Cepat', icon: 'discovery' },
  { id: 'impact', title: 'Multi-Akun & E-Wallet', icon: 'activity' },
  { id: 'budget', title: 'Kontrol Sisa Anggaran', icon: 'wallet' },
  { id: 'safety', title: 'Pengingat Batas 80% & 100%', icon: 'shield-alert' },
  { id: 'gems', title: 'Wawasan & Grafik', icon: 'sparkles' },
  { id: 'maps', title: 'Tema Gelap & 6 Warna', icon: 'map' },
];

export const audienceTabs: AudienceTab[] = [
  { id: 'students', label: 'Mahasiswa & Anak Kos' },
  { id: 'workers', label: 'Pekerja Kantoran' },
  { id: 'freelancers', label: 'Freelancer' },
  { id: 'families', label: 'Keluarga Muda' },
  { id: 'sme', label: 'Pebisnis Kecil' },
];

export const personaFeatures: Record<string, PersonaFeature> = {
  solo: {
    id: 'solo',
    name: 'Pencatat Harian',
    description:
      'Catat kopi pagi, makan siang, hingga bensin dalam hitungan detik lewat keypad nominal cepat dan kategori siap pakai.',
    quote:
      'Tidak ada lagi uang keluar yang terlewat—semua transaksi tercatat rapi lengkap dengan sumber dana dan catatan.',
    statValue: '3 dtk',
    statLabel: 'Rata-rata Catat Transaksi',
    image: encodeURI('/image/phone-miring-kanan/iMockup - iPhone 15 Pro Max (39).webp'),
    imageAlt: 'Tampilan layar Tambah Transaksi Monic dengan keypad nominal cepat',
    highlights: [
      'Keypad nominal cepat untuk pengeluaran & pemasukan',
      'Pilih tanggal, waktu, kategori, dan sumber dana sekali sentuh',
      'Ubah, salin, atau bagikan detail transaksi kapan saja',
    ],
  },
  nomads: {
    id: 'nomads',
    name: 'Multi-Dompet',
    description:
      'Satukan saldo dari BCA, Mandiri, GoPay, hingga uang Tunai ke dalam satu Total Saldo Gabungan yang mudah dipantau.',
    quote:
      'Lihat pertumbuhan aset bulan ini dalam sekejap, atau sembunyikan nominal saldo saat berada di tempat umum.',
    statValue: '4+ Akun',
    statLabel: 'Bank, E-Wallet & Tunai',
    image: encodeURI('/image/phone-miring-kir/iMockup - iPhone 15 Pro Max (33).webp'),
    imageAlt: 'Tampilan layar Akun dan Aset Monic dengan Total Saldo Gabungan',
    highlights: [
      'Total Saldo Gabungan dari Bank, E-Wallet, dan Tunai',
      'Indikator persentase pertumbuhan aset bulanan',
      'Mode privasi ikon mata untuk menyembunyikan nominal saldo',
    ],
  },
  family: {
    id: 'family',
    name: 'Pengatur Anggaran',
    description:
      'Tentukan batas anggaran per kategori seperti Belanja, Makanan & Minuman, Tagihan, dan Transportasi sesuai kebutuhan Anda.',
    quote:
      'Aktifkan pengingat otomatis di 80% dan 100% agar pengeluaran tetap terkendali sebelum akhir bulan.',
    statValue: '80% / 100%',
    statLabel: 'Pengingat Batas Otomatis',
    image: encodeURI('/image/phone-miring-kanan/iMockup - iPhone 15 Pro Max (45).webp'),
    imageAlt: 'Tampilan layar Pengaturan Notifikasi Anggaran Monic',
    highlights: [
      'Notifikasi otomatis saat anggaran mencapai 80% dan 100%',
      'Atur pengingat terpisah per kategori pengeluaran',
      'Pantau sisa anggaran & smart tip mingguan di Beranda',
    ],
  },
  privacy: {
    id: 'privacy',
    name: 'Tampilan Personal',
    description:
      'Sesuaikan Monic dengan gaya Anda: pilih tema Terang, Gelap, atau Ikuti Sistem, lengkap dengan 6 warna aksen pilihan.',
    quote:
      'Atur bahasa, mata uang Rupiah (IDR), dan kategori kustom tanpa biaya tambahan sama sekali.',
    statValue: '6 Warna',
    statLabel: 'Aksen & Tema Kustom',
    image: encodeURI('/image/phone-miring-kir/iMockup - iPhone 15 Pro Max (36).webp'),
    imageAlt: 'Tampilan layar Pengaturan Tema dan 6 Warna Aksen Monic',
    highlights: [
      'Mode Terang, Gelap, atau otomatis Ikuti Sistem',
      '6 warna aksen: Biru, Zamrud, Violet, Koral, Toska, dan Amber',
      'Kelola kategori dan preferensi bahasa & mata uang secara bebas',
    ],
  },
};

export const bentoFeatures: BentoFeature[] = [
  {
    id: 'ai-planner',
    tag: 'Sisa Anggaran & Smart Tip',
    title: 'Pantau Batas Pengeluaran Secara Real-Time',
    description:
      'Lihat persentase anggaran yang terpakai beserta tips cerdas otomatis saat pengeluaran mulai meningkat.',
    badge: '55% Terpakai',
    variant: 'large',
  },
  {
    id: 'safety-alerts',
    tag: 'Notifikasi Anggaran',
    title: 'Pengingat Otomatis di 80% & 100%',
    description:
      'Dapatkan notifikasi tepat waktu saat kategori Makanan, Belanja, atau Transportasi mendekati batas.',
    badge: 'Pengingat Aktif',
    variant: 'card',
  },
  {
    id: 'budget-mgmt',
    tag: 'Akun & Aset Terpadu',
    title: 'Gabungkan Bank, E-Wallet & Tunai',
    description:
      'Kelola saldo BCA, Mandiri, GoPay, dan Tunai dalam satu layar dengan mode privasi sembunyikan saldo.',
    badge: 'Multi-Aset',
    variant: 'card',
  },
  {
    id: 'emergency-hub',
    tag: 'Wawasan & Statistik',
    title: 'Distribusi Pengeluaran yang Jelas',
    description:
      'Pahami ke mana uang Anda mengalir lewat grafik donat interaktif, sisa anggaran, dan tingkat tabungan.',
    badge: 'Grafik Bulanan',
    variant: 'card',
  },
];

export const travelerPhotos = [
  {
    id: '1',
    name: 'Raka Pratama',
    role: 'Product Designer',
    location: 'Jakarta',
    quote: 'Akhirnya bisa lihat gabungan saldo BCA, Mandiri, dan GoPay di satu layar tanpa ribet.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    id: '2',
    name: 'Nadia Putri',
    role: 'Freelance Illustrator',
    location: 'Bandung',
    quote: 'Pengingat 80% untuk kategori Makanan & Minuman bikin uang jajan jauh lebih terkontrol.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    id: '3',
    name: 'Dimas & Ayu',
    role: 'Keluarga Muda',
    location: 'Surabaya',
    quote: 'Grafik distribusi transaksi sangat membantu memantau pos Belanja dan Tagihan rumah tangga.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    id: '4',
    name: 'Bagas Wijaya',
    role: 'Mahasiswa',
    location: 'Yogyakarta',
    quote: 'Inputnya cepat banget dan tampilannya bersih. Ditambah lagi semuanya gratis!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Raka Pratama',
    handle: 'Product Designer',
    role: 'Product Designer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    title: 'Bersih & Cepat',
    content:
      'Mencatat kopi atau makan siang cuma butuh beberapa detik. Keypad nominalnya responsif dan langsung terhubung ke sumber dana GoPay atau bank.',
    rating: 5,
    date: '12 Nov 2026',
  },
  {
    id: 'rev-2',
    name: 'Nadia Putri',
    handle: 'Freelancer',
    role: 'Freelancer',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
    title: 'Pengingat Sangat Membantu',
    content:
      'Fitur notifikasi 80% dan 100% di kategori Makanan & Minuman beneran ngerem pengeluaran impulsif saya tiap akhir bulan.',
    rating: 5,
    date: '18 Nov 2026',
  },
  {
    id: 'rev-3',
    name: 'Bagas Wijaya',
    handle: 'Mahasiswa',
    role: 'Mahasiswa',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80',
    title: 'Gratis Tanpa Ribet',
    content:
      'Ringan, akurat, dan tidak ada fitur penting yang dikunci paywall. Cocok banget buat anak kos.',
    rating: 5,
    date: '20 Nov 2026',
  },
  {
    id: 'rev-4',
    name: 'Kevin H.',
    handle: 'Software Engineer',
    role: 'Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=120&q=80',
    title: 'Multi-Aset Rapi',
    content:
      'Total Saldo Gabungan dari BCA, Mandiri, GoPay, dan Tunai langsung kelihatan. Ada tombol sembunyikan saldo juga kalau lagi di tempat ramai.',
    rating: 5,
    date: '22 Nov 2026',
  },
  {
    id: 'rev-5',
    name: 'Sinta & Arif',
    handle: 'Keluarga Muda',
    role: 'Keluarga Muda',
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=120&q=80',
    title: 'Wawasan Bulanan Jelas',
    content:
      'Donut chart distribusi transaksi langsung nunjukin pos mana yang paling boros. Bulan ini kami bisa naikin tingkat tabungan dengan mudah.',
    rating: 5,
    date: '24 Nov 2026',
  },
  {
    id: 'rev-6',
    name: 'Fajar Nugroho',
    handle: 'Pekerja Kantoran',
    role: 'Pekerja Kantoran',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    title: 'Detail Transaksi Lengkap',
    content:
      'Setiap transaksi bisa dikasih catatan, disalin, dibagikan, atau diubah kapan saja. Sangat praktis untuk klaim reimburse kantor.',
    rating: 5,
    date: '25 Nov 2026',
  },
  {
    id: 'rev-7',
    name: 'Clara S.',
    handle: 'Content Creator',
    role: 'Content Creator',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    title: 'Bisa Ganti Warna Aksen',
    content:
      'Suka banget sama pilihan tema gelap dan 6 warna aksennya—dari Biru sampai Zamrud dan Violet.',
    rating: 5,
    date: '27 Nov 2026',
  },
  {
    id: 'rev-8',
    name: 'Hendra K.',
    handle: 'Pemilik Usaha Kecil',
    role: 'Pemilik Usaha Kecil',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    title: 'Anggaran Lebih Terjaga',
    content:
      'Tip mingguan di beranda selalu ngingetin kalau pengeluaran makan mulai naik dibanding minggu sebelumnya.',
    rating: 5,
    date: '28 Nov 2026',
  },
  {
    id: 'rev-9',
    name: 'Dina M.',
    handle: 'UI/UX Researcher',
    role: 'UI/UX Researcher',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
    title: 'Navigasi Intuitif',
    content:
      'Lima tab utama (Beranda, Transaksi, Aset, Wawasan, Pengaturan) bikin semua fitur gampang ditemukan tanpa bingung.',
    rating: 5,
    date: '29 Nov 2026',
  },
];

// Data pricing lama tetap dipertahankan (tidak dihapus) untuk referensi jika dibutuhkan nanti
export const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Essential tools for casual explorers.',
    monthlyPrice: 0,
    annualPrice: 0,
    popular: false,
    features: [
      'Unlimited Destination Search.',
      'Basic AI Itinerary (up to 3 days).',
      'Local Gems & Food Recommendations.',
      'Basic Live Impact Tracking',
      'Standard Weather Alerts.',
    ],
    ctaText: 'Get Started',
    ctaVariant: 'outline',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Built for frequent travelers.',
    monthlyPrice: 9.99,
    annualPrice: 8.49,
    popular: true,
    features: [
      'Everything in Basic.',
      'Extended AI Itinerary (Full trip duration).',
      'Offline Maps & Guides.',
      'Real-time Price Drop Alerts (Flights & Hotels).',
      'Ad-free Experience.',
    ],
    ctaText: 'Get Started',
    ctaVariant: 'primary',
  },
  {
    id: 'elite',
    name: 'Elite',
    description: 'Ultimate global power.',
    monthlyPrice: 19.99,
    annualPrice: 16.99,
    popular: false,
    features: [
      'Everything in Pro.',
      'Multi-user Collaboration',
      '24/7 Premium Human Concierge.',
      'Exclusive Hidden Gem Access (Invite only).',
      'Unlimited Trip Journal Storage (Cloud Backup).',
    ],
    ctaText: 'Get Started',
    ctaVariant: 'outline',
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah Monic benar-benar gratis digunakan?',
    answer:
      'Ya, Monic 100% gratis tanpa biaya langganan bulanan. Seluruh fitur pencatatan transaksi, multi-akun, statistik grafik donat, pengingat anggaran, hingga kustomisasi tema dapat langsung Anda nikmati.',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    question: 'Akun atau sumber dana apa saja yang bisa dicatat di Monic?',
    answer:
      'Anda dapat menambahkan berbagai akun Bank (seperti BCA, Mandiri), E-Wallet (seperti GoPay), maupun uang Tunai, lalu melihat Total Saldo Gabungan secara otomatis.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana cara kerja pengingat batas anggaran?',
    answer:
      'Di menu Pengaturan Notifikasi, Anda dapat mengaktifkan pengingat per kategori (Belanja, Makanan & Minuman, Tagihan & Utilitas, Transportasi) pada ambang batas 80% dan 100%.',
  },
  {
    id: 'faq-4',
    question: 'Bisakah saya menyembunyikan saldo saat membuka aplikasi di tempat umum?',
    answer:
      'Bisa. Pada kartu Total Saldo di Beranda maupun halaman Akun, tersedia ikon mata untuk menyembunyikan atau menampilkan nominal saldo secara instan.',
  },
  {
    id: 'faq-5',
    question: 'Apakah kategori dan tampilan aplikasinya bisa disesuaikan?',
    answer:
      'Tentu. Anda dapat mengelola kategori transaksi sendiri serta memilih mode Terang, Gelap, atau Ikuti Sistem bersama 6 pilihan warna aksen (Biru, Zamrud, Violet, Koral, Toska, Amber).',
  },
  {
    id: 'faq-6',
    question: 'Apa saja yang bisa dilakukan di halaman Detail Transaksi?',
    answer:
      'Anda dapat melihat tanggal & waktu, kategori, sumber dana, serta catatan transaksi, lalu langsung melakukan aksi Ubah, Salin, Bagikan, atau Hapus.',
  },
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: 1,
    title: 'Tambahkan Akun & Saldo',
    badge: '1. Tambah Akun & Saldo',
    description:
      'Masukkan akun Bank, E-Wallet, atau Tunai Anda untuk melihat total saldo gabungan secara menyeluruh.',
    details: ['Dukung BCA, Mandiri, GoPay & Tunai', 'Mode privasi sembunyikan saldo', 'Pantau pertumbuhan aset bulanan'],
  },
  {
    number: 2,
    title: 'Catat Transaksi Sekejap',
    badge: '2. Catat Transaksi',
    description:
      'Tekan tombol + untuk mencatat pengeluaran atau pemasukan lengkap dengan kategori dan sumber dana.',
    details: ['Keypad nominal cepat', 'Ubah, salin & bagikan detail', 'Catatan transaksi fleksibel'],
  },
  {
    number: 3,
    title: 'Pantau Wawasan & Batas',
    badge: '3. Pantau Wawasan',
    description:
      'Lihat distribusi pengeluaran lewat grafik donat dan atur pengingat otomatis di 80% serta 100% untuk tiap kategori.',
    details: ['Grafik donat distribusi transaksi', 'Pengingat anggaran per kategori', 'Ringkasan sisa anggaran & tingkat tabungan'],
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'post-1',
    category: 'Anggaran',
    title: 'Cara Mengatur Pos Pengeluaran Bulanan dengan Aturan 80/20',
    date: '22 Nov 2026',
    readTime: '4 Menit baca',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    href: '#',
  },
  {
    id: 'post-2',
    category: 'Tips Hemat',
    title: 'Kebiasaan Kecil Mencatat Pengeluaran Harian yang Bikin Tabungan Naik',
    date: '25 Nov 2026',
    readTime: '5 Menit baca',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80',
    href: '#',
  },
  {
    id: 'post-3',
    category: 'Panduan Monic',
    title: 'Memaksimalkan Pengingat Batas 80% & 100% agar Tidak Overbudget',
    date: '28 Nov 2026',
    readTime: '4 Menit baca',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    href: '#',
  },
];

export const footerLinks: FooterLinkGroup[] = [
  {
    title: 'Halaman',
    links: [
      { label: 'Beranda', href: '/' },
      { label: 'Fitur', href: '/#features' },
      { label: 'Tentang', href: '/#about' },
      // { label: 'Harga', href: '/#pricing' }, // Dikomentari: Monic 100% gratis
      // { label: 'Artikel', href: '/#blog' }, // Dikomentari sementara sampai artikel tersedia
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Informasi',
    links: [
      { label: 'Cara Kerja', href: '/#how-it-works' },
      // { label: 'Testimoni', href: '/#testimonials' }, // Dikomentari sementara sampai ada ulasan asli
      { label: 'Unduh Aplikasi', href: '/#download' },
      { label: 'Kebijakan Privasi', href: '/kebijakan-privasi' },
      { label: 'Syarat & Ketentuan', href: '/syarat-ketentuan' },
    ],
  },
];
