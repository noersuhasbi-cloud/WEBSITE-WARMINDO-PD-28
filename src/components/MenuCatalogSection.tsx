import {
  ArrowUpRight,
  CheckCircle2,
  CupSoda,
  Flame,
  LayoutGrid,
  Minus,
  Plus,
  SlidersHorizontal,
  Soup,
  Users,
  Utensils,
} from 'lucide-react';
import { MenuCategory, MenuItem, warkopData } from '../config/warkopData';
import { CartEntry, formatRupiah } from '../utils/warkopHelpers';
import { ResilientImage } from './ResilientImage';
import { GeometricSideRail } from './GeometricSideRails';

interface MenuCatalogSectionProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  onQuickAddItem: (item: MenuItem) => void;
  onQuickDecrementItem: (item: MenuItem) => void;
  onOpenCustomModal: (item: MenuItem) => void;
  cartItems: CartEntry[];
}

const CATEGORY_CARDS: Array<{
  id: MenuCategory;
  label: string;
  subtitle: string;
  tintClass: string;
  icon: typeof LayoutGrid;
}> = [
  {
    id: 'Semua',
    label: 'Semua Menu',
    subtitle: 'Lengkap 16 item',
    tintClass: 'bg-white',
    icon: LayoutGrid,
  },
  {
    id: 'Bubur Spesial',
    label: 'Bubur Spesial',
    subtitle: 'Burjo & Ketan',
    tintClass: 'bg-[#FEF3C7]/65',
    icon: Soup,
  },
  {
    id: 'Mie & Telur',
    label: 'Mie & Telur',
    subtitle: 'Indomie racikan',
    tintClass: 'bg-[#FFF1F2]/75',
    icon: Flame,
  },
  {
    id: 'Roti & Camilan',
    label: 'Roti & Camilan',
    subtitle: 'Panggang hangat',
    tintClass: 'bg-[#FAF3E6]',
    icon: Utensils,
  },
  {
    id: 'Minuman',
    label: 'Minuman',
    subtitle: 'Kopi, Es Teh, Soda',
    tintClass: 'bg-[#F1F7F4]',
    icon: CupSoda,
  },
];

export function MenuCatalogSection({
  selectedCategory,
  onSelectCategory,
  onQuickAddItem,
  onQuickDecrementItem,
  onOpenCustomModal,
  cartItems,
}: MenuCatalogSectionProps) {
  const filteredItems =
    selectedCategory === 'Semua'
      ? warkopData.menuItems
      : warkopData.menuItems.filter((item) => item.category === selectedCategory);

  const qtyByItemId = new Map<string, number>();
  for (const entry of cartItems) {
    qtyByItemId.set(
      entry.itemId,
      (qtyByItemId.get(entry.itemId) ?? 0) + entry.quantity,
    );
  }

  return (
    <section
      id="menu"
      className="scroll-mt-28 relative overflow-x-clip pt-10 pb-8 sm:pt-14 sm:pb-10 md:pt-24 md:pb-16 lg:scroll-mt-20"
    >
      {/* Band 1 (top 6% — sejajar filter & baris Bubur): Kiri = Preset C, Kanan = Preset A */}
      <GeometricSideRail
        variant="C"
        side="left"
        positionClass="top-[6%]"
        mobileSubtle
      />
      <GeometricSideRail
        variant="A"
        side="right"
        positionClass="top-[6%]"
      />

      {/* Band 2 (top 32% — sejajar baris Indomie): Kiri = Preset B, Kanan = Preset C */}
      <GeometricSideRail
        variant="B"
        side="left"
        positionClass="top-[32%]"
      />
      <GeometricSideRail
        variant="C"
        side="right"
        positionClass="top-[32%]"
      />

      {/* Band 3 (top 58% — sejajar baris Telur & Roti Bakar): Kiri = Preset C, Kanan = Preset A */}
      <GeometricSideRail
        variant="C"
        side="left"
        positionClass="top-[58%]"
      />
      <GeometricSideRail
        variant="A"
        side="right"
        positionClass="top-[58%]"
      />

      {/* Band 4 (top 84% / bawah — sejajar baris Minuman, kanan beri jarak aman >= 96px dari FAB WA) */}
      <GeometricSideRail
        variant="B"
        side="left"
        positionClass="top-[84%]"
      />
      <GeometricSideRail
        variant="C"
        side="right"
        positionClass="bottom-28"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Header Editorial Section */}
        <div className="flex flex-col justify-between gap-3.5 md:flex-row md:items-end md:gap-4">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#C41E2E] uppercase sm:text-xs">
              PILIH MENU FAVORITMU
            </p>
            <h2 className="mt-1.5 text-[1.75rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#18110F] [text-wrap:balance] sm:mt-2 sm:text-4xl">
              Pesan Cepat atau{' '}
              <span className="font-editorial font-normal tracking-normal text-[#C41E2E] italic">
                Patungan Bareng
              </span>{' '}
              Teman
            </h2>
          </div>

          <div className="surface-glass-card inline-flex max-w-md items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs leading-relaxed text-[#5C514B] card-shadow sm:px-4 sm:py-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E] sm:h-8 sm:w-8">
              <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </span>
            <span>
              Tap <strong className="text-[#18110F]">+ Tambah</strong> buat
              pesan cepat, atau{' '}
              <strong className="text-[#18110F]">Custom</strong> kalau mau atur
              selera &amp; tulis nama teman.
            </span>
          </div>
        </div>

        {/* Baris Kategori Cepat (Ringkas di mobile, 5 Mini Cards Horizontal di desktop) */}
        <div
          role="tablist"
          aria-label="Filter kategori menu"
          className="no-scrollbar mt-5 flex gap-2.5 overflow-x-auto pb-1.5 sm:mt-8 sm:gap-3 sm:pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
        >
          {CATEGORY_CARDS.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            const count =
              cat.id === 'Semua'
                ? warkopData.menuItems.length
                : warkopData.menuItems.filter((m) => m.category === cat.id)
                    .length;

            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex min-h-[54px] min-w-[132px] shrink-0 cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E2E] sm:min-h-[76px] sm:min-w-[154px] sm:gap-3 sm:rounded-[20px] sm:p-3.5 lg:min-w-0 ${
                  isActive
                    ? 'border-[#C41E2E] bg-[#18110F] text-white card-shadow'
                    : `${cat.tintClass} border-[#ECE6DD] text-[#18110F] hover:border-[#18110F]/25`
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 ${
                    isActive
                      ? 'bg-[#F7B917] text-[#18110F]'
                      : 'border border-[#ECE6DD] bg-white text-[#C41E2E]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-bold sm:text-sm">
                    {cat.label}
                  </span>
                  <span
                    className={`tabular-price block truncate text-[11px] sm:text-xs ${
                      isActive ? 'text-white/75' : 'text-[#5C514B]'
                    }`}
                  >
                    {count} menu
                    <span className="hidden sm:inline"> · {cat.subtitle}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Katalog Menu: Compact Horizontal Card di Mobile (<640px), Bento Grid 2-3 Kolom di sm+/Desktop */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {filteredItems.map((item) => {
            const inCartQty = qtyByItemId.get(item.id) ?? 0;
            const isHighlighted = item.id === 'bubur-kacang-hijau';

            return (
              <article
                key={item.id}
                className={`group flex flex-row items-stretch gap-3 overflow-hidden rounded-2xl border p-3 transition-shadow duration-200 card-shadow sm:flex-col sm:gap-0 sm:rounded-[24px] sm:p-0 sm:hover:-translate-y-0.5 sm:hover:card-shadow-hover ${
                  isHighlighted
                    ? 'border-[#F7B917]/55 bg-[#FFF9E6] sm:bg-[#FEF3C7]/95 md:backdrop-blur-md'
                    : 'surface-glass-card'
                }`}
              >
                {/* Thumbnail Mobile (90x90 kotak bersih) -> Foto 4:3 Desktop */}
                <div className="relative h-[90px] w-[90px] shrink-0 self-center overflow-hidden rounded-xl bg-[#FAF7F2] sm:aspect-[4/3] sm:h-auto sm:w-full sm:self-auto sm:rounded-none">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={`${item.name} — ${warkopData.brandName}`}
                    fallbackLabel={item.name}
                    className="h-full w-full object-cover sm:transition-transform sm:duration-300 sm:group-hover:scale-[1.03]"
                  />

                  {/* Pill kategori & tombol custom overlay hanya tampil di sm+ agar thumbnail mobile tetap bersih */}
                  <span className="absolute top-3 left-3 hidden rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#18110F] sm:inline-block md:backdrop-blur-xs">
                    {isHighlighted ? 'Andalan PD 28' : item.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenCustomModal(item)}
                    aria-label={`Atur custom racikan atau patungan untuk ${item.name}`}
                    title="Custom racikan & Mode Patungan"
                    className="absolute top-3 right-3 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/92 text-[#18110F] transition-colors hover:bg-[#C41E2E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E2E] sm:flex md:backdrop-blur-xs"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Konten Kartu: Ringkas & lembut di Mobile, Lega di Desktop */}
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 sm:gap-0 sm:p-5">
                  <div>
                    {/* Baris 1: Badge info singkat soft */}
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B5E57] sm:text-xs sm:font-semibold sm:text-[#5C514B]">
                      {isHighlighted && (
                        <span className="rounded-md bg-[#F7B917]/25 px-1.5 py-0.5 text-[10px] font-bold text-[#7A1B24] sm:hidden">
                          Andalan PD 28
                        </span>
                      )}
                      {item.isDeliverySafe ? (
                        <span className="inline-flex items-center gap-1 truncate text-[#166534]/90 sm:text-[#5C514B]">
                          <CheckCircle2
                            className="h-3 w-3 shrink-0 text-[#15803D] sm:h-3.5 sm:w-3.5"
                            aria-hidden="true"
                          />
                          <span className="truncate">Aman kirim jauh</span>
                        </span>
                      ) : (
                        <span className="truncate">
                          Enak makan di tempat / ambil sendiri
                        </span>
                      )}
                    </div>

                    {/* Baris 2: Nama Menu */}
                    <h3 className="mt-0.5 line-clamp-1 text-[15px] leading-snug font-semibold tracking-[-0.01em] text-[#18110F] sm:mt-1.5 sm:line-clamp-none sm:text-lg sm:font-extrabold sm:tracking-[-0.015em]">
                      {item.name}
                    </h3>

                    {/* Baris 3: Deskripsi Singkat */}
                    <p className="mt-0.5 line-clamp-1 text-xs leading-snug text-[#6B5E57] sm:mt-1 sm:line-clamp-2 sm:flex-1 sm:text-sm sm:leading-relaxed sm:text-[#5C514B]">
                      {item.description}
                    </p>
                  </div>

                  {/* Baris 4: Harga & Kontrol Tambah / Quick Stepper - 1 + */}
                  <div
                    className={`mt-1.5 flex items-center justify-between gap-1.5 pt-1 sm:mt-5 sm:gap-2 sm:border-t sm:pt-4 ${
                      isHighlighted
                        ? 'sm:border-[#18110F]/10'
                        : 'sm:border-[#ECE6DD]'
                    }`}
                  >
                    <span className="tabular-price shrink-0 text-sm font-extrabold text-[#18110F] sm:text-lg">
                      {formatRupiah(item.price)}
                    </span>

                    {inCartQty === 0 ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenCustomModal(item)}
                          aria-label={`Custom ${item.name}`}
                          className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap transition-colors sm:min-h-[44px] sm:px-3 sm:py-2 sm:text-xs ${
                            isHighlighted
                              ? 'border-[#18110F]/15 bg-white/85 text-[#18110F] hover:bg-white'
                              : 'border-[#ECE6DD] bg-[#FAF7F2] text-[#18110F] hover:border-[#18110F]/30'
                          }`}
                        >
                          <SlidersHorizontal
                            className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
                            aria-hidden="true"
                          />
                          <span className="hidden min-[380px]:inline">
                            Custom
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onQuickAddItem(item)}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full bg-[#C41E2E] px-3 py-1 text-[11px] font-bold text-white whitespace-nowrap transition-colors hover:bg-[#A31624] active:scale-[0.98] sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-xs"
                        >
                          <Plus
                            className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
                            aria-hidden="true"
                          />
                          <span>Tambah</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        {/* Stepper cepat - 1 + */}
                        <div className="inline-flex min-h-[34px] items-center rounded-full bg-[#18110F] p-0.5 text-white sm:min-h-[44px] sm:p-1">
                          <button
                            type="button"
                            onClick={() => onQuickDecrementItem(item)}
                            aria-label={`Kurangi ${item.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15 sm:h-9 sm:w-9"
                          >
                            <Minus
                              className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                          <span className="tabular-price min-w-[22px] text-center text-xs font-extrabold sm:min-w-[26px] sm:text-sm">
                            {inCartQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onQuickAddItem(item)}
                            aria-label={`Tambah ${item.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15 sm:h-9 sm:w-9"
                          >
                            <Plus
                              className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {/* Tombol Custom / Patungan */}
                        <button
                          type="button"
                          onClick={() => onOpenCustomModal(item)}
                          title="Tambah versi custom atau nama patungan"
                          aria-label={`Tambah custom atau nama patungan untuk ${item.name}`}
                          className={`inline-flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors sm:h-11 sm:w-11 ${
                            isHighlighted
                              ? 'border-[#18110F]/20 bg-white text-[#18110F] hover:border-[#C41E2E] hover:text-[#C41E2E]'
                              : 'border-[#ECE6DD] bg-white text-[#18110F] hover:border-[#C41E2E] hover:text-[#C41E2E]'
                          }`}
                        >
                          <SlidersHorizontal
                            className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
