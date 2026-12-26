import { memo } from 'react';
import { Star } from 'lucide-react';
import { warkopData } from '../config/warkopData';
import { ResilientImage } from './ResilientImage';

/**
 * Lapisan ambient radial gradient lembut di seluruh halaman (z-0 pointer-events-none).
 * Tanpa blur-3xl berat agar tetap ringan 60fps, dan nonaktif di layar kecil untuk performa mobile maksimal.
 */
export const PageAmbientBackdrop = memo(function PageAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden select-none md:block"
    >
      <div
        className="absolute -top-32 right-[-10%] h-[680px] w-[680px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(247, 185, 23, 0.13) 0%, rgba(247, 185, 23, 0.04) 42%, rgba(247, 185, 23, 0) 70%)',
        }}
      />
      <div
        className="absolute top-[36%] left-[-14%] h-[640px] w-[640px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(196, 30, 46, 0.07) 0%, rgba(196, 30, 46, 0.02) 45%, rgba(196, 30, 46, 0) 70%)',
        }}
      />
      <div
        className="absolute right-[-8%] bottom-[12%] h-[620px] w-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(247, 185, 23, 0.11) 0%, rgba(196, 30, 46, 0.04) 45%, rgba(255, 253, 245, 0) 72%)',
        }}
      />
    </div>
  );
});

/**
 * Aksen Neo-Bauhaus sangat lembut di sisi kiri Hero (belakang headline)
 * menggunakan penyeimbang Soft Cream-Gold (#FDE6B0) & Blush (#F8D5CE).
 */
export function HeroTextSideAccent() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 -left-8 z-0 hidden select-none sm:block"
    >
      <svg
        width="184"
        height="184"
        viewBox="0 0 184 184"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-70"
      >
        {/* Quarter-Circle 90 deg Soft Cream-Gold */}
        <path d="M0 0H92A92 92 0 0 1 0 92V0Z" fill="#FDE6B0" fillOpacity="0.55" />
        {/* Full Circle Soft Blush */}
        <circle cx="122" cy="42" r="24" fill="#F8D5CE" fillOpacity="0.55" />
        {/* Semi-Circle 180 deg hairline accent */}
        <path
          d="M16 132A38 38 0 0 1 92 132H16Z"
          fill="#FDE6B0"
          fillOpacity="0.38"
        />
      </svg>
    </div>
  );
}

/**
 * Kolase Modular Neo-Bauhaus Sisi Kanan Hero (Sintesis CUBIX + MUSICDESK):
 * Memadukan foto sajian kuliner utama dengan 4 primitif geometris presisi:
 * Quarter-Circle (90°), Semi-Circle (180°), Full Circle, dan Organic Leaf.
 */
export const HeroModularCollage = memo(function HeroModularCollage() {
  return (
    <div className="relative z-10">
      {/* Ornamen latar sudut belakang grid (z-0, tampil mulai sm ke atas agar mobile tetap bersih) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -right-5 z-0 hidden h-28 w-28 rounded-tl-[56px] rounded-br-[56px] bg-[#FDE6B0]/70 select-none sm:-top-6 sm:-right-6 sm:block sm:h-36 sm:w-36"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -left-4 z-0 hidden h-24 w-24 rounded-full bg-[#F8D5CE]/75 select-none sm:-bottom-6 sm:-left-6 sm:block sm:h-28 sm:w-28"
      />

      {/* Grid Modular 12-Kolom (Mobile: foto ringkas + bar jam buka; sm+/Desktop: kolase modular lengkap) */}
      <div className="relative z-10 grid grid-cols-12 gap-2.5 sm:gap-3.5">
        {/* Baris Atas: 3 Tile Geometris Presisi (tile dekoratif khusus sm+ agar mobile tidak memanjang) */}
        <div
          aria-hidden="true"
          className="col-span-4 hidden aspect-[5/3] overflow-hidden rounded-[20px] border border-[#EEDCC8]/80 bg-white/95 p-2 card-shadow sm:block"
        >
          <svg
            viewBox="0 0 160 96"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="pd28GoldSunA" x1="0" y1="0" x2="160" y2="96" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="55%" stopColor="#F7B917" />
                <stop offset="100%" stopColor="#E59A0D" />
              </linearGradient>
              <linearGradient id="pd28CrimsonA" x1="0" y1="0" x2="160" y2="96" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#C41E2E" />
                <stop offset="55%" stopColor="#9A1623" />
                <stop offset="100%" stopColor="#5E0D17" />
              </linearGradient>
            </defs>
            {/* Quarter-Circle 90° Golden Sun */}
            <path d="M0 96V0A96 96 0 0 1 96 96H0Z" fill="url(#pd28GoldSunA)" />
            {/* Full Circle Crimson Maroon */}
            <circle cx="126" cy="36" r="24" fill="url(#pd28CrimsonA)" />
            {/* Soft Cream dot */}
            <circle cx="126" cy="76" r="10" fill="#FDE6B0" />
          </svg>
        </div>

        {/* Tile Tengah Atas: Organic Leaf Tile bergradasi Crimson Maroon */}
        <div className="grad-crimson-maroon col-span-12 flex items-center justify-between overflow-hidden rounded-2xl px-4 py-2.5 text-white card-shadow sm:col-span-5 sm:rounded-tl-[52px] sm:rounded-tr-[14px] sm:rounded-br-[52px] sm:rounded-bl-[14px]">
          <div className="min-w-0 leading-tight">
            <span className="block text-[10px] font-bold tracking-[0.14em] text-[#FDE047] uppercase">
              Buka Tiap Hari
            </span>
            <span className="tabular-price mt-0.5 block text-sm font-extrabold sm:text-base">
              07.00 – 02.00 WIB
            </span>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F7B917] text-xs font-extrabold text-[#18110F]">
            {warkopData.brandBadge}
          </span>
        </div>

        {/* Tile Kanan Atas: Semi-Circle 180° Warm Sunset Blend (sm+) */}
        <div
          aria-hidden="true"
          className="col-span-3 hidden aspect-[4/3] overflow-hidden rounded-[20px] border border-[#EEDCC8]/80 bg-[#FEF6E4] p-1.5 card-shadow sm:block sm:aspect-auto"
        >
          <svg
            viewBox="0 0 112 96"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="pd28SunsetA" x1="0" y1="0" x2="112" y2="96" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F7B917" />
                <stop offset="50%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#B81D24" />
              </linearGradient>
            </defs>
            {/* Semi-Circle 180° */}
            <path d="M8 84A48 48 0 0 1 104 84H8Z" fill="url(#pd28SunsetA)" />
            <circle cx="56" cy="22" r="10" fill="#F8D5CE" />
          </svg>
        </div>

        {/* Baris Utama: Foto Sajian Kuliner Utama (ringkas 16:10 di mobile, 9 kolom di sm+) */}
        <div className="col-span-12 overflow-hidden rounded-[22px] border border-[#EEDCC8]/80 bg-white/95 p-1.5 card-shadow sm:col-span-9 sm:rounded-[28px] sm:p-2 md:bg-white/92 md:backdrop-blur-md">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#18110F] sm:aspect-[16/12] sm:rounded-[22px]">
            <ResilientImage
              src={warkopData.heroImageUrl}
              alt="Sajian Indomie telur setengah matang hangat, bubur kacang hijau ketan hitam, kopi hitam, dan es teh manis Warkop PD 28"
              fallbackLabel="Sajian Hangat Warkop PD 28"
              eager
              className="h-full w-full object-cover"
            />

            {/* Floating Micro-Card 1: Sudut Kanan Atas */}
            <div className="absolute top-2.5 right-2.5 max-w-[85%] rounded-full border border-white/80 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#18110F] sm:top-3 sm:right-3 sm:px-3 sm:py-1.5 sm:text-[11px] md:backdrop-blur-md">
              Harga Asli Warung · Tanpa Markup
            </div>

            {/* Floating Micro-Card 2: Sudut Kiri Bawah */}
            <div className="absolute bottom-2.5 left-2.5 flex max-w-[90%] items-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-2.5 py-1.5 text-[#18110F] sm:bottom-3 sm:left-3 sm:px-3 sm:py-2 md:backdrop-blur-md">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E] sm:h-7 sm:w-7">
                <Star
                  className="h-3.5 w-3.5 fill-[#F7B917] text-[#F7B917]"
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-extrabold text-[#18110F] sm:text-xs">
                  4.9 · Favorit Utan Kayu–Matraman
                </p>
                <p className="truncate text-[10px] font-medium text-[#5C514B] sm:text-[11px]">
                  Bubur Hangat · Indomie · Kopi
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Samping Kanan (khusus sm+/Desktop agar mobile tidak terlalu tinggi) */}
        <div
          aria-hidden="true"
          className="col-span-3 hidden sm:grid sm:grid-cols-1 sm:gap-3.5"
        >
          {/* Tile 1: Organic Leaf Golden Sun + Inner Full Circle */}
          <div className="grad-golden-sun flex items-center justify-center rounded-tl-[56px] rounded-tr-[14px] rounded-br-[56px] rounded-bl-[14px] p-3 card-shadow">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/92 text-xs font-extrabold text-[#680E17] shadow-xs">
              100%
            </div>
          </div>

          {/* Tile 2: Dual Quarter-Circle + Semi-Circle Modular SVG */}
          <div className="overflow-hidden rounded-[22px] border border-[#EEDCC8]/80 bg-white/92 p-2 card-shadow md:backdrop-blur-md">
            <svg
              viewBox="0 0 110 120"
              className="h-full max-h-[84px] w-full sm:max-h-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="pd28CrimsonB" x1="0" y1="0" x2="110" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#C41E2E" />
                  <stop offset="55%" stopColor="#9A1623" />
                  <stop offset="100%" stopColor="#5E0D17" />
                </linearGradient>
                <linearGradient id="pd28GoldSunB" x1="0" y1="0" x2="110" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FDE047" />
                  <stop offset="55%" stopColor="#F7B917" />
                  <stop offset="100%" stopColor="#E59A0D" />
                </linearGradient>
              </defs>
              {/* Top Quarter-Circle Crimson */}
              <path d="M4 4H60A56 56 0 0 1 4 60V4Z" fill="url(#pd28CrimsonB)" />
              {/* Right Blush Circle */}
              <circle cx="84" cy="34" r="20" fill="#F8D5CE" />
              {/* Bottom Quarter-Circle Golden Sun */}
              <path d="M106 116H46A60 60 0 0 1 106 56V116Z" fill="url(#pd28GoldSunB)" />
              {/* Accent Cream Circle */}
              <circle cx="24" cy="94" r="14" fill="#FDE6B0" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
});

/**
 * Aksen sudut Neo-Bauhaus editorial halus untuk section berkanvas terang.
 * Menggunakan warna penyeimbang #FDE6B0 & #F8D5CE dengan opacity rendah (z-0 pointer-events-none).
 */
export function EditorialSectionCorner({
  position = 'top-right',
}: {
  position?: 'top-right' | 'bottom-left' | 'top-left';
}) {
  const positionClass =
    position === 'top-right'
      ? 'top-4 right-0'
      : position === 'bottom-left'
        ? 'bottom-4 left-0'
        : 'top-4 left-0';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 hidden select-none md:block ${positionClass}`}
    >
      {position === 'top-right' && (
        <svg
          width="170"
          height="170"
          viewBox="0 0 170 170"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-55"
        >
          <path d="M170 0H85A85 85 0 0 0 170 85V0Z" fill="#FDE6B0" />
          <circle cx="56" cy="54" r="22" fill="#F8D5CE" fillOpacity="0.7" />
          <path
            d="M170 100A44 44 0 0 0 126 144H170V100Z"
            fill="#F8D5CE"
            fillOpacity="0.65"
          />
        </svg>
      )}

      {position === 'bottom-left' && (
        <svg
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-55"
        >
          <path d="M0 160V76A84 84 0 0 1 84 160H0Z" fill="#F8D5CE" fillOpacity="0.7" />
          <circle cx="106" cy="112" r="20" fill="#FDE6B0" />
          <path
            d="M16 58A32 32 0 0 1 80 58H16Z"
            fill="#FDE6B0"
            fillOpacity="0.65"
          />
        </svg>
      )}

      {position === 'top-left' && (
        <svg
          width="156"
          height="156"
          viewBox="0 0 156 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-50"
        >
          <path d="M0 0H78A78 78 0 0 1 0 78V0Z" fill="#FDE6B0" />
          <circle cx="104" cy="40" r="18" fill="#F8D5CE" />
        </svg>
      )}
    </div>
  );
}

/**
 * Motif geometris emas halus (z-0 pointer-events-none) khusus blok gelap
 * Menu Rahasia (#680E17 / Crimson Maroon Gradient) dan Struk Digital B2B (#18110F).
 */
export const DarkBlockGoldMotif = memo(function DarkBlockGoldMotif({
  variant = 'maroon',
}: {
  variant?: 'maroon' | 'espresso';
}) {
  if (variant === 'espresso') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {/* Top-right fine gold quarter-circle & circle */}
        <svg
          width="180"
          height="180"
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -top-6 -right-6 opacity-20"
        >
          <path d="M180 0H72A108 108 0 0 0 180 108V0Z" stroke="#F7B917" strokeWidth="1.5" />
          <path d="M180 0H116A64 64 0 0 0 180 64V0Z" fill="#F7B917" fillOpacity="0.22" />
          <circle cx="64" cy="112" r="18" stroke="#FDE047" strokeWidth="1.2" />
        </svg>

        {/* Bottom-left organic leaf & semi-circle */}
        <svg
          width="170"
          height="150"
          viewBox="0 0 170 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -bottom-6 -left-6 opacity-16"
        >
          <path d="M0 150V66A84 84 0 0 1 84 150H0Z" fill="#F7B917" fillOpacity="0.25" />
          <path d="M36 150A54 54 0 0 1 144 150H36Z" stroke="#F7B917" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-right Neo-Bauhaus gold geometry for Crimson Maroon Spotlight */}
      <svg
        width="260"
        height="220"
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-6 -right-6 opacity-25"
      >
        <path d="M260 0H128A132 132 0 0 0 260 132V0Z" fill="#F7B917" fillOpacity="0.28" />
        <path d="M260 0H92A168 168 0 0 0 260 168V0Z" stroke="#FDE047" strokeWidth="1.5" />
        <circle cx="96" cy="64" r="24" stroke="#F7B917" strokeWidth="1.5" />
        <circle cx="96" cy="64" r="10" fill="#F7B917" fillOpacity="0.45" />
      </svg>

      {/* Bottom-left subtle gold semi-circle & quarter-circle */}
      <svg
        width="220"
        height="180"
        viewBox="0 0 220 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-8 -left-8 opacity-20"
      >
        <path d="M0 180V74A106 106 0 0 1 106 180H0Z" fill="#F7B917" fillOpacity="0.24" />
        <path d="M62 180A68 68 0 0 1 198 180H62Z" stroke="#FDE047" strokeWidth="1.2" />
      </svg>
    </div>
  );
});
