import { ExternalLink, Send, Star, UserPlus } from 'lucide-react';
import { warkopData } from '../config/warkopData';
import { buildShareWhatsAppUrl } from '../utils/warkopHelpers';
import { GeometricSideRail } from './GeometricSideRails';

export function CouponsSection() {
  const referralMessage = [
    `Yuk makan bareng di *${warkopData.brandName}* (Utan Kayu – Matraman)!`,
    ``,
    `Ada promo *Traktir Teman Baru*: kalau kamu baru pertama kali mampir berdua sama aku dan tunjukkan halaman website mereka ke kasir, kamu langsung dapat *Gratis Tambah Telur / Es Teh Manis*!`,
    ``,
    `Buka setiap hari 07.00 – 02.00 WIB. Kapan kita mampir?`,
  ].join('\n');

  const referralHref = buildShareWhatsAppUrl(referralMessage);

  return (
    <section
      id="kupon"
      className="scroll-mt-28 relative overflow-x-clip py-10 md:py-16 lg:scroll-mt-20"
    >
      {/* Sisi Kiri Bawah (mengisi area kosong bawah kupon Google Maps): Preset C */}
      <GeometricSideRail
        variant="C"
        side="left"
        positionClass="bottom-2"
        mobileSubtle
      />

      {/* Sisi Kanan Tengah-Bawah (mengisi samping/bawah kupon Traktir Teman): Preset A mini */}
      <GeometricSideRail
        variant="A"
        side="right"
        positionClass="bottom-4"
        compact
        withRingAccent
      />

      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#C41E2E] uppercase sm:text-xs">
            Digital Pass &amp; Bonus Kunjungan
          </p>
          <h2 className="mt-1.5 text-[1.75rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#18110F] [text-wrap:balance] sm:mt-2 sm:text-4xl">
            Tunjukkan di Kasir, Langsung Dapat Bonus
          </h2>
        </div>

        {/* 2 Kartu Digital Pass Modern (Tanpa border putus-putus jadul) */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
          {/* Pass 1: Aksen Kuning Emas — Review Google Maps */}
          <article className="surface-glass-card flex flex-col justify-between overflow-hidden rounded-[22px] border card-shadow transition-transform duration-200 sm:rounded-[28px] sm:hover:-translate-y-0.5">
            <div className="flex items-center justify-between gap-2 bg-[#FEF3C7] px-4 py-3.5 sm:px-6 sm:py-4">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-wider text-[#680E17] uppercase sm:text-xs">
                <Star
                  className="h-4 w-4 fill-[#F7B917] text-[#C41E2E]"
                  aria-hidden="true"
                />
                <span>Kupon Review Google Maps</span>
              </span>
              <span className="shrink-0 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#18110F] sm:px-3 sm:text-xs">
                REVIEW-PD28
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="text-lg leading-snug font-extrabold text-[#18110F] sm:text-xl">
                  Gratis 1 Es Teh Manis (atau Potongan Rp2.000)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C514B] sm:mt-2.5">
                  Sudah cobain {warkopData.brandName}? Tulis ulasan singkat +
                  foto di Google Maps, tunjukkan ke kasir → langsung dapat{' '}
                  <strong className="text-[#18110F]">
                    Gratis 1 Es Teh Manis
                  </strong>{' '}
                  atau potongan Rp2.000.
                </p>
              </div>

              <div className="mt-5 sm:mt-6">
                <a
                  href={warkopData.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#18110F] px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#C41E2E] sm:px-6"
                >
                  <span>Tulis Review di Google Sekarang</span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </article>

          {/* Pass 2: Aksen Gradasi Merah Marun — Traktir Teman Baru */}
          <article className="surface-glass-card flex flex-col justify-between overflow-hidden rounded-[22px] border card-shadow transition-transform duration-200 sm:rounded-[28px] sm:hover:-translate-y-0.5">
            <div className="grad-crimson-maroon flex items-center justify-between gap-2 px-4 py-3.5 text-white sm:px-6 sm:py-4">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-wider text-[#F7B917] uppercase sm:text-xs">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Kupon Traktir Teman Baru</span>
              </span>
              <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[11px] font-bold text-white sm:px-3 sm:text-xs">
                AJAK-TEMAN
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="text-lg leading-snug font-extrabold text-[#18110F] sm:text-xl">
                  Gratis Tambah Telur / Es Teh Manis untuk Temanmu
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C514B] sm:mt-2.5">
                  Ajak teman kos atau rekan kerja yang belum pernah ke PD 28.
                  Tunjukkan halaman ini saat datang berdua →{' '}
                  <strong className="text-[#18110F]">
                    Gratis Tambah Telur / Es Teh Manis
                  </strong>{' '}
                  khusus untuk temanmu.
                </p>
              </div>

              <div className="mt-5 sm:mt-6">
                <a
                  href={referralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#C41E2E] px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#A31624] sm:px-6"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kirim Undangan Traktir ke WA Teman</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
