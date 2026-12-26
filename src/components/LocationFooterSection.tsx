import {
  Armchair,
  ArrowRight,
  ArrowUp,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Navigation,
  ReceiptText,
} from 'lucide-react';
import { warkopData } from '../config/warkopData';
import { buildWhatsAppUrl, WibStatus } from '../utils/warkopHelpers';
import { DarkBlockGoldMotif } from './GeometricBackdrop';
import { GeometricSideRail } from './GeometricSideRails';

interface LocationFooterSectionProps {
  wibStatus: WibStatus;
}

export function LocationFooterSection({
  wibStatus,
}: LocationFooterSectionProps) {
  const quickWaHref = buildWhatsAppUrl(
    `Halo ${warkopData.brandName}, saya mau tanya info menu / lokasi warung.`,
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Bento Lokasi & Google Maps */}
      <section
        id="lokasi"
        className="scroll-mt-28 relative overflow-x-clip py-10 sm:py-14 md:py-24 lg:scroll-mt-20"
      >
        {/* Area putih samping judul Lokasi: Preset D sangat halus */}
        <GeometricSideRail
          variant="D"
          side="right"
          positionClass="top-6"
        />

        {/* Sisi Kiri (sejajar judul Lokasi & kartu peta): Preset B interlock merah-kuning */}
        <GeometricSideRail
          variant="B"
          side="left"
          positionClass="top-24"
          mobileSubtle
        />

        {/* Sisi Kanan (sejajar kartu Alamat & Patokan, berhenti bersih jauh di atas tombol WA melayang): Preset A */}
        <GeometricSideRail
          variant="A"
          side="right"
          positionClass="top-36"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#C41E2E] uppercase sm:text-xs">
              Lokasi &amp; Jam Operasional
            </p>
            <h2 className="mt-1.5 text-[1.75rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#18110F] [text-wrap:balance] sm:mt-2 sm:text-4xl">
              Mampir Langsung atau Ambil Pesanan{' '}
              <span className="font-editorial font-normal tracking-normal text-[#C41E2E] italic">
                di Utan Kayu
              </span>
            </h2>
            <p className="mt-2 text-[14px] text-[#5C514B] sm:mt-2.5 sm:text-[15px]">
              Area Utan Kayu – Galur Sari – Matraman, Jakarta Timur (terjangkau
              3–10 menit dari Puskesmas Matraman &amp; kawasan kos sekitar).
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-12">
            {/* Peta Google Maps Responsif */}
            <div className="surface-glass-card overflow-hidden rounded-[22px] border p-2 card-shadow sm:rounded-[28px] lg:col-span-7">
              <iframe
                title={`Peta lokasi ${warkopData.brandName}`}
                src={warkopData.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[240px] w-full rounded-[16px] border-0 sm:h-[380px] sm:rounded-[22px] lg:h-full lg:min-h-[420px]"
                allowFullScreen
              />
            </div>

            {/* Kartu Info Praktis Warung */}
            <div className="surface-glass-card flex flex-col justify-between rounded-[22px] border p-5 card-shadow sm:rounded-[28px] sm:p-7 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-[#5C514B] uppercase">
                      Alamat &amp; Patokan
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#18110F]">
                      {warkopData.addressText}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C514B]">
                      {warkopData.landmarkText}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#ECE6DD] pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-[#5C514B] uppercase">
                      Jam Operasional
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#18110F]">
                      {warkopData.operatingHours.displayText}
                    </p>
                    <p
                      className={`mt-0.5 text-xs font-semibold ${
                        wibStatus.isOpen ? 'text-[#15803D]' : 'text-[#C41E2E]'
                      }`}
                    >
                      {wibStatus.detailLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#ECE6DD] pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E]">
                    <Armchair className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-[#5C514B] uppercase">
                      Tempat Duduk
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#18110F]">
                      {warkopData.seatingInfo}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#ECE6DD] pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E]">
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-[#5C514B] uppercase">
                      Pembayaran &amp; Nota
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#18110F]">
                      {warkopData.paymentMethods}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5C514B]">
                      <ReceiptText
                        className="h-3.5 w-3.5 shrink-0 text-[#C41E2E]"
                        aria-hidden="true"
                      />
                      <span>{warkopData.posReceiptNote}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={warkopData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#18110F] px-4 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#C41E2E]"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Buka Maps</span>
                </a>
                <a
                  href={quickWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Chat Kasir WA</span>
                </a>
              </div>
            </div>
          </div>

          {/* Dark Impact Strip (#18110F) dengan Motif Emas Halus + 3 Angka Ringkas */}
          <div className="relative mt-9 overflow-hidden rounded-[24px] bg-[#18110F] px-5 py-6 text-white sm:mt-12 sm:rounded-[28px] sm:px-8 sm:py-8 lg:px-10">
            <DarkBlockGoldMotif variant="espresso" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-5 sm:gap-6 lg:grid-cols-12">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-6 lg:col-span-8">
                <div>
                  <p className="tabular-price text-base font-extrabold tracking-tight text-[#F7B917] min-[390px]:text-lg sm:text-3xl">
                    07.00–02.00
                  </p>
                  <p className="mt-1 text-[11px] leading-snug font-medium text-white/75 sm:text-sm">
                    Buka Tiap Hari (WIB)
                  </p>
                </div>

                <div className="border-l border-white/12 pl-2.5 sm:pl-6">
                  <p className="tabular-price text-base font-extrabold tracking-tight text-[#F7B917] min-[390px]:text-lg sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] leading-snug font-medium text-white/75 sm:text-sm">
                    Harga Asli Warung
                  </p>
                </div>

                <div className="border-l border-white/12 pl-2.5 sm:pl-6">
                  <p className="tabular-price text-base font-extrabold tracking-tight text-[#F7B917] min-[390px]:text-lg sm:text-3xl">
                    25–100+
                  </p>
                  <p className="mt-1 text-[11px] leading-snug font-medium text-white/75 sm:text-sm">
                    Siap Pesanan Ramean
                  </p>
                </div>
              </div>

              <div className="flex lg:col-span-4 lg:justify-end">
                <a
                  href={quickWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C41E2E] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#A31624] lg:w-auto"
                >
                  <span>Pesan Sekarang via WA</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean White Footer (pb-24 agar aman dari Smart Bottom Bar & iPhone safe area di mobile) */}
      <footer className="relative z-10 border-t border-[#EEDCC8]/80 bg-white/96 pt-8 pb-[calc(6rem+env(safe-area-inset-bottom))] text-[#18110F] sm:pt-10 sm:pb-12 md:bg-white/92 md:backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7B917] text-sm font-extrabold text-[#18110F]">
              {warkopData.brandBadge}
            </span>
            <div>
              <p className="text-base font-extrabold tracking-tight text-[#18110F]">
                {warkopData.brandName} — {warkopData.tagline}
              </p>
              <p className="text-xs text-[#5C514B]">
                Utan Kayu – Galur Sari – Matraman, Jakarta Timur ·{' '}
                {warkopData.operatingHours.displayText}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-[#5C514B]">
            <a href="#menu" className="hover:text-[#18110F]">
              Menu
            </a>
            <a href="#menu-rahasia" className="hover:text-[#18110F]">
              Menu Rahasia
            </a>
            <a href="#jumat-berkah" className="hover:text-[#18110F]">
              Jumat Berkah
            </a>
            <a href="#porsi-gantung" className="hover:text-[#18110F]">
              Porsi Gantung
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#ECE6DD] bg-[#FAF7F2] px-4 py-1.5 text-xs font-bold text-[#18110F] transition-colors hover:border-[#18110F]/30 hover:bg-white"
            >
              <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Ke Atas</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
