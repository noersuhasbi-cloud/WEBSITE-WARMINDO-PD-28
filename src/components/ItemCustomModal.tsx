import { useEffect, useState } from 'react';
import { Check, Minus, Plus, User, X } from 'lucide-react';
import { CustomOption, MenuItem } from '../config/warkopData';
import { formatRupiah } from '../utils/warkopHelpers';
import { ResilientImage } from './ResilientImage';

interface ItemCustomModalProps {
  item: MenuItem | null;
  isSecret?: boolean;
  existingPeople: string[];
  onClose: () => void;
  onConfirmAdd: (params: {
    item: MenuItem;
    selectedOptions: CustomOption[];
    forPerson: string;
    quantity: number;
    isSecret?: boolean;
  }) => void;
}

export function ItemCustomModal({
  item,
  isSecret = false,
  existingPeople,
  onClose,
  onConfirmAdd,
}: ItemCustomModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [forPerson, setForPerson] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Reset pilihan hanya saat membuka item baru (bukan saat parent re-render tiap 30 detik)
  useEffect(() => {
    if (!item) return;
    setSelectedIds([]);
    setForPerson('');
    setQuantity(1);
  }, [item?.id]);

  // Kunci scroll latar & dukung tombol Escape saat modal terbuka
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const toggleOption = (optId: string) => {
    setSelectedIds((prev) =>
      prev.includes(optId)
        ? prev.filter((id) => id !== optId)
        : [...prev, optId],
    );
  };

  const selectedOptions = item.customOptions.filter((opt) =>
    selectedIds.includes(opt.id),
  );
  const extraPrice = selectedOptions.reduce(
    (sum, opt) => sum + opt.extraPrice,
    0,
  );
  const unitPrice = item.price + extraPrice;
  const lineTotal = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmAdd({
      item,
      selectedOptions,
      forPerson: forPerson.trim(),
      quantity,
      isSecret,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#18110F]/45 sm:items-center sm:p-4 md:backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-modal-title"
    >
      <div
        className="animate-sheet-up flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] border border-[#ECE6DD] bg-[#FAF7F2] text-[#18110F] shadow-2xl sm:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle bar mobile */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-[#18110F]/15 sm:hidden"
        />

        {/* Header Item */}
        <div className="flex items-start gap-3.5 border-b border-[#ECE6DD] bg-white p-5">
          <div className="h-16 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#ECE6DD] bg-[#FAF7F2]">
            <ResilientImage
              src={item.imageUrl}
              alt={item.name}
              fallbackLabel={item.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold tracking-wider text-[#C41E2E] uppercase">
              {isSecret ? 'Menu Rahasia Website' : item.category}
            </p>
            <h3
              id="custom-modal-title"
              className="mt-0.5 text-lg leading-snug font-extrabold text-[#18110F]"
            >
              {item.name}
            </h3>
            <p className="tabular-price mt-0.5 text-sm font-bold text-[#5C514B]">
              {formatRupiah(item.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pilihan custom"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ECE6DD] bg-[#FAF7F2] text-[#18110F] transition-colors hover:bg-[#ECE6DD]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-5 overflow-y-auto p-5">
            {/* Opsi Custom Racikan */}
            {item.customOptions.length > 0 && (
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label className="text-sm font-extrabold text-[#18110F]">
                    Custom Racikan
                  </label>
                  <span className="text-xs text-[#5C514B]">
                    Boleh pilih lebih dari satu
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.customOptions.map((opt) => {
                    const checked = selectedIds.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleOption(opt.id)}
                        className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-all duration-150 ${
                          checked
                            ? 'border-[#C41E2E] bg-[#C41E2E] text-white'
                            : 'border-[#ECE6DD] bg-white text-[#18110F] hover:border-[#18110F]/30'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              checked
                                ? 'border-white bg-white text-[#C41E2E]'
                                : 'border-[#5C514B]/40 bg-white'
                            }`}
                          >
                            {checked && (
                              <Check
                                className="h-3 w-3 stroke-[3]"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span>{opt.label}</span>
                        </span>
                        {opt.extraPrice > 0 && (
                          <span
                            className={`tabular-price shrink-0 text-xs font-bold ${
                              checked ? 'text-[#FEF3C7]' : 'text-[#C41E2E]'
                            }`}
                          >
                            +{formatRupiah(opt.extraPrice)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Kolom Opsional "Untuk Siapa?" (Mode Patungan) */}
            <div className="rounded-2xl border border-[#F7B917]/40 bg-[#FEF3C7]/60 p-4">
              <label
                htmlFor="for-person-input"
                className="flex items-center gap-1.5 text-sm font-extrabold text-[#18110F]"
              >
                <User className="h-4 w-4 text-[#C41E2E]" aria-hidden="true" />
                <span>Untuk Siapa?</span>
                <span className="text-xs font-medium text-[#5C514B]">
                  (Opsional · Mode Patungan)
                </span>
              </label>
              <input
                id="for-person-input"
                type="text"
                value={forPerson}
                onChange={(e) => setForPerson(e.target.value)}
                placeholder="Contoh: Mas Budi, Mbak Siska, atau Ruang TU"
                maxLength={40}
                className="mt-2.5 min-h-[44px] w-full rounded-xl border border-[#ECE6DD] bg-white px-3.5 py-2 text-sm text-[#18110F] placeholder:text-[#5C514B]/60 focus:border-[#C41E2E] focus:outline-none"
              />
              {existingPeople.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-medium text-[#5C514B]">
                    Nama di keranjang:
                  </span>
                  {existingPeople.map((person) => (
                    <button
                      key={person}
                      type="button"
                      onClick={() => setForPerson(person)}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                        forPerson === person
                          ? 'border-[#18110F] bg-[#18110F] text-white'
                          : 'border-[#ECE6DD] bg-white text-[#18110F] hover:border-[#C41E2E]'
                      }`}
                    >
                      {person}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer Kuantitas & CTA Pill */}
          <div className="flex flex-col gap-3 border-t border-[#ECE6DD] bg-white px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-center justify-between sm:justify-start">
              <span className="text-sm font-bold text-[#18110F] sm:hidden">
                Jumlah Porsi
              </span>
              <div className="inline-flex items-center rounded-full border border-[#ECE6DD] bg-[#FAF7F2] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#18110F] transition-colors hover:bg-white"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular-price w-9 text-center text-sm font-extrabold text-[#18110F]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                  aria-label="Tambah jumlah"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#18110F] transition-colors hover:bg-white"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="tabular-price inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            >
              <span>Masukkan ke Pesanan · {formatRupiah(lineTotal)}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
