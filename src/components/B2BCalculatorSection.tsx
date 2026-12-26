import { useState } from 'react';
import {
  Camera,
  Check,
  Gift,
  MessageCircle,
  ReceiptText,
  Tag,
  Truck,
} from 'lucide-react';
import { warkopData } from '../config/warkopData';
import {
  buildB2BWhatsAppMessage,
  buildWhatsAppUrl,
  formatRupiah,
} from '../utils/warkopHelpers';
import { DarkBlockGoldMotif } from './GeometricBackdrop';
import { GeometricSideRail } from './GeometricSideRails';

type BuburVariant =
  | 'Bubur Kacang Hijau'
  | 'Bubur Ketan Hitam'
  | 'Mix 50:50 (Kacang Hijau + Ketan Hitam)';

const VARIANTS: BuburVariant[] = [
  'Bubur Kacang Hijau',
  'Bubur Ketan Hitam',
  'Mix 50:50 (Kacang Hijau + Ketan Hitam)',
];

export function B2BCalculatorSection() {
  const cfg = warkopData.b2bPackages;

  const [cups, setCups] = useState<number>(50);
  const [cupsInput, setCupsInput] = useState<string>('50');
  const [variant, setVariant] = useState<BuburVariant>(
    'Mix 50:50 (Kacang Hijau + Ketan Hitam)',
  );
  const [includeSticker, setIncludeSticker] = useState(true);
  const [includePhotoProof, setIncludePhotoProof] = useState(true);
  const [includePosReceipt, setIncludePosReceipt] = useState(true);
  const [eventNote, setEventNote] = useState('');

  const safeCups = Math.max(
    cfg.minOrder,
    Math.min(cfg.maxOrder, cups || cfg.minOrder),
  );
  const estimatedTotal = safeCups * cfg.pricePerCup;
  const bonusCups =
    Math.floor(safeCups / cfg.bonusEveryCups) * cfg.bonusAmount;
  const totalDeliveredCups = safeCups + bonusCups;
  const freeCourier = safeCups >= cfg.freeCourierThreshold;
  const nextBonusRemainder =
    cfg.bonusEveryCups - (safeCups % cfg.bonusEveryCups);

  const rangeSpan = Math.max(1, cfg.maxOrder - cfg.minOrder);
  const sliderPercent = Math.max(
    0,
    Math.min(100, ((safeCups - cfg.minOrder) / rangeSpan) * 100),
  );

  const waMessage = buildB2BWhatsAppMessage({
    cups: safeCups,
    variant,
    bonusCups,
    estimatedTotal,
    freeCourier,
    includeSticker,
    includePhotoProof,
    includePosReceipt,
    eventNote,
  });
  const waHref = buildWhatsAppUrl(waMessage);

  const applyCups = (nextVal: number) => {
    const clamped = Math.max(cfg.minOrder, Math.min(cfg.maxOrder, nextVal));
    setCups(clamped);
    setCupsInput(String(clamped));
  };

  const handleNumericInput = (val: string) => {
    const digitsOnly = val.replace(/[^0-9]/g, '');
    setCupsInput(digitsOnly);
    if (!digitsOnly) return;
    const parsed = Number.parseInt(digitsOnly, 10);
    if (!Number.isNaN(parsed)) {
      setCups(Math.min(cfg.maxOrder, Math.max(1, parsed)));
    }
  };

  const handleNumericBlur = () => {
    const parsed = Number.parseInt(cupsInput, 10);
    if (Number.isNaN(parsed)) {
      applyCups(cfg.minOrder);
    } else {
      applyCups(parsed);
    }
  };

  return (
    <section
      id="jumat-berkah"
      className="scroll-mt-28 relative overflow-x-clip pt-6 pb-10 sm:pt-10 sm:pb-14 md:pt-14 md:pb-24 lg:scroll-mt-20"
    >
      {/* Transisi putih di kanan atas judul B2B: Preset D super lembut */}
      <GeometricSideRail
        variant="D"
        side="right"
        positionClass="top-4"
      />

      {/* Sisi Kiri (sejajar judul & kartu Jumat Berkah): Preset A */}
      <GeometricSideRail
        variant="A"
        side="left"
        positionClass="top-24"
        mobileSubtle
      />

      {/* Sisi Kanan: Preset B (interlock merah-marun & kuning emas) */}
      <GeometricSideRail
        variant="B"
        side="right"
        positionClass="top-[44%]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Header Section */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#C41E2E] uppercase sm:text-xs">
            PESANAN RAME-RAME · JUMAT BERKAH, PENGAJIAN &amp; KANTOR
          </p>
          <h2 className="mt-1.5 text-[1.75rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#18110F] [text-wrap:balance] sm:mt-2 sm:text-4xl">
            Pesan Banyak untuk{' '}
            <span className="font-editorial font-normal tracking-normal text-[#C41E2E] italic">
              Jumat Berkah,
            </span>{' '}
            Pengajian &amp; Rapat
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#5C514B] sm:mt-3 sm:text-[15px]">
            Paket bubur hangat untuk area Matraman–Utan Kayu. Santan dipisah
            biar tetap segar, antar tepat waktu (pesan H-1), lengkap dengan foto
            bukti terima &amp;{' '}
            <strong className="text-[#18110F]">
              struk rapi (aman buat laporan/SPJ)
            </strong>
            .
          </p>
        </div>

        {/* Horizontal Split Container Modern */}
        <div className="surface-glass-card mt-6 overflow-hidden rounded-[24px] border card-shadow sm:mt-8 sm:rounded-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sisi Kiri: Konfigurator Cerah & Intuitif (#FFFDF9) */}
            <div className="space-y-5 bg-[#FFFDF9] p-4 sm:space-y-6 sm:p-8 lg:col-span-7">
              {/* 1. Segmented Preset Control (25 / 50 / 100 Cup) */}
              <div>
                <p className="text-xs font-extrabold tracking-wider text-[#5C514B] uppercase">
                  1. Pilih Cepat Paket Populer
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-[#ECE6DD] bg-[#FAF7F2] p-1.5">
                  {cfg.presets.map((preset) => {
                    const isActive = safeCups === preset.cups;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyCups(preset.cups)}
                        className={`min-h-[52px] cursor-pointer rounded-xl px-2 py-2 text-center transition-all duration-150 ${
                          isActive
                            ? 'bg-[#C41E2E] text-white shadow-xs'
                            : 'text-[#18110F] hover:bg-white'
                        }`}
                      >
                        <span className="tabular-price block text-sm font-extrabold sm:text-base">
                          {preset.cups} Cup
                        </span>
                        <span
                          className={`block text-[11px] font-medium ${
                            isActive ? 'text-white/85' : 'text-[#5C514B]'
                          }`}
                        >
                          {preset.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Custom Range Slider Merah-Kuning + Input Langsung */}
              <div className="rounded-2xl border border-[#ECE6DD] bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="b2b-cups-input"
                    className="text-sm font-bold text-[#18110F]"
                  >
                    Jumlah Custom (Min. {cfg.minOrder} Cup)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="b2b-cups-input"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={3}
                      value={cupsInput}
                      onChange={(e) => handleNumericInput(e.target.value)}
                      onBlur={handleNumericBlur}
                      className="tabular-price min-h-[40px] w-24 rounded-full border border-[#ECE6DD] bg-[#FAF7F2] px-3 py-1.5 text-center text-sm font-extrabold text-[#C41E2E] focus:border-[#C41E2E] focus:bg-white focus:outline-none"
                    />
                    <span className="text-xs font-bold text-[#5C514B]">Cup</span>
                  </div>
                </div>

                <div className="mt-4">
                  <input
                    type="range"
                    aria-label="Slider jumlah cup pesanan banyak"
                    min={cfg.minOrder}
                    max={cfg.maxOrder}
                    step={5}
                    value={safeCups}
                    onChange={(e) => applyCups(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #C41E2E 0%, #F7B917 ${sliderPercent}%, #ECE6DD ${sliderPercent}%)`,
                    }}
                    className="pd28-slider w-full"
                  />
                  <div className="tabular-price mt-2 flex justify-between text-[11px] font-semibold text-[#5C514B]">
                    <span>{cfg.minOrder} cup</span>
                    <span>50 cup (Subsidi Kurir)</span>
                    <span className="hidden sm:inline">100 cup</span>
                    <span>{cfg.maxOrder} cup</span>
                  </div>
                </div>
              </div>

              {/* 3. Pilihan Varian Isi */}
              <div>
                <p className="text-xs font-extrabold tracking-wider text-[#5C514B] uppercase">
                  2. Varian Isi Bubur (Santan Dipisah)
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {VARIANTS.map((item) => {
                    const isActive = variant === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setVariant(item)}
                        className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                          isActive
                            ? 'border-[#18110F] bg-[#18110F] text-white'
                            : 'border-[#ECE6DD] bg-white text-[#18110F] hover:border-[#18110F]/30'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. 3 Toggle Layanan Pesanan Banyak */}
              <div>
                <p className="text-xs font-extrabold tracking-wider text-[#5C514B] uppercase">
                  3. Kelengkapan Donatur &amp; Laporan
                </p>
                <div className="mt-3 space-y-2">
                  {[
                    {
                      checked: includeSticker,
                      onChange: setIncludeSticker,
                      icon: Tag,
                      label: 'Sertakan Stiker Ucapan / Nama Donatur',
                    },
                    {
                      checked: includePhotoProof,
                      onChange: setIncludePhotoProof,
                      icon: Camera,
                      label: 'Kirim Foto Bukti Serah Terima ke Masjid / Lokasi',
                    },
                    {
                      checked: includePosReceipt,
                      onChange: setIncludePosReceipt,
                      icon: ReceiptText,
                      label: 'Butuh Struk / Kuitansi Rapi (Bisa untuk SPJ)',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <label
                        key={item.label}
                        className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 transition-colors ${
                          item.checked
                            ? 'border-[#C41E2E]/35 bg-white'
                            : 'border-[#ECE6DD] bg-[#FAF7F2]/60'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            className="h-4 w-4 shrink-0 text-[#C41E2E]"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-[#18110F]">
                            {item.label}
                          </span>
                        </span>
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={(e) => item.onChange(e.target.checked)}
                          className="h-4 w-4 shrink-0 rounded accent-[#C41E2E]"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Jadwal / Lokasi Acara */}
              <div>
                <label
                  htmlFor="b2b-event-note"
                  className="block text-xs font-extrabold tracking-wider text-[#5C514B] uppercase"
                >
                  Jadwal &amp; Tujuan Pengiriman (Opsional)
                </label>
                <input
                  id="b2b-event-note"
                  type="text"
                  value={eventNote}
                  onChange={(e) => setEventNote(e.target.value)}
                  placeholder="Contoh: Jumat jam 10.30 WIB di Masjid Jami Utan Kayu"
                  className="mt-2 min-h-[44px] w-full rounded-2xl border border-[#ECE6DD] bg-white px-4 py-2.5 text-sm text-[#18110F] placeholder:text-[#5C514B]/55 focus:border-[#C41E2E] focus:outline-none"
                />
              </div>
            </div>

            {/* Sisi Kanan: Live Digital Receipt Card — Espresso Gelap (#18110F) beraksen Motif Emas Halus */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#18110F] p-5 text-white sm:p-8 lg:col-span-5">
              <DarkBlockGoldMotif variant="espresso" />

              <div className="relative z-10">
                {/* Aksen garis kuning emas presisi */}
                <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-4">
                  <div>
                    <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#F7B917] uppercase">
                      RINGKASAN PESANAN
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                      Perkiraan Biaya Pesanan
                    </h3>
                  </div>
                  <span className="tabular-price shrink-0 rounded-full bg-[#F7B917]/15 px-3 py-1 text-xs font-bold text-[#F7B917]">
                    {formatRupiah(cfg.pricePerCup)}/cup
                  </span>
                </div>

                {/* Rincian Struk */}
                <div className="mt-5 space-y-3.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-white/65">Jumlah Pesanan</span>
                    <span className="tabular-price font-bold text-white">
                      {safeCups} Cup
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <span className="shrink-0 text-white/65">Varian Isi</span>
                    <span className="text-right font-semibold text-white">
                      {variant}
                    </span>
                  </div>

                  {/* Kotak Bonus Otomatis */}
                  <div className="rounded-2xl border border-[#F7B917]/35 bg-[#F7B917]/10 p-3.5">
                    <div className="flex items-start gap-2.5">
                      <Gift
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F7B917]"
                        aria-hidden="true"
                      />
                      <div>
                        {bonusCups > 0 ? (
                          <>
                            <p className="tabular-price text-sm font-extrabold text-[#F7B917]">
                              +{bonusCups} Cup Gratis Tambahan
                            </p>
                            <p className="mt-0.5 text-xs text-white/80">
                              Total diterima:{' '}
                              <strong className="text-white">
                                {totalDeliveredCups} Cup
                              </strong>{' '}
                              (+{cfg.bonusAmount} cup tiap kelipatan{' '}
                              {cfg.bonusEveryCups} cup)
                            </p>
                          </>
                        ) : (
                          <p className="text-xs text-white/85">
                            Tambah{' '}
                            <strong className="text-[#F7B917]">
                              {nextBonusRemainder} cup lagi
                            </strong>{' '}
                            untuk otomatis dapat bonus +{cfg.bonusAmount} Cup
                            Gratis.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Status Kurir Instan H-1 */}
                  <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-white/80">
                    <Truck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F7B917]"
                      aria-hidden="true"
                    />
                    <span>
                      {freeCourier ? (
                        <>
                          <strong className="text-[#F7B917]">
                            Subsidi Kurir Instan Termasuk:
                          </strong>{' '}
                          Pengiriman tepat waktu area Matraman–Utan Kayu (Pesan
                          maks. H-1).
                        </>
                      ) : (
                        <>
                          Pengiriman terjadwal via kurir instan (Pesan maks.
                          H-1). Minimal {cfg.freeCourierThreshold} cup untuk
                          subsidi kurir instan.
                        </>
                      )}
                    </span>
                  </div>

                  {/* Checklist Aktif */}
                  <div className="space-y-1.5 border-t border-white/10 pt-3.5 text-xs text-white/75">
                    {includeSticker && (
                      <p className="flex items-center gap-2">
                        <Check
                          className="h-3.5 w-3.5 text-[#F7B917]"
                          aria-hidden="true"
                        />
                        <span>Stiker Ucapan / Nama Donatur</span>
                      </p>
                    )}
                    {includePhotoProof && (
                      <p className="flex items-center gap-2">
                        <Check
                          className="h-3.5 w-3.5 text-[#F7B917]"
                          aria-hidden="true"
                        />
                        <span>Foto Bukti Serah Terima ke Lokasi</span>
                      </p>
                    )}
                    {includePosReceipt && (
                      <p className="flex items-center gap-2">
                        <Check
                          className="h-3.5 w-3.5 text-[#F7B917]"
                          aria-hidden="true"
                        />
                        <span>Struk / Kuitansi Rapi (Bisa untuk SPJ)</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Total Emas Besar & Tombol WA */}
              <div className="relative z-10 mt-6 border-t border-white/12 pt-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-white/65">
                    Perkiraan Total
                  </span>
                  <span className="tabular-price text-2xl font-extrabold tracking-tight text-[#F7B917] sm:text-3xl">
                    {formatRupiah(estimatedTotal)}
                  </span>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7B917]"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Kunci Slot &amp; Pesan via WhatsApp</span>
                </a>

                <p className="mt-3 text-center text-[11px] text-white/55">
                  Konfirmasi slot maksimal H-1 agar bubur dikirim hangat tepat
                  waktu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
