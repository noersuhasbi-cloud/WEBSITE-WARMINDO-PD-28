import {
  ArrowRight,
  Clock,
  MapPin,
  ReceiptText,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { warkopData } from '../config/warkopData';
import {
  HeroModularCollage,
  HeroTextSideAccent,
} from './GeometricBackdrop';
import {
  GeometricSideRail,
  HeroBottomLeftRing,
} from './GeometricSideRails';

interface HeroSectionProps {
  onScrollToMenu: () => void;
}

const TRUST_BENEFITS = [
  {
    icon: Clock,
    title: 'Buka 07.00 – 02.00',
    subtitle: 'Dari sarapan sampai lembur malam',
  },
  {
    icon: Store,
    title: 'Pesan Dulu, Langsung Ambil',
    subtitle: 'Chat dulu, sampai warung langsung siap',
  },
  {
    icon: ReceiptText,
    title: 'Struk & Nota Rapi',
    subtitle: 'Aman buat laporan kantor & acara',
  },
  {
    icon: ShieldCheck,
    title: 'Harga Asli Warung',
    subtitle: 'Lebih hemat, tanpa markup ojol',
  },
];

export function HeroSection({ onScrollToMenu }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-x-clip pt-5 pb-8 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      {/* Sisi Kiri: Preset C di kiri-atas + RingOutline tipis di kiri-bawah */}
      <GeometricSideRail
        variant="C"
        side="left"
        positionClass="top-8"
        mobileSubtle
      />
      <HeroBottomLeftRing />

      {/* Sisi Kanan: Preset A menempel tepi kanan menyambung kolase foto hero */}
      <GeometricSideRail
        variant="A"
        side="right"
        positionClass="top-12"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Split Dynamic Geometric Collage Hero (Sintesis MUSICDESK + CUBIX) */}
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Konten Editorial dengan aksen sudut lembut z-0 */}
          <div className="relative lg:col-span-6">
            <HeroTextSideAccent />

            <div className="relative z-10">
              <div className="surface-glass-card inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold tracking-wide text-[#18110F] card-shadow sm:px-3.5 sm:py-1.5 sm:text-xs">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#C41E2E]"
                />
                <span>WARMINDO · UTAN KAYU – MATRAMAN</span>
              </div>

              <h1 className="mt-4 text-[1.9rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#18110F] [text-wrap:balance] min-[390px]:text-[2.15rem] sm:mt-5 sm:text-5xl lg:text-[3.45rem]">
                Lapar Tengah Malam?
                <span className="mt-1 block">
                  Bubur Hangat &amp; Indomie{' '}
                  <span className="relative inline-block">
                    <span className="font-editorial font-normal tracking-normal text-[#C41E2E] italic">
                      Tanpa Antre.
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 14"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full sm:-bottom-1.5 sm:h-3"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 10.5C58 3.2 146 2.4 217 9.5"
                        stroke="#F7B917"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-[#5C514B] sm:mt-5 sm:text-base">
                Bubur Kacang Hijau, Ketan Hitam, dan Indomie racikan hangat di
                Utan Kayu–Galur Sari. Harga asli warung tanpa markup ojol, buka
                tiap hari sampai jam 02.00 WIB—bisa pesan satuan atau rame-rame.
              </p>

              {/* 2 Tombol Pill Utama */}
              <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={onScrollToMenu}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C41E2E] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#A31624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E2E] sm:min-h-[50px] sm:text-[15px]"
                >
                  <span>Pesan / Ambil Sendiri</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={warkopData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-glass-card inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-bold text-[#18110F] whitespace-nowrap card-shadow transition-colors duration-200 hover:border-[#18110F]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18110F] sm:min-h-[50px] sm:text-[15px]"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#C41E2E]"
                    aria-hidden="true"
                  />
                  <span>Buka Rute Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Kolase Modular Neo-Bauhaus (Foto Utama + Tile Geometris Merah-Kuning) */}
          <div className="lg:col-span-6">
            <HeroModularCollage />
          </div>
        </div>

        {/* Floating 4-Column Trust & Benefit Strip (Permukaan Lembut) */}
        <div className="surface-glass-card mt-7 rounded-2xl border p-4 card-shadow sm:mt-12 sm:rounded-[24px] sm:p-6">
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4 sm:gap-y-5 lg:grid-cols-4 lg:gap-6">
            {TRUST_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E] sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] leading-snug font-bold text-[#18110F] sm:text-sm">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#5C514B] sm:text-xs">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
