import { memo, useId } from 'react';

export type CornerDir = 'TL' | 'TR' | 'BL' | 'BR';
export type RailSide = 'left' | 'right';
export type RailVariant = 'A' | 'B' | 'C' | 'D';

export type BannerFill =
  | 'grad-gold-banner'
  | 'grad-gold-soft'
  | 'grad-crimson-banner'
  | 'grad-maroon-deep'
  | 'grad-blush-soft'
  | 'cream-warm'
  | 'cream-light';

interface GradIds {
  goldBanner: string;
  goldSoft: string;
  crimsonBanner: string;
  maroonDeep: string;
  blushSoft: string;
}

const CELL = 60;

function resolveFill(fill: BannerFill, ids: GradIds): string {
  switch (fill) {
    case 'grad-gold-banner':
      return `url(#${ids.goldBanner})`;
    case 'grad-gold-soft':
      return `url(#${ids.goldSoft})`;
    case 'grad-crimson-banner':
      return `url(#${ids.crimsonBanner})`;
    case 'grad-maroon-deep':
      return `url(#${ids.maroonDeep})`;
    case 'grad-blush-soft':
      return `url(#${ids.blushSoft})`;
    case 'cream-warm':
      return '#F5EAD6';
    case 'cream-light':
      return '#FAF0DC';
  }
}

function BannerGradientDefs({ ids }: { ids: GradIds }) {
  return (
    <defs>
      {/* grad-gold-banner: #FDE047 (0%) -> #FACC15 (50%) -> #F59E0B (100%) */}
      <linearGradient id={ids.goldBanner} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="50%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>

      {/* grad-gold-soft: #FEFCE8 (0%) -> #FEF08A (55%) -> #FDE68A (100%) */}
      <linearGradient id={ids.goldSoft} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FEFCE8" />
        <stop offset="55%" stopColor="#FEF08A" />
        <stop offset="100%" stopColor="#FDE68A" />
      </linearGradient>

      {/* grad-crimson-banner: #D92638 (0%) -> #B91C1C (50%) -> #881337 (100%) */}
      <linearGradient id={ids.crimsonBanner} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D92638" />
        <stop offset="50%" stopColor="#B91C1C" />
        <stop offset="100%" stopColor="#881337" />
      </linearGradient>

      {/* grad-maroon-deep: #9F1239 (0%) -> #881337 (55%) -> #5C0D18 (100%) */}
      <linearGradient id={ids.maroonDeep} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9F1239" />
        <stop offset="55%" stopColor="#881337" />
        <stop offset="100%" stopColor="#5C0D18" />
      </linearGradient>

      {/* grad-blush-soft: #FFF1F2 (0%) -> #FCE7E9 (60%) -> #FECDD3 (100%) */}
      <linearGradient id={ids.blushSoft} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF1F2" />
        <stop offset="60%" stopColor="#FCE7E9" />
        <stop offset="100%" stopColor="#FECDD3" />
      </linearGradient>
    </defs>
  );
}

/** 1. QuarterArc: Seperempat lingkaran penuh 60x60 (gap: 0) dengan arah sudut TL, TR, BL, BR */
export function QuarterArc({
  x,
  y,
  size = CELL,
  corner,
  fill,
  ids,
  opacity = 1,
}: {
  x: number;
  y: number;
  size?: number;
  corner: CornerDir;
  fill: BannerFill;
  ids: GradIds;
  opacity?: number;
}) {
  const x2 = x + size;
  const y2 = y + size;
  let d = '';
  switch (corner) {
    case 'TL':
      // Sudut siku di kiri-atas, lengkung menyapu ke kanan-bawah
      d = `M ${x} ${y} H ${x2} A ${size} ${size} 0 0 1 ${x} ${y2} Z`;
      break;
    case 'TR':
      // Sudut siku di kanan-atas, lengkung menyapu ke kiri-bawah
      d = `M ${x2} ${y} V ${y2} A ${size} ${size} 0 0 1 ${x} ${y} Z`;
      break;
    case 'BR':
      // Sudut siku di kanan-bawah, lengkung menyapu ke kiri-atas
      d = `M ${x2} ${y2} H ${x} A ${size} ${size} 0 0 1 ${x2} ${y} Z`;
      break;
    case 'BL':
      // Sudut siku di kiri-bawah, lengkung menyapu ke kanan-atas
      d = `M ${x} ${y2} V ${y} A ${size} ${size} 0 0 1 ${x2} ${y2} Z`;
      break;
  }
  return <path d={d} fill={resolveFill(fill, ids)} opacity={opacity} />;
}

/** 2. HalfDisc: Setengah lingkaran 60x120 (vertikal) atau 120x60 (horizontal) */
export function HalfDisc({
  x,
  y,
  orientation,
  flatEdge,
  fill,
  ids,
  opacity = 1,
}: {
  x: number;
  y: number;
  orientation: 'vertical' | 'horizontal';
  flatEdge: 'left' | 'right' | 'top' | 'bottom';
  fill: BannerFill;
  ids: GradIds;
  opacity?: number;
}) {
  const r = CELL;
  let d = '';
  if (orientation === 'vertical') {
    if (flatEdge === 'left') {
      // Sisi datar di kiri (x), melengkung ke kanan sejauh 60px, tinggi 120px
      d = `M ${x} ${y} A ${r} ${r} 0 0 1 ${x} ${y + r * 2} Z`;
    } else {
      // Sisi datar di kanan (x + 60), melengkung ke kiri sejauh 60px, tinggi 120px
      d = `M ${x + r} ${y} A ${r} ${r} 0 0 0 ${x + r} ${y + r * 2} Z`;
    }
  } else if (flatEdge === 'top') {
    // Sisi datar di atas (y), melengkung ke bawah sejauh 60px, lebar 120px
    d = `M ${x} ${y} A ${r} ${r} 0 0 0 ${x + r * 2} ${y} Z`;
  } else {
    // Sisi datar di bawah (y + 60), melengkung ke atas sejauh 60px, lebar 120px
    d = `M ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + r * 2} ${y + r} Z`;
  }

  return <path d={d} fill={resolveFill(fill, ids)} opacity={opacity} />;
}

/** 3. FullCircle: Lingkaran penuh 60x60 atau 120x120 di dalam sel grid */
export function FullCircle({
  x,
  y,
  diameter = CELL,
  fill,
  ids,
  opacity = 1,
}: {
  x: number;
  y: number;
  diameter?: number;
  fill: BannerFill;
  ids: GradIds;
  opacity?: number;
}) {
  const r = diameter / 2;
  return (
    <circle
      cx={x + r}
      cy={y + r}
      r={r}
      fill={resolveFill(fill, ids)}
      opacity={opacity}
    />
  );
}

/** 4. PetalBlock: Kotak 60x60 dengan dua sudut diagonal membulat penuh (gaya Musicdesk) */
export function PetalBlock({
  x,
  y,
  size = CELL,
  diagonal = 'TL-BR',
  fill,
  ids,
  opacity = 1,
}: {
  x: number;
  y: number;
  size?: number;
  diagonal?: 'TL-BR' | 'TR-BL';
  fill: BannerFill;
  ids: GradIds;
  opacity?: number;
}) {
  const x2 = x + size;
  const y2 = y + size;
  const d =
    diagonal === 'TL-BR'
      ? `M ${x} ${y2} A ${size} ${size} 0 0 1 ${x2} ${y} A ${size} ${size} 0 0 1 ${x} ${y2} Z`
      : `M ${x} ${y} A ${size} ${size} 0 0 1 ${x2} ${y2} A ${size} ${size} 0 0 1 ${x} ${y} Z`;
  return <path d={d} fill={resolveFill(fill, ids)} opacity={opacity} />;
}

/** 5. RingOutline: Cincin garis tipis presisi (stroke #B91C1C atau #F59E0B, strokeWidth 1.5, opacity 0.28) */
export function RingOutline({
  cx,
  cy,
  radius = 24,
  color = '#B91C1C',
  opacity = 0.28,
}: {
  cx: number;
  cy: number;
  radius?: number;
  color?: '#B91C1C' | '#F59E0B';
  opacity?: number;
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={radius}
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      opacity={opacity}
    />
  );
}

interface GeometricSideRailProps {
  variant: RailVariant;
  side: RailSide;
  /** Kelas posisi vertikal & opsional (misal: 'top-[6%]', 'bottom-28', 'top-12') */
  positionClass?: string;
  /** Skala lebih ringkas (misal untuk Preset A mini di Kupon) */
  compact?: boolean;
  /** Tambahan cincin aksen marun/emas */
  withRingAccent?: boolean;
  /** Opsi untuk tetap tampil lembut di mobile pada awal section */
  mobileSubtle?: boolean;
}

/**
 * Komponen klaster SVG Interlocking Bauhaus (60x60 grid, gap 0):
 * - Desktop lebar (xl >= 1280px): 2 kolom penuh 120px menempel flush left-0 / right-0
 * - Laptop menengah (lg 1024-1279px): skala ramping 75% (origin-left / origin-right) & opacity 0.75
 * - Tablet & Mobile (< 1024px): disembunyikan default (hidden lg:block), atau tampil ultra-ringan (opacity 0.25) bila mobileSubtle=true
 */
export const GeometricSideRail = memo(function GeometricSideRail({
  variant,
  side,
  positionClass = 'top-8',
  compact = false,
  withRingAccent = true,
  mobileSubtle = false,
}: GeometricSideRailProps) {
  const rawId = useId().replace(/:/g, '');
  const ids: GradIds = {
    goldBanner: `${rawId}-gb`,
    goldSoft: `${rawId}-gs`,
    crimsonBanner: `${rawId}-cb`,
    maroonDeep: `${rawId}-md`,
    blushSoft: `${rawId}-bs`,
  };

  const isLeft = side === 'left';
  const anchorClass = isLeft
    ? 'left-0 origin-left'
    : 'right-0 origin-right';

  // Preset D: Transisi horizontal ringan di area putih header (opacity 0.14–0.22)
  if (variant === 'D') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-0 select-none ${positionClass} ${
          isLeft ? 'left-4 sm:left-10' : 'right-4 sm:right-10'
        } hidden md:block`}
      >
        <svg
          width="240"
          height="120"
          viewBox="0 0 240 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-[180px] lg:w-[220px]"
        >
          <BannerGradientDefs ids={ids} />
          <FullCircle
            x={isLeft ? 0 : 120}
            y={0}
            diameter={120}
            fill="grad-gold-soft"
            ids={ids}
            opacity={0.22}
          />
          <QuarterArc
            x={isLeft ? 120 : 60}
            y={0}
            corner={isLeft ? 'BL' : 'BR'}
            fill="grad-blush-soft"
            ids={ids}
            opacity={0.2}
          />
          <PetalBlock
            x={isLeft ? 120 : 60}
            y={60}
            diagonal={isLeft ? 'TL-BR' : 'TR-BL'}
            fill="cream-warm"
            ids={ids}
            opacity={0.18}
          />
          <RingOutline
            cx={isLeft ? 204 : 36}
            cy={36}
            radius={22}
            color="#F59E0B"
            opacity={0.22}
          />
        </svg>
      </div>
    );
  }

  const visibilityClass = mobileSubtle
    ? 'hidden sm:block sm:opacity-25 sm:scale-[0.55] lg:opacity-75 lg:scale-75 xl:opacity-100 xl:scale-100'
    : 'hidden lg:block lg:opacity-75 lg:scale-75 xl:opacity-100 xl:scale-100';

  const compactScale = compact ? 'xl:scale-[0.82]' : '';

  // Preset A: 120x240 (2 cols x 4 rows) — Dominan Kuning Emas + S-Curve Krem/Blush + Aksen Marun Bibir Luar
  if (variant === 'A') {
    // outerCol = kolom yang menempel bibir luar layar; innerCol = kolom mengarah ke konten
    const outerX = isLeft ? 0 : CELL;
    const innerX = isLeft ? CELL : 0;

    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-0 select-none ${anchorClass} ${positionClass} ${visibilityClass} ${compactScale}`}
      >
        <svg
          width="120"
          height="240"
          viewBox="0 0 120 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <BannerGradientDefs ids={ids} />

          {/* Row 0-1 (outer): HalfDisc vertikal gradasi kuning emas (35% gold hero) */}
          <HalfDisc
            x={outerX}
            y={0}
            orientation="vertical"
            flatEdge={isLeft ? 'left' : 'right'}
            fill="grad-gold-banner"
            ids={ids}
            opacity={0.9}
          />

          {/* Row 0 (inner): FullCircle kuning lembut (50% soft balance) */}
          <FullCircle
            x={innerX}
            y={0}
            diameter={CELL}
            fill="grad-gold-soft"
            ids={ids}
            opacity={0.62}
          />

          {/* Row 1 (inner) + Row 2 (outer): 2 QuarterArc saling menyambung membentuk lengkungan S */}
          <QuarterArc
            x={innerX}
            y={CELL}
            corner={isLeft ? 'BL' : 'BR'}
            fill="cream-warm"
            ids={ids}
            opacity={0.62}
          />
          <QuarterArc
            x={outerX}
            y={CELL * 2}
            corner={isLeft ? 'TR' : 'TL'}
            fill="grad-blush-soft"
            ids={ids}
            opacity={0.68}
          />

          {/* Row 2 (inner): PetalBlock krem lembut */}
          <PetalBlock
            x={innerX}
            y={CELL * 2}
            diagonal={isLeft ? 'TL-BR' : 'TR-BL'}
            fill="grad-gold-soft"
            ids={ids}
            opacity={0.55}
          />

          {/* Row 3 (outer): QuarterArc merah marun spanduk di bibir luar layar (15% crimson anchor) */}
          <QuarterArc
            x={outerX}
            y={CELL * 3}
            corner={isLeft ? 'TL' : 'TR'}
            fill="grad-crimson-banner"
            ids={ids}
            opacity={0.9}
          />

          {/* Row 3 (inner): RingOutline tipis */}
          {withRingAccent && (
            <RingOutline
              cx={innerX + CELL / 2}
              cy={CELL * 3 + CELL / 2}
              radius={22}
              color="#B91C1C"
              opacity={0.28}
            />
          )}
        </svg>
      </div>
    );
  }

  // Preset B: 120x240 (2 cols x 4 rows) — Busur Interlock Dua Warna Merah-Marun & Kuning Emas (CUBIX)
  if (variant === 'B') {
    const outerX = isLeft ? 0 : CELL;
    const innerX = isLeft ? CELL : 0;

    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-0 select-none ${anchorClass} ${positionClass} ${visibilityClass} ${compactScale}`}
      >
        <svg
          width="120"
          height="240"
          viewBox="0 0 120 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <BannerGradientDefs ids={ids} />

          {/* Row 0 (outer): PetalBlock krem lembut */}
          <PetalBlock
            x={outerX}
            y={0}
            diagonal={isLeft ? 'TR-BL' : 'TL-BR'}
            fill="cream-warm"
            ids={ids}
            opacity={0.6}
          />

          {/* Row 0 (inner): RingOutline emas tipis */}
          <RingOutline
            cx={innerX + CELL / 2}
            cy={CELL / 2}
            radius={22}
            color="#F59E0B"
            opacity={0.28}
          />

          {/* Row 1 (outer) + Row 2 (outer): Interlocking QuarterArc Merah-Marun bertemu Kuning Emas membentuk setengah busur dua warna! */}
          <QuarterArc
            x={outerX}
            y={CELL}
            corner={isLeft ? 'BL' : 'BR'}
            fill="grad-crimson-banner"
            ids={ids}
            opacity={0.92}
          />
          <QuarterArc
            x={outerX}
            y={CELL * 2}
            corner={isLeft ? 'TL' : 'TR'}
            fill="grad-gold-banner"
            ids={ids}
            opacity={0.92}
          />

          {/* Row 1 (inner): QuarterArc blush lembut penyeimbang */}
          <QuarterArc
            x={innerX}
            y={CELL}
            corner={isLeft ? 'TL' : 'TR'}
            fill="grad-blush-soft"
            ids={ids}
            opacity={0.62}
          />

          {/* Row 2 (inner): PetalBlock krem-kuning lembut */}
          <PetalBlock
            x={innerX}
            y={CELL * 2}
            diagonal={isLeft ? 'TL-BR' : 'TR-BL'}
            fill="grad-gold-soft"
            ids={ids}
            opacity={0.58}
          />

          {/* Row 3 (outer): FullCircle kuning lembut */}
          <FullCircle
            x={outerX}
            y={CELL * 3}
            diameter={CELL}
            fill="grad-gold-soft"
            ids={ids}
            opacity={0.65}
          />

          {/* Row 3 (inner): Aksen titik marun kecil elegan */}
          <FullCircle
            x={innerX + 21}
            y={CELL * 3 + 21}
            diameter={18}
            fill="grad-maroon-deep"
            ids={ids}
            opacity={0.85}
          />
        </svg>
      </div>
    );
  }

  // Preset C: 90x210 (1 kolom ramping editorial untuk sisi berlawanan agar asimetris dinamis)
  const colX = isLeft ? 0 : 30;
  const accentX = isLeft ? 64 : 8;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 select-none ${anchorClass} ${positionClass} ${visibilityClass} ${compactScale}`}
    >
      <svg
        width="90"
        height="210"
        viewBox="0 0 90 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <BannerGradientDefs ids={ids} />

        {/* Baris 1: PetalBlock kuning lembut */}
        <PetalBlock
          x={colX}
          y={0}
          size={CELL}
          diagonal={isLeft ? 'TL-BR' : 'TR-BL'}
          fill="grad-gold-soft"
          ids={ids}
          opacity={0.68}
        />

        {/* Baris 2: FullCircle blush marun transparan */}
        <FullCircle
          x={colX}
          y={CELL}
          diameter={CELL}
          fill="grad-blush-soft"
          ids={ids}
          opacity={0.65}
        />

        {/* Titik aksen kecil marun/emas 18px di sisi dalam */}
        <FullCircle
          x={accentX}
          y={CELL + 21}
          diameter={18}
          fill="grad-crimson-banner"
          ids={ids}
          opacity={0.85}
        />

        {/* Baris 3: QuarterArc krem lembut */}
        <QuarterArc
          x={colX}
          y={CELL * 2}
          corner={isLeft ? 'TL' : 'TR'}
          fill="cream-warm"
          ids={ids}
          opacity={0.6}
        />

        {/* Cincin garis tipis di bawah */}
        {withRingAccent && (
          <RingOutline
            cx={colX + CELL / 2}
            cy={CELL * 3 + 6}
            radius={18}
            color="#F59E0B"
            opacity={0.28}
          />
        )}
      </svg>
    </div>
  );
});

/**
 * Cincin RingOutline tipis standalone khusus aksen kiri-bawah Hero
 * agar teks headline tetap 100% lega.
 */
export const HeroBottomLeftRing = memo(function HeroBottomLeftRing() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-10 left-4 z-0 hidden select-none lg:block"
    >
      <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <RingOutline cx={44} cy={44} radius={34} color="#B91C1C" opacity={0.26} />
        <RingOutline cx={44} cy={44} radius={18} color="#F59E0B" opacity={0.28} />
      </svg>
    </div>
  );
});
