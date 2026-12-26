import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bike,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ReceiptText,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  User,
  Utensils,
  X,
} from 'lucide-react';
import { warkopData } from '../config/warkopData';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  CartEntry,
  DELIVERY_METHOD_LABELS,
  DeliveryMethod,
  formatRupiah,
  getCartEntryUnitPrice,
  getCartSubtotal,
  getCartTotalQty,
} from '../utils/warkopHelpers';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [needPosReceipt, setNeedPosReceipt] = useState(false);

  const subtotal = getCartSubtotal(items);
  const totalQty = getCartTotalQty(items);

  const isBikeLockedByBusy = warkopData.isBusyMode;
  const isBikeLockedByMin = subtotal < warkopData.localBikeMinOrder;
  const isBikeDisabled = isBikeLockedByBusy || isBikeLockedByMin;
  const missingForBike = Math.max(0, warkopData.localBikeMinOrder - subtotal);

  useEffect(() => {
    if (deliveryMethod === 'bike_local' && isBikeDisabled) {
      setDeliveryMethod('pickup');
    }
  }, [deliveryMethod, isBikeDisabled]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const waMessage = buildCartWhatsAppMessage({
    items,
    deliveryMethod,
    customerName,
    notes,
    needPosReceipt,
  });
  const waHref = buildWhatsAppUrl(waMessage);

  const methodOptions: Array<{
    id: DeliveryMethod;
    icon: typeof Store;
    badge?: string;
    disabled?: boolean;
    disabledReason?: string;
  }> = [
    {
      id: 'pickup',
      icon: Store,
      badge: 'Rekomendasi · Bebas Ongkir',
    },
    {
      id: 'dine_in',
      icon: Utensils,
    },
    {
      id: 'bike_local',
      icon: Bike,
      disabled: isBikeDisabled,
      disabledReason: isBikeLockedByBusy
        ? 'Sedang jam ramai — antar sepeda sementara dinonaktifkan agar dapur tidak keteteran. Silakan pilih Ambil Sendiri atau GoSend.'
        : `Tambah ${formatRupiah(missingForBike)} lagi untuk minimal ${formatRupiah(warkopData.localBikeMinOrder)} khusus radius <1 km.`,
    },
    {
      id: 'instant_courier',
      icon: Truck,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#18110F]/45 md:backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#FAF7F2] text-[#18110F] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Putih Bersih */}
        <div className="flex items-center justify-between border-b border-[#ECE6DD] bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E]">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="cart-drawer-title"
                className="text-base font-extrabold tracking-tight text-[#18110F]"
              >
                Keranjang Pesanan ({totalQty})
              </h2>
              <p className="text-xs text-[#5C514B]">
                Rapi per nama untuk pesan sendiri &amp; patungan WA
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ECE6DD] bg-[#FAF7F2] text-[#18110F] transition-colors hover:bg-[#ECE6DD]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E]">
              <ShoppingBag className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-[#18110F]">
              Keranjang Masih Kosong
            </h3>
            <p className="mt-1.5 max-w-xs text-sm text-[#5C514B]">
              Pilih Bubur Hangat, Indomie Racikan, atau Minuman segar dulu, lalu
              kirim pesanan rapi langsung ke WhatsApp.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 min-h-[44px] cursor-pointer rounded-full bg-[#18110F] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C41E2E]"
            >
              Lihat Katalog Menu
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {/* Daftar Item */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-[#18110F]">
                    Daftar Menu Dipilih
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="cursor-pointer text-xs font-semibold text-[#C41E2E] hover:underline"
                  >
                    Kosongkan semua
                  </button>
                </div>

                <div className="space-y-3">
                  {items.map((entry) => {
                    const unitPrice = getCartEntryUnitPrice(entry);
                    const lineTotal = unitPrice * entry.quantity;
                    return (
                      <div
                        key={entry.key}
                        className="rounded-2xl border border-[#ECE6DD] bg-white p-4 card-shadow"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            {entry.forPerson && (
                              <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#680E17]">
                                <User
                                  className="h-3 w-3 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>Untuk: {entry.forPerson}</span>
                              </div>
                            )}
                            <p className="text-sm font-extrabold text-[#18110F]">
                              {entry.name}
                              {entry.isSecret && (
                                <span className="ml-1.5 text-xs font-semibold text-[#C41E2E]">
                                  · Menu Rahasia
                                </span>
                              )}
                            </p>
                            {entry.selectedOptions.length > 0 && (
                              <p className="mt-0.5 text-xs text-[#5C514B]">
                                Custom:{' '}
                                {entry.selectedOptions
                                  .map((o) => o.label)
                                  .join(', ')}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.key)}
                            aria-label={`Hapus ${entry.name}`}
                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5C514B]/60 transition-colors hover:bg-[#FFF1F2] hover:text-[#C41E2E]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#ECE6DD] pt-3">
                          <span className="tabular-price text-sm font-extrabold text-[#18110F]">
                            {formatRupiah(lineTotal)}
                          </span>

                          <div className="inline-flex items-center rounded-full border border-[#ECE6DD] bg-[#FAF7F2] p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, -1)}
                              aria-label="Kurangi 1"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#18110F] hover:bg-white"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="tabular-price w-8 text-center text-sm font-bold">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, 1)}
                              aria-label="Tambah 1"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#18110F] hover:bg-white"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pagar Operasional: 4 Metode Pesan */}
              <div>
                <h3 className="mb-3 text-sm font-extrabold text-[#18110F]">
                  Pilih Metode Pesan
                </h3>
                <div className="space-y-2.5">
                  {methodOptions.map((opt) => {
                    const Icon = opt.icon;
                    const meta = DELIVERY_METHOD_LABELS[opt.id];
                    const isSelected = deliveryMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={opt.disabled}
                        onClick={() => !opt.disabled && setDeliveryMethod(opt.id)}
                        className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-150 ${
                          opt.disabled
                            ? 'cursor-not-allowed border-[#ECE6DD] bg-[#FAF7F2] opacity-75'
                            : isSelected
                              ? 'cursor-pointer border-[#C41E2E] bg-white ring-1 ring-[#C41E2E] card-shadow'
                              : 'cursor-pointer border-[#ECE6DD] bg-white hover:border-[#18110F]/30'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            opt.disabled
                              ? 'bg-[#ECE6DD] text-[#5C514B]'
                              : isSelected
                                ? 'bg-[#C41E2E] text-white'
                                : 'bg-[#FEF3C7] text-[#C41E2E]'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#18110F]">
                              {meta.title}
                            </span>
                            {isSelected && (
                              <CheckCircle2
                                className="h-4 w-4 shrink-0 text-[#15803D]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          {opt.badge && !opt.disabled && (
                            <p className="text-xs font-bold text-[#15803D]">
                              {opt.badge}
                            </p>
                          )}
                          <p className="mt-0.5 text-xs text-[#5C514B]">
                            {meta.subtitle}
                          </p>
                          {opt.disabled && opt.disabledReason && (
                            <p className="mt-1.5 flex items-start gap-1.5 rounded-xl bg-[#FFF1F2] p-2 text-xs font-semibold text-[#C41E2E]">
                              <AlertCircle
                                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{opt.disabledReason}</span>
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail Pemesan & Nota Digital POS */}
              <div className="space-y-3.5 rounded-2xl border border-[#ECE6DD] bg-white p-4">
                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-bold text-[#18110F]"
                  >
                    Nama Pemesan
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Raka (Kos Utan Kayu / Puskesmas)"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#ECE6DD] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#18110F] placeholder:text-[#5C514B]/55 focus:border-[#C41E2E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-notes"
                    className="block text-xs font-bold text-[#18110F]"
                  >
                    Catatan Singkat (Opsional)
                  </label>
                  <input
                    id="cart-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Misal: Jam ambil 19.30, bungkus pisah per orang"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#ECE6DD] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#18110F] placeholder:text-[#5C514B]/55 focus:border-[#C41E2E] focus:bg-white focus:outline-none"
                  />
                </div>

                <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-[#F7B917]/40 bg-[#FEF3C7]/60 px-3.5 py-2.5">
                  <input
                    type="checkbox"
                    checked={needPosReceipt}
                    onChange={(e) => setNeedPosReceipt(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#C41E2E]"
                  />
                  <ReceiptText
                    className="h-4 w-4 shrink-0 text-[#C41E2E]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-[#18110F]">
                    Minta Struk / Nota Rapi (buat kas / laporan kantor)
                  </span>
                </label>
              </div>
            </div>

            {/* Footer Total & Tombol WA */}
            <div className="border-t border-[#ECE6DD] bg-white px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <div className="mb-3.5 flex items-baseline justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#5C514B]">
                    Estimasi Subtotal ({totalQty} item)
                  </span>
                  {deliveryMethod === 'instant_courier' && (
                    <span className="block text-[11px] font-medium text-[#C41E2E]">
                      Belum termasuk ongkir GoSend / GrabExpress
                    </span>
                  )}
                </div>
                <span className="tabular-price text-2xl font-extrabold text-[#18110F]">
                  {formatRupiah(subtotal)}
                </span>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Kirim Pesanan Rapi ke WhatsApp</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
