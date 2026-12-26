/**
 * ============================================================================
 * KONFIGURASI TUNGGAL WARKOP PD 28 (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Pemilik warung cukup mengedit file ini untuk mengubah:
 * - Nomor WhatsApp & tautan Google Maps / Google Review
 * - Status Jam Ramai (isBusyMode) & banner pengumuman atas
 * - Harga menu, daftar menu rahasia, paket B2B Jumat Berkah, & Porsi Gantung
 * - Path foto kuliner (bisa diganti dengan foto asli warung kapan saja)
 * ============================================================================
 */

export const WA_PHONE = '6289603297246';

export const PAYMENT_INFO = {
  bank: 'BNI',
  accountNumber: '[ISI_NO_REKENING_BNI]',
  accountName: '[ISI_NAMA_PEMILIK_REKENING]',
} as const;

export type MenuCategory =
  | 'Semua'
  | 'Bubur Spesial'
  | 'Mie & Telur'
  | 'Roti & Camilan'
  | 'Minuman';

export interface CustomOption {
  id: string;
  label: string;
  extraPrice: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  price: number;
  description: string;
  badge?: string;
  imageUrl: string;
  isDeliverySafe: boolean;
  customOptions: CustomOption[];
}

export interface SecretMenuItem {
  id: string;
  name: string;
  tagline: string;
  price: number;
  description: string;
  imageUrl: string;
  customOptions: CustomOption[];
}

export interface B2BPreset {
  id: string;
  label: string;
  cups: number;
  highlight: string;
}

export interface WarkopConfig {
  brandName: string;
  brandBadge: string;
  tagline: string;
  areaLabel: string;

  /** Nomor WhatsApp resmi dalam format internasional tanpa '+' atau spasi (contoh: 6281234567890) */
  whatsappNumber: string;

  /** Tautan Google Maps untuk navigasi, iframe peta, dan halaman tulis ulasan */
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  googleReviewUrl: string;

  /** Alamat & info praktis warung */
  addressText: string;
  landmarkText: string;
  seatingInfo: string;
  paymentMethods: string;
  posReceiptNote: string;

  /** Jam operasional WIB (24 jam). openHour: 7 & closeHour: 2 berarti 07.00 - 02.00 WIB */
  operatingHours: {
    openHour: number;
    closeHour: number;
    displayText: string;
  };

  /**
   * Banner tipis opsional di bawah top bar (kosongkan '' jika ingin menyembunyikan).
   * Contoh: "Bubur Kacang Hijau & Ketan Hitam Baru Matang — Masih Hangat!"
   */
  liveBannerText: string;

  /**
   * TOGGLE JAM RAMAI (GUARDRAIL OPERASIONAL)
   * Ubah ke `true` saat warung sedang padat antrean:
   * - Pilihan "Antar Sepeda Lokal (<1 km)" otomatis terkunci
   * - Banner atas otomatis memberi tahu pembeli agar memilih Ambil Sendiri / GoSend
   */
  isBusyMode: boolean;
  busyBannerText: string;

  /** Batas minimal belanja untuk pengantaran sepeda lokal (<1 km) di jam tenang */
  localBikeMinOrder: number;

  /** Jumlah porsi tersedia pada program Porsi Gantung minggu ini */
  porsiGantungCount: number;
  porsiGantungPricePerPortion: number;

  /** Foto utama di Hero Section */
  heroImageUrl: string;

  /** Daftar menu reguler */
  menuItems: MenuItem[];

  /** Daftar 3 Menu Rahasia khusus pembuka website */
  secretMenuItems: SecretMenuItem[];

  /** Pengaturan kalkulator Paket B2B (Jumat Berkah, Pengajian, & Rapat) */
  b2bPackages: {
    pricePerCup: number;
    minOrder: number;
    maxOrder: number;
    bonusEveryCups: number;
    bonusAmount: number;
    freeCourierThreshold: number;
    presets: B2BPreset[];
  };
}

// Path foto lokal bawaan (ganti dengan path foto asli warung Anda di folder /src/assets/images/ jika sudah siap)
const IMG_HERO = '/src/assets/images/hero_warmindo_spread_1798223034004.jpg';
const IMG_BURJO = '/src/assets/images/bubur_kacang_hijau_1798223027973.jpg';
const IMG_KETAN = '/src/assets/images/bubur_ketan_hitam_1798223027600.jpg';
const IMG_INDOMIE = '/src/assets/images/indomie_rebus_telur_1798223029405.jpg';
const IMG_ROTI = '/src/assets/images/roti_bakar_cokelat_1798223033260.jpg';
const IMG_MINUMAN = '/src/assets/images/minuman_warkop_segar_1798223035716.jpg';

// Opsi custom reusable agar rapi dan mudah disesuaikan
const BUBUR_CUSTOM_OPTIONS: CustomOption[] = [
  { id: 'pisah-santan', label: 'Pisah Santan', extraPrice: 0 },
  { id: 'ekstra-santan', label: 'Santan Lebih Gurih', extraPrice: 0 },
  { id: 'kurangi-manis', label: 'Manis Sedang', extraPrice: 0 },
  { id: 'tambah-roti', label: 'Tambah Roti Tawar', extraPrice: 3000 },
];

const MIE_CUSTOM_OPTIONS: CustomOption[] = [
  { id: 'tambah-telur', label: 'Tambah Telur 1/2 Matang', extraPrice: 4000 },
  { id: 'pisah-kuah', label: 'Pisah Kuah', extraPrice: 0 },
  { id: 'pedas-normal', label: 'Pedas Normal', extraPrice: 0 },
  { id: 'pedas-rawit', label: 'Pedas Rawit', extraPrice: 0 },
  { id: 'ekstra-sawi', label: 'Ekstra Sawi & Bawang Goreng', extraPrice: 2000 },
];

const ROTI_CUSTOM_OPTIONS: CustomOption[] = [
  { id: 'potong-kecil', label: 'Potong Kecil (Buat Barengan)', extraPrice: 0 },
  { id: 'panggang-garing', label: 'Panggang Lebih Garing', extraPrice: 0 },
  { id: 'ekstra-keju', label: 'Ekstra Keju Parut', extraPrice: 3000 },
];

const MINUMAN_DINGIN_OPTIONS: CustomOption[] = [
  { id: 'es-sedikit', label: 'Es Sedikit', extraPrice: 0 },
  { id: 'pisah-es', label: 'Pisah Es Batu', extraPrice: 0 },
  { id: 'kurangi-gula', label: 'Kurangi Manis', extraPrice: 0 },
];

const MINUMAN_HANGAT_OPTIONS: CustomOption[] = [
  { id: 'gula-sedikit', label: 'Manis Sedang', extraPrice: 0 },
  { id: 'tanpa-gula', label: 'Pahit / Tanpa Gula', extraPrice: 0 },
  { id: 'buat-es', label: 'Pakai Es (Dingin)', extraPrice: 1000 },
];

export const warkopData: WarkopConfig = {
  brandName: 'WARKOP PD 28',
  brandBadge: '28',
  tagline: 'Warmindo & Spesialis Bubur Hangat',
  areaLabel: 'WARMINDO · UTAN KAYU – MATRAMAN',

  // Nomor WhatsApp resmi kasir Warkop PD 28 (+62 896-0329-7246)
  whatsappNumber: WA_PHONE,

  // Tautan Google Maps & Embed resmi Warkop PD 28
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=WARKOP+PD+28,+Jl.+Galur+Sari+No.+28,+RT.2/RW.1,+Utan+Kayu+Sel.,+Kec.+Matraman,+Kota+Jakarta+Timur,+Daerah+Khusus+Ibukota+Jakarta+13120',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=WARKOP+PD+28,+Jl.+Galur+Sari+No.+28,+Utan+Kayu+Sel.,+Matraman,+Jakarta+Timur+13120&t=&z=17&ie=UTF8&iwloc=&output=embed',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=WARKOP+PD+28,+Jl.+Galur+Sari+No.+28,+RT.2/RW.1,+Utan+Kayu+Sel.,+Kec.+Matraman,+Kota+Jakarta+Timur,+Daerah+Khusus+Ibukota+Jakarta+13120',

  addressText:
    'WARKOP PD 28, Jl. Galur Sari No. 28, RT.2/RW.1, Utan Kayu Sel., Kec. Matraman, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13120',
  landmarkText:
    'Dekat akses Galur Sari – Utan Kayu, mudah dijangkau 3–10 menit dari Puskesmas Matraman, area kos Utan Kayu, & Jl. Pramuka.',
  seatingInfo: 'Area Indoor adem & Outdoor santai untuk nongkrong atau makan cepat',
  paymentMethods: 'Tunai & QRIS (Semua e-Wallet & Mobile Banking)',
  posReceiptNote: 'Tersedia Nota / Struk Digital Resmi POS untuk laporan kas & SPJ',

  operatingHours: {
    openHour: 7,
    closeHour: 2,
    displayText: 'Setiap Hari, 07.00 – 02.00 WIB',
  },

  liveBannerText: 'Bubur Kacang Hijau & Ketan Hitam Baru Matang — Masih Hangat!',
  isBusyMode: false,
  busyBannerText:
    'Jam Ramai: Pesanan jarak dekat saat ini khusus Ambil Sendiri (Bebas Antre) atau GoSend/GrabExpress.',

  localBikeMinOrder: 30000,

  porsiGantungCount: 8,
  porsiGantungPricePerPortion: 10000,

  heroImageUrl: IMG_HERO,

  menuItems: [
    // === BUBUR SPESIAL ===
    {
      id: 'bubur-kacang-hijau',
      name: 'Bubur Kacang Hijau',
      category: 'Bubur Spesial',
      price: 10000,
      description:
        'Kacang hijau empuk dimasak gula aren wangi pandan, disiram santan kental gurih hangat.',
      badge: 'Favorit · Aman Kirim Jauh',
      imageUrl: IMG_BURJO,
      isDeliverySafe: true,
      customOptions: BUBUR_CUSTOM_OPTIONS,
    },
    {
      id: 'bubur-ketan-hitam',
      name: 'Bubur Ketan Hitam',
      category: 'Bubur Spesial',
      price: 10000,
      description:
        'Ketan hitam pulen legit dimasak perlahan dengan santan gurih segar. Bisa pisah santan.',
      badge: 'Favorit · Aman Kirim Jauh',
      imageUrl: IMG_KETAN,
      isDeliverySafe: true,
      customOptions: BUBUR_CUSTOM_OPTIONS,
    },
    {
      id: 'bubur-campur',
      name: 'Bubur Campur (Burjo + Ketan)',
      category: 'Bubur Spesial',
      price: 12000,
      description:
        'Perpaduan klasik kacang hijau dan ketan hitam hangat dalam satu mangkuk penuh.',
      badge: 'Best Seller · Aman Kirim Jauh',
      imageUrl: IMG_KETAN,
      isDeliverySafe: true,
      customOptions: BUBUR_CUSTOM_OPTIONS,
    },

    // === MIE & TELUR ===
    {
      id: 'indomie-rebus',
      name: 'Indomie Rebus Racikan',
      category: 'Mie & Telur',
      price: 8000,
      description:
        'Indomie kuah hangat dengan sawi hijau segar, bawang goreng renyah, dan potongan rawit sesuai selera.',
      badge: 'Paling Nikmat Dine-in / Ambil',
      imageUrl: IMG_INDOMIE,
      isDeliverySafe: false,
      customOptions: MIE_CUSTOM_OPTIONS,
    },
    {
      id: 'indomie-goreng',
      name: 'Indomie Goreng Racikan',
      category: 'Mie & Telur',
      price: 8000,
      description:
        'Indomie goreng bumbu meresap pas, sawi segar, dan bawang goreng wangi. Tambah telur makin mantap.',
      badge: 'Paling Nikmat Dine-in / Ambil',
      imageUrl: IMG_INDOMIE,
      isDeliverySafe: false,
      customOptions: MIE_CUSTOM_OPTIONS.filter((opt) => opt.id !== 'pisah-kuah'),
    },
    {
      id: 'indomie-double',
      name: 'Indomie Double (Rebus / Goreng)',
      category: 'Mie & Telur',
      price: 13000,
      description:
        'Dua bungkus Indomie porsi kenyang khusus penawar lapar tengah malam & lembur.',
      badge: 'Porsi Kenyang Lembur',
      imageUrl: IMG_INDOMIE,
      isDeliverySafe: false,
      customOptions: MIE_CUSTOM_OPTIONS,
    },
    {
      id: 'telur-setengah-matang',
      name: 'Telur 1/2 Matang (2 Butir)',
      category: 'Mie & Telur',
      price: 8000,
      description:
        'Dua butir telur ayam segar dimasak pas setengah matang dengan lada & kecap asin.',
      badge: 'Hangat & Bergizi',
      imageUrl: IMG_INDOMIE,
      isDeliverySafe: false,
      customOptions: [
        { id: 'lada-kecap-pisah', label: 'Pisah Lada & Kecap', extraPrice: 0 },
        { id: 'lebih-matang', label: '3/4 Matang', extraPrice: 0 },
      ],
    },

    // === ROTI & CAMILAN ===
    {
      id: 'roti-bakar-cokelat-keju',
      name: 'Roti Bakar Cokelat Keju',
      category: 'Roti & Camilan',
      price: 12000,
      description:
        'Roti tebal panggang mentega renyah berisi cokelat lumer, parutan keju melimpah, dan susu kental manis.',
      badge: 'Favorit Nongkrong',
      imageUrl: IMG_ROTI,
      isDeliverySafe: true,
      customOptions: ROTI_CUSTOM_OPTIONS,
    },
    {
      id: 'roti-bakar-komplit',
      name: 'Roti Bakar Komplit PD 28',
      category: 'Roti & Camilan',
      price: 14000,
      description:
        'Varian porsi ekstra tebal dengan isian cokelat, keju double, dan susu kental manis lumer.',
      badge: 'Cocok Buat Sharing',
      imageUrl: IMG_ROTI,
      isDeliverySafe: true,
      customOptions: ROTI_CUSTOM_OPTIONS,
    },
    {
      id: 'roti-bakar-klasik',
      name: 'Roti Bakar Cokelat / Keju',
      category: 'Roti & Camilan',
      price: 10000,
      description:
        'Pilihan simpel cokelat klasik atau keju susu yang pas menemani kopi hitam malam hari.',
      badge: 'Camilan Hangat',
      imageUrl: IMG_ROTI,
      isDeliverySafe: true,
      customOptions: [
        { id: 'varian-cokelat', label: 'Isi Cokelat Susu', extraPrice: 0 },
        { id: 'varian-keju', label: 'Isi Keju Susu', extraPrice: 0 },
        ...ROTI_CUSTOM_OPTIONS.slice(0, 2),
      ],
    },

    // === MINUMAN ===
    {
      id: 'es-teh-manis',
      name: 'Es Teh Manis',
      category: 'Minuman',
      price: 4000,
      description:
        'Teh seduh melati wangi dengan gula asli dan es kristal segar penuntas dahaga.',
      badge: 'Segar & Hemat',
      imageUrl: IMG_MINUMAN,
      isDeliverySafe: true,
      customOptions: MINUMAN_DINGIN_OPTIONS,
    },
    {
      id: 'kopi-hitam-susu',
      name: 'Kopi Hitam / Kopi Susu',
      category: 'Minuman',
      price: 6000,
      description:
        'Seduhan kopi tubruk hangat atau kopi susu creamy khas warkop untuk teman kerja & begadang.',
      badge: 'Teman Begadang',
      imageUrl: IMG_MINUMAN,
      isDeliverySafe: true,
      customOptions: [
        { id: 'kopi-hitam', label: 'Kopi Hitam', extraPrice: 0 },
        { id: 'kopi-susu', label: 'Kopi Susu (+Rp1.000)', extraPrice: 1000 },
        ...MINUMAN_HANGAT_OPTIONS,
      ],
    },
    {
      id: 'es-jeruk-peras',
      name: 'Es Jeruk Peras',
      category: 'Minuman',
      price: 7000,
      description:
        'Perasan jeruk segar manis-asam pas, bisa pilih dingin pakai es atau jeruk hangat.',
      badge: 'Peras Segar',
      imageUrl: IMG_MINUMAN,
      isDeliverySafe: true,
      customOptions: [
        { id: 'jeruk-hangat', label: 'Versi Hangat (Tanpa Es)', extraPrice: 0 },
        ...MINUMAN_DINGIN_OPTIONS,
      ],
    },
    {
      id: 'es-soda-susu',
      name: 'Es Soda Susu',
      category: 'Minuman',
      price: 10000,
      description:
        'Soda dingin berpadu sirup merah manis dan susu kental manis creamy yang langsung menyegarkan.',
      badge: 'Favorit Malam',
      imageUrl: IMG_MINUMAN,
      isDeliverySafe: true,
      customOptions: MINUMAN_DINGIN_OPTIONS,
    },
    {
      id: 'es-temu-lawak',
      name: 'Es Temu Lawak',
      category: 'Minuman',
      price: 7000,
      description:
        'Minuman legendaris rasa rempah segar sedikit bersoda khas warkop yang bikin badan enteng.',
      badge: 'Segar Tradisional',
      imageUrl: IMG_MINUMAN,
      isDeliverySafe: true,
      customOptions: MINUMAN_DINGIN_OPTIONS,
    },
    {
      id: 'minuman-hangat-lain',
      name: 'Teh Hangat / Jahe Susu',
      category: 'Minuman',
      price: 6000,
      description:
        'Pilihan teh tawar/manis hangat atau jahe susu penghangat badan di malam hari.',
      badge: 'Hangat di Perut',
      imageUrl: IMG_MINUMAN,
      isDeliverySafe: true,
      customOptions: [
        { id: 'pilih-jahe-susu', label: 'Jahe Susu Hangat (+Rp1.000)', extraPrice: 1000 },
        { id: 'pilih-teh-hangat', label: 'Teh Manis Hangat', extraPrice: 0 },
        ...MINUMAN_HANGAT_OPTIONS.slice(0, 2),
      ],
    },
  ],

  secretMenuItems: [
    {
      id: 'secret-indomie-nyemek',
      name: 'Indomie Nyemek Creamy Telur Lumer',
      tagline: 'Racikan kental gurih pedas',
      price: 15000,
      description:
        'Indomie dimasak kuah nyemek kental yang menyelimuti mie, lengkap dengan telur lumer, sawi segar, dan rawit iris. Tidak tertulis di papan spanduk!',
      imageUrl: IMG_INDOMIE,
      customOptions: [
        { id: 'pedas-sedang', label: 'Pedas Sedang', extraPrice: 0 },
        { id: 'pedas-nampol', label: 'Pedas Nampol', extraPrice: 0 },
        { id: 'ekstra-telur', label: 'Ekstra Telur 1/2 Matang', extraPrice: 4000 },
      ],
    },
    {
      id: 'secret-bubur-komplit-roti',
      name: 'Bubur Komplit PD 28 Ekstra Santan & Roti',
      tagline: 'Porsi kenyang sampai sore',
      price: 15000,
      description:
        'Porsi penuh bubur kacang hijau & ketan hitam dengan siraman santan gurih ekstra dan potongan roti tawar lembut. Favorit sarapan berat & pekerja shift.',
      imageUrl: IMG_BURJO,
      customOptions: [
        { id: 'pisah-santan-secret', label: 'Pisah Santan', extraPrice: 0 },
        { id: 'pisah-roti-secret', label: 'Pisah Roti Tawar', extraPrice: 0 },
      ],
    },
    {
      id: 'secret-soda-kopi-spesial',
      name: 'Soda Susu Jeruk / Es Kopi Susu Spesial',
      tagline: 'Racikan segar anti ngantuk',
      price: 12000,
      description:
        'Pilih kesegaran unik Soda Susu perasan jeruk segar atau Es Kopi Susu racikan creamy khas PD 28 untuk teman lembur dan nongkrong.',
      imageUrl: IMG_MINUMAN,
      customOptions: [
        { id: 'varian-soda-jeruk', label: 'Varian: Soda Susu Jeruk', extraPrice: 0 },
        { id: 'varian-kopi-susu', label: 'Varian: Es Kopi Susu Spesial', extraPrice: 0 },
        { id: 'es-sedikit-secret', label: 'Es Sedikit', extraPrice: 0 },
      ],
    },
  ],

  b2bPackages: {
    pricePerCup: 10000,
    minOrder: 20,
    maxOrder: 250,
    bonusEveryCups: 30,
    bonusAmount: 3,
    freeCourierThreshold: 50,
    presets: [
      {
        id: 'berkah-25',
        label: 'Paket Berkah',
        cups: 25,
        highlight: 'Pas untuk rapat kecil & pengajian RT',
      },
      {
        id: 'masjid-50',
        label: 'Paket Masjid',
        cups: 50,
        highlight: 'Gratis subsidi kurir instan + bonus cup',
      },
      {
        id: 'ramean-100',
        label: 'Paket Ramean',
        cups: 100,
        highlight: 'Favorit Jumat Berkah & acara Puskesmas',
      },
    ],
  },
};
