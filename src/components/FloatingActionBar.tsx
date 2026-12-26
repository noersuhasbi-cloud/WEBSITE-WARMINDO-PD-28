import { ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
import { warkopData } from '../config/warkopData';
import {
  buildWhatsAppUrl,
  formatRupiah,
} from '../utils/warkopHelpers';

interface FloatingActionBarProps {
  totalQty: number;
  subtotal: number;
  onOpenCart: () => void;
}

export function FloatingActionBar({
  totalQty,
  subtotal,
  onOpenCart,
}: FloatingActionBarProps) {
  const quickWaHref = buildWhatsAppUrl(
    `Halo ${warkopData.brandName}, saya mau pesan cepat / tanya menu yang ready sekarang.`,
  );

  // Saat keranjang terisi: floating pill bar gelap modern (#18110F) dengan subtotal kuning emas & tombol merah
  if (totalQty > 0) {
    return (
      <div className="pointer-events-none fixed inset-x-0 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-30 flex justify-center px-3.5 sm:bottom-5 sm:px-4">
        <button
          type="button"
          onClick={onOpenCart}
          className="pointer-events-auto flex min-h-[54px] w-full max-w-md cursor-pointer items-center justify-between gap-3 rounded-full border border-white/10 bg-[#18110F] py-2 pr-2 pl-4 text-white shadow-xl transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7B917]"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F7B917]">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-price absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C41E2E] px-1 text-[10px] font-extrabold text-white">
                {totalQty}
              </span>
            </span>
            <span className="min-w-0 text-left leading-tight">
              <span className="tabular-price block text-sm font-extrabold text-[#F7B917]">
                {formatRupiah(subtotal)}
              </span>
              <span className="block truncate text-[11px] font-medium text-white/70">
                {totalQty} item di keranjang
              </span>
            </span>
          </span>

          <span className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[#C41E2E] px-4 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#A31624]">
            <span>Lanjut Pesan</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </span>
        </button>
      </div>
    );
  }

  // Saat keranjang kosong: pill ringkas elegan di kanan bawah
  return (
    <div className="fixed right-3.5 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 sm:right-6 sm:bottom-6">
      <a
        href={quickWaHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-lg whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Tanya / Pesan WA</span>
      </a>
    </div>
  );
}
