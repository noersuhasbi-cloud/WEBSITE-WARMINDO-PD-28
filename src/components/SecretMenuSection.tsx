import { Plus, Share2 } from 'lucide-react';
import { SecretMenuItem, warkopData } from '../config/warkopData';
import {
  buildShareWhatsAppUrl,
  formatRupiah,
} from '../utils/warkopHelpers';
import { ResilientImage } from './ResilientImage';
import { DarkBlockGoldMotif } from './GeometricBackdrop';
import { GeometricSideRail } from './GeometricSideRails';

interface SecretMenuSectionProps {
  onSelectSecretItem: (item: SecretMenuItem) => void;
}

export function SecretMenuSection({
  onSelectSecretItem,
}: SecretMenuSectionProps) {
  const buildSingleShareHref = (item: SecretMenuItem) =>
    buildShareWhatsAppUrl(
      [
        `Eh, ternyata *${warkopData.brandName}* (Utan Kayu – Matraman) punya Menu Rahasia yang gak ada di spanduk:`,
        ``,
        `*${item.name}* (${formatRupiah(item.price)}) — ${item.tagline}.`,
        ``,
        `Yuk mampir atau pesan bareng, buka sampai jam 2 pagi!`,
      ].join('\n'),
    );

  const shareAllHref = buildShareWhatsAppUrl(
    [
      `Eh, ternyata *${warkopData.brandName}* (Utan Kayu – Matraman) punya *Menu Rahasia* yang gak ditulis di spanduk!`,
      ``,
      ...warkopData.secretMenuItems.map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${formatRupiah(item.price)}) — ${item.tagline}`,
      ),
      ``,
      `Yuk cobain mampir atau pesan bareng, buka sampai jam 2 pagi!`,
    ].join('\n'),
  );

  return (
    <section
      id="menu-rahasia"
      className="scroll-mt-28 relative overflow-x-clip py-10 sm:py-14 md:py-24 lg:scroll-mt-20"
    >
      {/* Sisi Kiri & Kanan: Preset A (Kuning Emas Spanduk + RingOutline Marun) kontras di samping kartu marun */}
      <GeometricSideRail
        variant="A"
        side="left"
        positionClass="top-1/2 -translate-y-1/2"
        withRingAccent
        mobileSubtle
      />
      <GeometricSideRail
        variant="A"
        side="right"
        positionClass="top-1/2 -translate-y-1/2"
        withRingAccent
      />

      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Satu kontainer melengkung besar bergradasi Crimson Maroon + Motif Geometris Emas Halus */}
        <div className="grad-crimson-maroon relative overflow-hidden rounded-[24px] px-4 py-8 text-white card-shadow sm:rounded-[32px] sm:px-8 sm:py-12 lg:px-10 lg:py-14">
          <DarkBlockGoldMotif variant="maroon" />

          {/* Header Spotlight */}
          <div className="relative z-10 flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-[#F7B917] px-3 py-1 text-[10px] font-extrabold tracking-[0.12em] text-[#18110F] uppercase sm:px-3.5 sm:text-[11px]">
                Khusus Pembuka Website
              </span>

              <h2 className="mt-3 text-[1.75rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-white [text-wrap:balance] sm:mt-4 sm:text-4xl">
                Menu Rahasia PD 28 —{' '}
                <span className="font-editorial font-normal tracking-normal text-[#F7B917] italic">
                  Tidak Ada di Spanduk
                </span>
              </h2>

              <p className="mt-2.5 text-[14px] leading-relaxed text-white/85 sm:mt-3 sm:text-[15px]">
                Cukup tunjukkan layar HP ke kasir saat mampir di Utan
                Kayu–Matraman, atau tambahkan langsung ke keranjang pesanan WA
                kamu.
              </p>
            </div>

            <a
              href={shareAllHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-white hover:text-[#680E17] sm:min-h-[44px] md:backdrop-blur-xs"
            >
              <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Bagikan Semua ke WA Teman</span>
            </a>
          </div>

          {/* 3 Kartu Putih Bersih: Horizontal Snap Carousel (76vw) di mobile & 3 Kolom di desktop */}
          <div className="no-scrollbar relative z-10 -mx-4 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:mt-8 sm:gap-4 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {warkopData.secretMenuItems.map((item, idx) => (
              <article
                key={item.id}
                className="flex w-[76vw] max-w-[300px] shrink-0 snap-center flex-col overflow-hidden rounded-[20px] bg-white text-[#18110F] card-shadow sm:w-[80vw] sm:max-w-[330px] sm:rounded-[22px] md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF7F2] sm:aspect-[4/3]">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#680E17] sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px] md:backdrop-blur-xs">
                    Rahasia 0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[11px] font-bold text-[#C41E2E] sm:text-xs">
                    {item.tagline}
                  </p>
                  <h3 className="mt-1 text-base leading-snug font-extrabold tracking-[-0.015em] text-[#18110F] sm:text-lg">
                    {item.name}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-[#5C514B] sm:mt-1.5 sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#ECE6DD] pt-3.5 sm:mt-4 sm:pt-4">
                    <span className="tabular-price text-base font-extrabold text-[#18110F] sm:text-lg">
                      {formatRupiah(item.price)}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={buildSingleShareHref(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Share ke teman via WA"
                        aria-label={`Bagikan ${item.name} ke teman via WA`}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#ECE6DD] bg-[#FAF7F2] text-[#18110F] transition-colors hover:border-[#18110F]/30 hover:bg-white"
                      >
                        <Share2 className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectSecretItem(item)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full bg-[#C41E2E] px-4 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#A31624]"
                      >
                        <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Tambah</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
