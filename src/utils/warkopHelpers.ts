import {
  CustomOption,
  MenuItem,
  PAYMENT_INFO,
  WA_PHONE,
  warkopData,
} from '../config/warkopData';

export type DeliveryMethod =
  | 'pickup'
  | 'dine_in'
  | 'bike_local'
  | 'instant_courier';

export interface CartEntry {
  key: string;
  itemId: string;
  name: string;
  basePrice: number;
  selectedOptions: CustomOption[];
  forPerson: string;
  quantity: number;
  isSecret?: boolean;
}

export interface WibStatus {
  isOpen: boolean;
  shortLabel: string;
  detailLabel: string;
  currentWibTime: string;
}

/** Format nominal ke Rupiah konsisten tanpa desimal (contoh: Rp10.000) */
export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const rounded = Math.round(safe);
  return `Rp${rounded.toLocaleString('id-ID')}`;
}

export function formatHourDot(hour: number): string {
  const normalized = ((Math.trunc(hour) % 24) + 24) % 24;
  return `${String(normalized).padStart(2, '0')}.00`;
}

/** Hitung status buka/tutup secara real-time berdasarkan waktu Jakarta (WIB / Asia/Jakarta) */
export function getWibOperatingStatus(
  openHour = warkopData.operatingHours.openHour,
  closeHour = warkopData.operatingHours.closeHour,
): WibStatus {
  const now = new Date();
  let hour = 12;
  let minuteStr = '00';

  try {
    const formatter = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });

    const parts = formatter.formatToParts(now);
    const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '12';
    minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';
    hour = Number.parseInt(hourStr, 10) % 24;
  } catch {
    // Fallback UTC+7 (WIB) jika browser lama tidak mendukung timeZone Asia/Jakarta
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const wibDate = new Date(utcMs + 7 * 3600000);
    hour = wibDate.getHours();
    minuteStr = String(wibDate.getMinutes()).padStart(2, '0');
  }

  const currentWibTime = `${String(hour).padStart(2, '0')}.${minuteStr} WIB`;
  const openText = formatHourDot(openHour);
  const closeText = formatHourDot(closeHour);

  // Menangani jam buka lintas tengah malam (misal 07.00 - 02.00 WIB)
  const isOpen =
    openHour < closeHour
      ? hour >= openHour && hour < closeHour
      : hour >= openHour || hour < closeHour;

  if (isOpen) {
    return {
      isOpen: true,
      shortLabel: `Buka s.d. ${closeText} WIB`,
      detailLabel: `Sekarang ${currentWibTime} · Dapur aktif melayani pesanan`,
      currentWibTime,
    };
  }

  return {
    isOpen: false,
    shortLabel: `Buka Jam ${openText} · Pre-Order Aktif`,
    detailLabel: `Sekarang ${currentWibTime} · Pesanan akan diproses mulai pukul ${openText} WIB`,
    currentWibTime,
  };
}

export function getCartEntryUnitPrice(entry: CartEntry): number {
  const options = Array.isArray(entry.selectedOptions)
    ? entry.selectedOptions
    : [];
  const optionsSum = options.reduce(
    (sum, opt) => sum + (Number.isFinite(opt.extraPrice) ? opt.extraPrice : 0),
    0,
  );
  const base = Number.isFinite(entry.basePrice) ? entry.basePrice : 0;
  return base + optionsSum;
}

export function getCartSubtotal(items: CartEntry[]): number {
  return items.reduce(
    (sum, item) =>
      sum + getCartEntryUnitPrice(item) * Math.max(0, item.quantity || 0),
    0,
  );
}

export function getCartTotalQty(items: CartEntry[]): number {
  return items.reduce((sum, item) => sum + Math.max(0, item.quantity || 0), 0);
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = WA_PHONE,
): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message.trim())}`;
}

export function buildShareWhatsAppUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message.trim())}`;
}

export const DELIVERY_METHOD_LABELS: Record<
  DeliveryMethod,
  { title: string; subtitle: string; waLabel: string }
> = {
  pickup: {
    title: 'Ambil Sendiri (Click & Collect)',
    subtitle: 'Bebas antre & bebas ongkir — siap ±10–15 menit',
    waLabel: 'Ambil sendiri (bebas antre)',
  },
  dine_in: {
    title: 'Makan di Tempat (Dine-In)',
    subtitle: 'Pesan dulu dari jalan, datang langsung disajikan hangat',
    waLabel: 'Makan di tempat (pesan dulu, datang langsung siap)',
  },
  bike_local: {
    title: 'Antar Sepeda Lokal (<1 km)',
    subtitle: `Khusus radius <1 km, min. belanja ${formatRupiah(warkopData.localBikeMinOrder)} (jam tenang)`,
    waLabel: 'Antar sepeda lokal (radius di bawah 1 km)',
  },
  instant_courier: {
    title: 'Kirim GoSend / GrabExpress',
    subtitle: 'Radius 1–4 km, ongkir sesuai aplikasi ditanggung pembeli',
    waLabel: 'Kirim kurir instan (GoSend / GrabExpress)',
  },
};

function formatCartItemLine(entry: CartEntry): string {
  const unitPrice = getCartEntryUnitPrice(entry);
  const lineTotal = unitPrice * entry.quantity;
  const optionLabels = Array.isArray(entry.selectedOptions)
    ? entry.selectedOptions.map((o) => o.label).filter(Boolean)
    : [];
  const optionSuffix =
    optionLabels.length > 0 ? ` (${optionLabels.join(', ')})` : '';
  return `- ${entry.name} x${entry.quantity}${optionSuffix} (${formatRupiah(lineTotal)})`;
}

export function buildCartWhatsAppMessage(params: {
  items: CartEntry[];
  deliveryMethod: DeliveryMethod;
  customerName: string;
  notes: string;
  needPosReceipt: boolean;
}): string {
  const { items, deliveryMethod, customerName, notes, needPosReceipt } = params;
  const subtotal = getCartSubtotal(items);

  // Kelompokkan pesanan secara case-insensitive berdasarkan kolom "Untuk Siapa?" agar rapi saat Mode Patungan
  const grouped = new Map<string, { displayName: string; entries: CartEntry[] }>();
  for (const entry of items) {
    const trimmed = entry.forPerson.trim();
    const personKey = trimmed ? trimmed.toLowerCase() : '__tanpa_nama__';
    const existing = grouped.get(personKey);
    if (existing) {
      existing.entries.push(entry);
    } else {
      grouped.set(personKey, {
        displayName: trimmed || 'Pesanan Umum',
        entries: [entry],
      });
    }
  }

  const hasMultiplePeople =
    grouped.size > 1 || (grouped.size === 1 && !grouped.has('__tanpa_nama__'));

  const lines: string[] = [
    'Halo Warkop PD 28, saya ingin pesan terlebih dahulu ya:',
    '',
    '*Detail Pesanan*',
  ];

  if (hasMultiplePeople) {
    let groupIndex = 0;
    for (const [personKey, group] of grouped.entries()) {
      if (groupIndex > 0) {
        lines.push('');
      }
      const heading =
        personKey === '__tanpa_nama__'
          ? 'Pesanan Umum'
          : `Untuk: ${group.displayName}`;
      lines.push(`*${heading}*`);
      for (const entry of group.entries) {
        lines.push(formatCartItemLine(entry));
      }
      groupIndex += 1;
    }
  } else {
    for (const entry of items) {
      lines.push(formatCartItemLine(entry));
    }
  }

  lines.push('');
  lines.push(`*Total Estimasi:* ${formatRupiah(subtotal)}`);
  lines.push(`*Metode Pesan:* ${DELIVERY_METHOD_LABELS[deliveryMethod].waLabel}`);
  if (deliveryMethod === 'instant_courier') {
    lines.push(
      '*Catatan Ongkir:* Ongkir kurir instan (GoSend / GrabExpress) ditanggung pembeli.',
    );
  }
  lines.push(`*Nama Pemesan:* ${customerName.trim() || '...'}`);
  lines.push(`*Rencana Ambil / Catatan:* ${notes.trim() || '...'}`);
  if (needPosReceipt) {
    lines.push('*Struk / Nota Rapi:* Ya, mohon sertakan struk atau nota rapi.');
  }

  lines.push('');
  lines.push('*Info Pembayaran (Transfer di Awal)*');
  lines.push(`Bank ${PAYMENT_INFO.bank}: ${PAYMENT_INFO.accountNumber}`);
  lines.push(`a.n. ${PAYMENT_INFO.accountName}`);
  lines.push('');
  lines.push(
    'Saya akan segera kirimkan bukti transfernya di chat ini agar pesanan bisa langsung diproses. Terima kasih!',
  );

  return lines.join('\n');
}

export function buildB2BWhatsAppMessage(params: {
  cups: number;
  variant: string;
  bonusCups: number;
  estimatedTotal: number;
  freeCourier: boolean;
  includeSticker: boolean;
  includePhotoProof: boolean;
  includePosReceipt: boolean;
  eventNote: string;
}): string {
  const {
    cups,
    variant,
    bonusCups,
    estimatedTotal,
    freeCourier,
    includeSticker,
    includePhotoProof,
    includePosReceipt,
    eventNote,
  } = params;

  const extras: string[] = [];
  if (includeSticker) extras.push('Stiker ucapan / nama donatur');
  if (includePhotoProof) extras.push('Foto bukti serah terima ke lokasi');
  if (includePosReceipt) extras.push('Struk / kuitansi rapi (bisa untuk SPJ)');

  const quantityDetail =
    bonusCups > 0
      ? `${cups} Cup (bonus gratis ${bonusCups} cup, total ${cups + bonusCups} cup)`
      : `${cups} Cup`;

  const courierDetail = freeCourier
    ? `Subsidi kurir instan termasuk untuk paket minimal ${warkopData.b2bPackages.freeCourierThreshold} cup area Matraman–Utan Kayu`
    : 'Kurir instan (GoSend / GrabExpress) terjadwal area Matraman–Utan Kayu';

  const lines = [
    'Halo Warkop PD 28, saya ingin melakukan pemesanan untuk acara / Jumat Berkah dengan detail berikut:',
    '',
    '*Detail Pesanan*',
    `- Jumlah: ${quantityDetail}`,
    `- Varian Bubur: ${variant} (santan dipisah agar tetap segar)`,
    `- Perkiraan Biaya: ${formatRupiah(estimatedTotal)}`,
    `- Pengiriman (Pre-Order H-1): ${courierDetail}`,
    `- Fasilitas Dipilih: ${extras.length > 0 ? extras.join(', ') : 'Standar kemasan higienis'}`,
  ];

  if (eventNote.trim()) {
    lines.push(`- Jadwal / Lokasi Acara: ${eventNote.trim()}`);
  }

  lines.push('');
  lines.push('*Info Pembayaran (Wajib DP / Transfer di Awal)*');
  lines.push(`Bank ${PAYMENT_INFO.bank}: ${PAYMENT_INFO.accountNumber}`);
  lines.push(`a.n. ${PAYMENT_INFO.accountName}`);
  lines.push('');
  lines.push(
    'Mohon konfirmasi ketersediaan jadwalnya ya. Setelah disetujui, saya akan langsung transfer dan mengirimkan bukti pembayarannya agar pesanan segera dijadwalkan. Terima kasih!',
  );

  return lines.join('\n');
}

export function buildPorsiGantungWhatsAppMessage(
  portions: number,
  donorName?: string,
): string {
  const total = portions * warkopData.porsiGantungPricePerPortion;
  const lines = [
    'Halo Warkop PD 28, saya ingin menitipkan *Porsi Gantung* untuk abang ojol atau warga sekitar yang membutuhkan.',
    '',
    '*Detail Titipan*',
    `- Paket: ${portions} Porsi Gantung`,
    `- Estimasi Donasi: ${formatRupiah(total)}`,
  ];

  if (donorName && donorName.trim()) {
    lines.push(`- Atas Nama / Doa Singkat: ${donorName.trim()}`);
  }

  lines.push('');
  lines.push('*Info Pembayaran (Transfer di Awal)*');
  lines.push(`Bank ${PAYMENT_INFO.bank}: ${PAYMENT_INFO.accountNumber}`);
  lines.push(`a.n. ${PAYMENT_INFO.accountName}`);
  lines.push('');
  lines.push(
    'Sebentar lagi saya kirimkan bukti transfernya ya. Nanti mohon kabari juga dokumentasi atau info penyalurannya. Terima kasih banyak!',
  );

  return lines.join('\n');
}

export function buildGeneralInquiryWhatsAppMessage(): string {
  return 'Halo Warkop PD 28, saya ingin tanya-tanya atau pesan menu dari website. Apakah saat ini sedang buka dan menu tersedia? Terima kasih!';
}

export function buildReferralShareWhatsAppMessage(): string {
  return [
    'Halo, yuk makan bareng di *Warkop PD 28 (Utan Kayu, Matraman)*!',
    '',
    'Lagi ada promo *Traktir Teman Baru*: kalau kamu baru pertama kali mampir berdua sama aku dan tunjukkan halaman website mereka ke kasir, kamu langsung dapat *gratis tambah telur atau es teh manis*.',
    '',
    'Buka setiap hari pukul 07.00–02.00 WIB. Kapan nih kita mampir bareng?',
  ].join('\n');
}

export function makeCartKey(
  itemId: string,
  selectedOptions: CustomOption[],
  forPerson: string,
): string {
  const optIds = [...selectedOptions]
    .map((o) => o.id)
    .sort()
    .join('|');
  return `${itemId}__${optIds}__${forPerson.trim().toLowerCase()}`;
}

export function toSecretAsMenuItem(secret: {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  customOptions: CustomOption[];
}): MenuItem {
  return {
    id: secret.id,
    name: secret.name,
    category: 'Bubur Spesial',
    price: secret.price,
    description: secret.description,
    badge: 'Menu Rahasia Website',
    imageUrl: secret.imageUrl,
    isDeliverySafe: true,
    customOptions: secret.customOptions,
  };
}
