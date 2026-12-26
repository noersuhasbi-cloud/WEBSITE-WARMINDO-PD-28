import { useState } from 'react';
import {
  ArrowRight,
  Flame,
  ShoppingBag,
  X,
  Zap,
} from 'lucide-react';
import { warkopData } from '../config/warkopData';
import {
  buildWhatsAppUrl,
  formatHourDot,
  WibStatus,
} from '../utils/warkopHelpers';

interface TopBarProps {
  wibStatus: WibStatus;
  totalQty: number;
  activeSection: string;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { id: 'menu', href: '#menu', label: 'Menu' },
  { id: 'menu-rahasia', href: '#menu-rahasia', label: 'Menu Rahasia' },
  { id: 'jumat-berkah', href: '#jumat-berkah', label: 'Jumat Berkah' },
  { id: 'porsi-gantung', href: '#porsi-gantung', label: 'Porsi Gantung' },
  { id: 'lokasi', href: '#lokasi', label: 'Lokasi' },
];

export function TopBar({
  wibStatus,
  totalQty,
  activeSection,
  onOpenCart,
}: TopBarProps) {
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const activeBannerText = warkopData.isBusyMode
    ? warkopData.busyBannerText
    : warkopData.liveBannerText;

  const quickWaHref = buildWhatsAppUrl(
    `Halo ${warkopData.brandName}, saya mau pesan cepat / tanya menu yang ready sekarang.`,
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#ECE6DD] bg-white/96 md:bg-white/88 md:backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-4 sm:px-6 lg:gap-8">
          {/* Kiri: Lencana kotak kuning emas 28 + Brand */}
          <a
            href="#beranda"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E2E]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7B917] text-sm font-extrabold tracking-tight text-[#18110F]">
              {warkopData.brandBadge}
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-extrabold tracking-[-0.02em] text-[#18110F] sm:text-base">
                {warkopData.brandName}
              </span>
              <span className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#5C514B]">
                WARMINDO
              </span>
            </span>
          </a>

          {/* Tengah (Desktop): Tautan bersih dengan garis bawah merah tipis saat aktif */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-sm font-semibold text-[#5C514B] lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative shrink-0 py-1.5 whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'text-[#18110F]'
                      : 'hover:text-[#18110F]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#C41E2E] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Kanan: Live WIB Status + Ikon Keranjang + Pill Pesan WA */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div
              title={wibStatus.detailLabel}
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap md:inline-flex ${
                wibStatus.isOpen
                  ? 'border-[#ECE6DD] bg-[#FAF7F2] text-[#18110F]'
                  : 'border-[#F7B917]/50 bg-[#FEF3C7] text-[#680E17]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full ${
                  wibStatus.isOpen ? 'bg-[#15803D]' : 'bg-[#F7B917]'
                }`}
              />
              <span>{wibStatus.shortLabel}</span>
            </div>

            {/* Mobile compact WIB pill */}
            <div
              title={wibStatus.detailLabel}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE6DD] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-semibold text-[#18110F] whitespace-nowrap md:hidden"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  wibStatus.isOpen ? 'bg-[#15803D]' : 'bg-[#F7B917]'
                }`}
              />
              <span>
                {wibStatus.isOpen
                  ? `Buka s.d. ${formatHourDot(warkopData.operatingHours.closeHour)}`
                  : `Buka ${formatHourDot(warkopData.operatingHours.openHour)}`}
              </span>
            </div>

            {/* Ikon Keranjang dengan Counter Badge Merah */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Buka keranjang pesanan (${totalQty} item)`}
              className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ECE6DD] bg-white text-[#18110F] transition-colors hover:border-[#18110F]/30 hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E2E]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {totalQty > 0 && (
                <span className="tabular-price absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C41E2E] px-1 text-[11px] font-bold text-white">
                  {totalQty}
                </span>
              )}
            </button>

            {/* Tombol Pill Pesan WA (Desktop/Tablet) */}
            <a
              href={quickWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[#18110F] px-4 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C41E2E] sm:inline-flex"
            >
              <span>Pesan WA</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile Scrollable Quick-Pills */}
        <nav
          aria-label="Navigasi cepat mobile"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto border-t border-[#ECE6DD]/80 bg-white/95 px-4 py-2 lg:hidden"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#FEF3C7] text-[#680E17]'
                    : 'bg-[#FAF7F2] text-[#5C514B] hover:text-[#18110F]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Pill bar notifikasi tipis opsional di atas Hero (dapat ditutup) */}
      {!bannerDismissed && activeBannerText.trim().length > 0 && (
        <div className="mx-auto max-w-6xl px-3.5 pt-3 sm:px-6 sm:pt-4">
          <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#F7B917]/40 bg-[#FEF3C7]/90 px-3.5 py-2 text-xs font-semibold text-[#680E17] sm:rounded-full sm:px-4 sm:text-sm">
            <div className="flex min-w-0 items-center gap-2">
              {warkopData.isBusyMode ? (
                <Zap className="h-4 w-4 shrink-0 text-[#C41E2E]" aria-hidden="true" />
              ) : (
                <Flame className="h-4 w-4 shrink-0 text-[#C41E2E]" aria-hidden="true" />
              )}
              <span className="leading-snug sm:leading-normal">
                {activeBannerText}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Tutup pengumuman"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#680E17]/70 transition-colors hover:bg-[#680E17]/10 hover:text-[#680E17]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
