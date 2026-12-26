import { CustomOption, MenuItem, warkopData } from '../config/warkopData';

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
  phone: string = warkopData.whatsappNumber,
): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildShareWhatsAppUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export const DELIVERY_METHOD_LABELS: Record<
  DeliveryMethod,
  { title: string; subtitle: string; waLabel: string }
> = {
  pickup: {
    title: 'Ambil Sendiri (Click & Collect)',
    subtitle: 'Bebas antre & bebas ongkir — siap ±10–15 menit',
    waLabel: 'Ambil Sendiri (Click & Collect — Bebas Antre)',
  },
  dine_in: {
    title: 'Makan di Tempat (Dine-In)',
    subtitle: 'Pesan dulu dari jalan, datang langsung disajikan hangat',
    waLabel: 'Makan di Tempat (Booking & Langsung Masak)',
  },
  bike_local: {
    title: 'Antar Sepeda Lokal (<1 km)',
    subtitle: `Khusus radius <1 km, min. belanja ${formatRupiah(warkopData.localBikeMinOrder)} (jam tenang)`,
    waLabel: 'Antar Sepeda Lokal (<1 km)',
  },
  instant_courier: {
    title: 'Kirim GoSend / GrabExpress',
    subtitle: 'Radius 1–4 km, ongkir sesuai aplikasi ditanggung pembeli',
    waLabel: 'Kirim Kurir Instan (GoSend / GrabExpress)',
  },
};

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
    `*PESANAN BARU — ${warkopData.brandName}*`,
    `--------------------------------`,
    `*Nama Pemesan:* ${customerName.trim() || 'Pelanggan Web'}`,
    `*Metode:* ${DELIVERY_METHOD_LABELS[deliveryMethod].waLabel}`,
    ``,
    `*Rincian Pesanan:*`,
  ];

  if (hasMultiplePeople) {
    for (const [personKey, group] of grouped.entries()) {
      const heading =
        personKey === '__tanpa_nama__'
          ? 'Pesanan Umum'
          : `Untuk: ${group.displayName}`;
      lines.push(`*${heading}*`);
      for (const entry of group.entries) {
        const unitPrice = getCartEntryUnitPrice(entry);
        const lineTotal = unitPrice * entry.quantity;
        const secretTag = entry.isSecret ? ' [Menu Rahasia]' : '';
        lines.push(
          `• ${entry.quantity}x ${entry.name}${secretTag} — ${formatRupiah(lineTotal)}`,
        );
        if (entry.selectedOptions.length > 0) {
          lines.push(
            `   _Custom: ${entry.selectedOptions.map((o) => o.label).join(', ')}_`,
          );
        }
      }
      lines.push('');
    }
  } else {
    for (const entry of items) {
      const unitPrice = getCartEntryUnitPrice(entry);
      const lineTotal = unitPrice * entry.quantity;
      const secretTag = entry.isSecret ? ' [Menu Rahasia]' : '';
      lines.push(
        `• ${entry.quantity}x ${entry.name}${secretTag} — ${formatRupiah(lineTotal)}`,
      );
      if (entry.selectedOptions.length > 0) {
        lines.push(
          `   _Custom: ${entry.selectedOptions.map((o) => o.label).join(', ')}_`,
        );
      }
    }
    lines.push('');
  }

  lines.push(`*Estimasi Total:* ${formatRupiah(subtotal)}`);

  if (deliveryMethod === 'instant_courier') {
    lines.push(`_Catatan Ongkir: Kurir instan (GoSend/GrabExpress) ditanggung pembeli._`);
  }

  if (needPosReceipt) {
    lines.push(`*Struk / Nota Rapi:* Ya, mohon sertakan struk/nota rapi (buat kas / kantor).`);
  }

  if (notes.trim()) {
    lines.push(`*Catatan Tambahan:* ${notes.trim()}`);
  }

  lines.push(``);
  lines.push(`Terima kasih, mohon konfirmasi ya!`);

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
  if (includeSticker) extras.push('Stiker Ucapan / Nama Donatur');
  if (includePhotoProof) extras.push('Foto Bukti Serah Terima ke Lokasi');
  if (includePosReceipt) extras.push('Struk / Kuitansi Rapi (Bisa untuk SPJ)');

  const lines = [
    `*PESANAN RAME-RAME / JUMAT BERKAH — ${warkopData.brandName}*`,
    `--------------------------------`,
    `*Jumlah Pesanan:* ${cups} Cup${bonusCups > 0 ? ` (+ Bonus Gratis ${bonusCups} Cup = Total ${cups + bonusCups} Cup)` : ''}`,
    `*Varian Bubur:* ${variant} (Santan dipisah agar tetap segar)`,
    `*Perkiraan Biaya:* ${formatRupiah(estimatedTotal)}`,
    `*Pengiriman (Pre-Order H-1):* ${
      freeCourier
        ? 'Subsidi Kurir Instan Termasuk (Paket >= 50 Cup, area Matraman–Utan Kayu)'
        : 'Kurir Instan (GoSend/GrabExpress) terjadwal'
    }`,
    `*Fasilitas Dipilih:* ${extras.length > 0 ? extras.join(', ') : 'Standar kemasan higienis'}`,
  ];

  if (eventNote.trim()) {
    lines.push(`*Jadwal / Lokasi Acara:* ${eventNote.trim()}`);
  }

  lines.push('');
  lines.push('Halo Warkop PD 28, saya ingin cek ketersediaan slot untuk paket di atas. Terima kasih!');

  return lines.join('\n');
}

export function buildPorsiGantungWhatsAppMessage(
  portions: number,
  donorName?: string,
): string {
  const total = portions * warkopData.porsiGantungPricePerPortion;
  const lines = [
    `*TITIP PROGRAM PORSI GANTUNG — ${warkopData.brandName}*`,
    `--------------------------------`,
    `Halo Warkop PD 28, saya ingin menitipkan *${portions} Porsi Gantung* (estimasi ${formatRupiah(total)}) untuk abang ojol atau warga sekitar yang membutuhkan.`,
  ];

  if (donorName && donorName.trim()) {
    lines.push(`*Atas Nama / Doa Singkat:* ${donorName.trim()}`);
  }

  lines.push(
    `Mohon info nomor QRIS/rekening dan nanti boleh kabari transparansi penyalurannya ya. Terima kasih!`,
  );

  return lines.join('\n');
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
