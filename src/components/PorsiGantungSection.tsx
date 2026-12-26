import { useState } from 'react';
import { HeartHandshake, MessageCircle } from 'lucide-react';
import { warkopData } from '../config/warkopData';
import {
  buildPorsiGantungWhatsAppMessage,
  buildWhatsAppUrl,
  formatRupiah,
} from '../utils/warkopHelpers';
import { GeometricSideRail } from './GeometricSideRails';

const PORTION_CHOICES = [1, 3, 5, 10];

export function PorsiGantungSection() {
  const [selectedPortions, setSelectedPortions] = useState<number>(3);
  const [donorName, setDonorName] = useState('');

  const estimatedTotal =
    selectedPortions * warkopData.porsiGantungPricePerPortion;

  const waHref = buildWhatsAppUrl(
    buildPorsiGantungWhatsAppMessage(selectedPortions, donorName),
  );

  return (
    <section
      id="porsi-gantung"
      className="scroll-mt-28 relative overflow-x-clip py-10 sm:py-14 md:py-24 lg:scroll-mt-20"
    >
      <GeometricSideRail
        variant="C"
        side="left"
        positionClass="top-1/2 -translate-y-1/2"
        mobileSubtle
      />
      <GeometricSideRail
        variant="A"
        side="right"
        positionClass="top-1/2 -translate-y-1/2"
        compact
      />

      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6">
        <div className="surface-glass-card overflow-hidden rounded-[24px] border card-shadow sm:rounded-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sisi Kiri: Krem-Kuning Lembut bergradasi hangat */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFF9EB] via-[#FEF6E4] to-[#FEF3C7]/80 p-5 sm:p-8 lg:col-span-7 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 z-0 h-36 w-36 rounded-tl-[56px] rounded-br-[56px] bg-[#FDE6B0]/65 select-none"
              />
              <div className="relative z-10">
                <p className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] text-[#C41E2E] uppercase sm:text-xs">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>Program Berbagi Lokal</span>
                </p>

                <h2 className="mt-2.5 text-[1.75rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#18110F] [text-wrap:balance] sm:mt-3 sm:text-4xl">
                  Porsi Gantung — Traktir Ojol &amp;{' '}
                  <span className="font-editorial font-normal tracking-normal text-[#C41E2E] italic">
                    Warga Sekitar
                  </span>
                </h2>

                <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#5C514B] sm:mt-4 sm:text-[15px]">
                  Ingin berbagi semangkuk bubur atau Indomie hangat untuk abang
                  ojol yang lelah atau warga yang membutuhkan di sekitar Utan
                  Kayu–Matraman? Kamu bisa menitip mulai dari 1 porsi saja. Kami
                  catat rapi, kami tempel di papan warung, dan kami kirimkan
                  kabar transparansinya via WA.
                </p>
              </div>

              {/* Counter Pill Kuning-Merah */}
              <div className="relative z-10 mt-5 inline-flex w-fit items-center gap-3 rounded-2xl border border-[#F7B917]/50 bg-white/95 px-3.5 py-2.5 card-shadow sm:mt-7 sm:rounded-full sm:px-4 md:backdrop-blur-xs">
                <span className="tabular-price flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C41E2E] text-sm font-extrabold text-white">
                  {warkopData.porsiGantungCount}
                </span>
                <div className="pr-1 sm:pr-2">
                  <p className="text-[13px] font-extrabold text-[#18110F] sm:text-sm">
                    Tersedia {warkopData.porsiGantungCount} Porsi Gantung Minggu
                    Ini
                  </p>
                  <p className="text-[11px] text-[#5C514B] sm:text-xs">
                    Siap ditebus langsung di kasir tanpa syarat rumit
                  </p>
                </div>
              </div>
            </div>

            {/* Sisi Kanan: Kartu Aksi Putih Bersih */}
            <div className="flex flex-col justify-center bg-white p-5 sm:p-8 lg:col-span-5 lg:p-10">
              <p className="text-sm font-extrabold text-[#18110F]">
                Pilih Jumlah Porsi Titipan
              </p>
              <p className="mt-1 text-xs text-[#5C514B]">
                Setara {formatRupiah(warkopData.porsiGantungPricePerPortion)} /
                porsi (Bubur Hangat atau Indomie + Minum)
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {PORTION_CHOICES.map((count) => {
                  const isActive = selectedPortions === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setSelectedPortions(count)}
                      className={`min-h-[52px] cursor-pointer rounded-2xl border px-3 py-2.5 text-center transition-all duration-150 ${
                        isActive
                          ? 'border-[#C41E2E] bg-[#C41E2E] text-white'
                          : 'border-[#ECE6DD] bg-[#FAF7F2] text-[#18110F] hover:border-[#18110F]/25 hover:bg-white'
                      }`}
                    >
                      <span className="block text-sm font-extrabold">
                        {count} Porsi
                      </span>
                      <span
                        className={`tabular-price block text-[11px] font-semibold ${
                          isActive ? 'text-white/85' : 'text-[#5C514B]'
                        }`}
                      >
                        {formatRupiah(
                          count * warkopData.porsiGantungPricePerPortion,
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="porsi-donor-name"
                  className="block text-xs font-bold text-[#18110F]"
                >
                  Atas Nama / Doa Singkat (Opsional)
                </label>
                <input
                  id="porsi-donor-name"
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Misal: Hamba Allah · Semoga berkah"
                  maxLength={50}
                  className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#ECE6DD] bg-[#FAF7F2] px-4 py-2 text-sm text-[#18110F] placeholder:text-[#5C514B]/55 focus:border-[#C41E2E] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-[#ECE6DD] pt-4">
                <span className="text-xs font-semibold text-[#5C514B]">
                  Estimasi Titipan ({selectedPortions} Porsi)
                </span>
                <span className="tabular-price text-xl font-extrabold text-[#18110F]">
                  {formatRupiah(estimatedTotal)}
                </span>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Titip Porsi Gantung via WA</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
