import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CustomOption,
  MenuCategory,
  MenuItem,
  SecretMenuItem,
} from './config/warkopData';
import {
  CartEntry,
  getCartSubtotal,
  getCartTotalQty,
  getWibOperatingStatus,
  makeCartKey,
  toSecretAsMenuItem,
} from './utils/warkopHelpers';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { MenuCatalogSection } from './components/MenuCatalogSection';
import { ItemCustomModal } from './components/ItemCustomModal';
import { CartDrawer } from './components/CartDrawer';
import { SecretMenuSection } from './components/SecretMenuSection';
import { B2BCalculatorSection } from './components/B2BCalculatorSection';
import { PorsiGantungSection } from './components/PorsiGantungSection';
import { CouponsSection } from './components/CouponsSection';
import { LocationFooterSection } from './components/LocationFooterSection';
import { FloatingActionBar } from './components/FloatingActionBar';
import { PageAmbientBackdrop } from './components/GeometricBackdrop';

const CART_STORAGE_KEY = 'warkop_pd28_cart_v1';
const TRACKED_SECTIONS = [
  'menu',
  'menu-rahasia',
  'jumat-berkah',
  'porsi-gantung',
  'lokasi',
];

function isValidOption(opt: unknown): opt is CustomOption {
  if (!opt || typeof opt !== 'object') return false;
  const candidate = opt as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.label === 'string' &&
    typeof candidate.extraPrice === 'number' &&
    Number.isFinite(candidate.extraPrice)
  );
}

function loadSavedCart(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const sanitized: CartEntry[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const c = item as Record<string, unknown>;
      if (
        typeof c.key !== 'string' ||
        typeof c.itemId !== 'string' ||
        typeof c.name !== 'string' ||
        typeof c.basePrice !== 'number' ||
        !Number.isFinite(c.basePrice) ||
        c.basePrice < 0 ||
        typeof c.quantity !== 'number' ||
        !Number.isFinite(c.quantity) ||
        c.quantity <= 0
      ) {
        continue;
      }
      const selectedOptions = Array.isArray(c.selectedOptions)
        ? c.selectedOptions.filter(isValidOption)
        : [];
      sanitized.push({
        key: c.key,
        itemId: c.itemId,
        name: c.name,
        basePrice: c.basePrice,
        selectedOptions,
        forPerson: typeof c.forPerson === 'string' ? c.forPerson : '',
        quantity: Math.min(99, Math.max(1, Math.trunc(c.quantity))),
        isSecret: Boolean(c.isSecret),
      });
    }
    return sanitized;
  } catch {
    return [];
  }
}

export default function App() {
  const [wibStatus, setWibStatus] = useState(() => getWibOperatingStatus());
  const [activeSection, setActiveSection] = useState<string>('menu');
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>('Semua');
  const [cartItems, setCartItems] = useState<CartEntry[]>(loadSavedCart);
  const [activeModalTarget, setActiveModalTarget] = useState<{
    item: MenuItem;
    isSecret: boolean;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Perbarui indikator jam buka WIB setiap 30 detik
  useEffect(() => {
    const interval = window.setInterval(() => {
      setWibStatus(getWibOperatingStatus());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  // Pantau section aktif untuk highlight garis bawah merah pada navbar
  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Simpan keranjang ke localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Abaikan bila mode private browser membatasi localStorage
    }
  }, [cartItems]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const existingPeople = useMemo(() => {
    const seen = new Map<string, string>();
    for (const entry of cartItems) {
      const trimmed = entry.forPerson.trim();
      if (trimmed) {
        const lower = trimmed.toLowerCase();
        if (!seen.has(lower)) {
          seen.set(lower, trimmed);
        }
      }
    }
    return Array.from(seen.values());
  }, [cartItems]);

  const totalQty = useMemo(() => getCartTotalQty(cartItems), [cartItems]);
  const subtotal = useMemo(() => getCartSubtotal(cartItems), [cartItems]);

  const handleOpenCart = useCallback(() => setIsCartOpen(true), []);
  const handleCloseCart = useCallback(() => setIsCartOpen(false), []);
  const handleCloseModal = useCallback(() => setActiveModalTarget(null), []);

  const handleScrollToMenu = useCallback(() => {
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Tambah cepat +1 porsi standar dari kartu katalog (stepper - 1 +)
  const handleQuickAddItem = useCallback(
    (item: MenuItem) => {
      const key = makeCartKey(item.id, [], '');
      setCartItems((prev) => {
        const idx = prev.findIndex((entry) => entry.key === key);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(99, updated[idx].quantity + 1),
          };
          return updated;
        }
        return [
          ...prev,
          {
            key,
            itemId: item.id,
            name: item.name,
            basePrice: item.price,
            selectedOptions: [],
            forPerson: '',
            quantity: 1,
            isSecret: false,
          },
        ];
      });
      showToast(`${item.name} ditambahkan`);
    },
    [showToast],
  );

  // Kurangi 1 porsi dari kartu katalog (prioritaskan entri standar, lalu entri terakhir milik item tersebut)
  const handleQuickDecrementItem = useCallback((item: MenuItem) => {
    const defaultKey = makeCartKey(item.id, [], '');
    setCartItems((prev) => {
      let targetIdx = prev.findIndex((entry) => entry.key === defaultKey);
      if (targetIdx < 0) {
        for (let i = prev.length - 1; i >= 0; i -= 1) {
          if (prev[i].itemId === item.id) {
            targetIdx = i;
            break;
          }
        }
      }
      if (targetIdx < 0) return prev;

      const updated = [...prev];
      const nextQty = updated[targetIdx].quantity - 1;
      if (nextQty <= 0) {
        updated.splice(targetIdx, 1);
      } else {
        updated[targetIdx] = { ...updated[targetIdx], quantity: nextQty };
      }
      return updated;
    });
  }, []);

  const handleOpenCustomModal = useCallback((item: MenuItem) => {
    setActiveModalTarget({ item, isSecret: false });
  }, []);

  const handleChooseSecretItem = useCallback((secret: SecretMenuItem) => {
    setActiveModalTarget({
      item: toSecretAsMenuItem(secret),
      isSecret: true,
    });
  }, []);

  const handleConfirmAddToCart = useCallback(
    ({
      item,
      selectedOptions,
      forPerson,
      quantity,
      isSecret,
    }: {
      item: MenuItem;
      selectedOptions: CustomOption[];
      forPerson: string;
      quantity: number;
      isSecret?: boolean;
    }) => {
      const key = makeCartKey(item.id, selectedOptions, forPerson);
      setCartItems((prev) => {
        const idx = prev.findIndex((entry) => entry.key === key);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(99, updated[idx].quantity + quantity),
          };
          return updated;
        }
        return [
          ...prev,
          {
            key,
            itemId: item.id,
            name: item.name,
            basePrice: item.price,
            selectedOptions,
            forPerson,
            quantity: Math.min(99, Math.max(1, quantity)),
            isSecret,
          },
        ];
      });

      const personSuffix = forPerson ? ` (untuk ${forPerson})` : '';
      showToast(`${item.name}${personSuffix} ditambahkan`);
    },
    [showToast],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: Math.min(99, entry.quantity + delta) }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
    showToast('Keranjang dikosongkan');
  }, [showToast]);

  return (
    <div className="pd28-canvas-bg relative min-h-screen overflow-x-clip text-[#18110F]">
      {/* Lapisan Ambient Radial Gradient Hangat (z-0 pointer-events-none) */}
      <PageAmbientBackdrop />

      {/* 1. Clean Minimalist Sticky Navbar */}
      <TopBar
        wibStatus={wibStatus}
        totalQty={totalQty}
        activeSection={activeSection}
        onOpenCart={handleOpenCart}
      />

      <main className="relative z-10">
        {/* 2 & 3. Asymmetric Editorial Hero + Floating 4-Column Trust Strip */}
        <HeroSection onScrollToMenu={handleScrollToMenu} />

        {/* 4. Katalog Kategori & Bento Menu + Quick Stepper & Mode Patungan */}
        <MenuCatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onQuickAddItem={handleQuickAddItem}
          onQuickDecrementItem={handleQuickDecrementItem}
          onOpenCustomModal={handleOpenCustomModal}
          cartItems={cartItems}
        />

        {/* 5. Spotlight Menu Rahasia PD 28 (#680E17 + 3 Kartu Putih Bersih) */}
        <SecretMenuSection onSelectSecretItem={handleChooseSecretItem} />

        {/* 6. Kalkulator Paket Jumat Berkah (Split Spotlight + Struk #18110F) */}
        <B2BCalculatorSection />

        {/* 7. Spotlight Program Porsi Gantung */}
        <PorsiGantungSection />

        {/* 8a. Digital Pass Kupon Kunjungan */}
        <CouponsSection />

        {/* 8b. Bento Lokasi, Dark Impact Strip & Clean Footer */}
        <LocationFooterSection wibStatus={wibStatus} />
      </main>

      {/* Bottom Sheet / Modal Custom Racikan & Mode Patungan */}
      <ItemCustomModal
        item={activeModalTarget?.item ?? null}
        isSecret={activeModalTarget?.isSecret ?? false}
        existingPeople={existingPeople}
        onClose={handleCloseModal}
        onConfirmAdd={handleConfirmAddToCart}
      />

      {/* Drawer Keranjang & Checkout WhatsApp */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={handleCloseCart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Smart Mobile Bottom Bar */}
      <FloatingActionBar
        totalQty={totalQty}
        subtotal={subtotal}
        onOpenCart={handleOpenCart}
      />

      {/* Toast Umpan Balik Ringan */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-pop pointer-events-none fixed bottom-20 left-1/2 z-50 flex max-w-[92vw] items-center gap-2 rounded-full bg-[#18110F] px-4 py-2.5 text-xs font-bold text-white shadow-xl sm:bottom-24 sm:text-sm"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-[#F7B917]"
            aria-hidden="true"
          />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
