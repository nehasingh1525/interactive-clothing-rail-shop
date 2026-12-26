"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "motion/react";
import { ScrollProgressBar } from "@/components/ui/motion-primitives";
import { getProductById, STORE_PRODUCTS, type SizeOption, type StoreProduct } from "@/lib/catalog";

export interface CartItem {
  productId: string;
  size: SizeOption;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

export const FREE_SHIPPING_THRESHOLD = 150;

const PROMO_RATES: Record<string, { type: "percent" | "fixed"; value: number; label: string }> = {
  RAIL15: { type: "percent", value: 0.15, label: "15% off seasonal edit" },
  ATELIER10: { type: "fixed", value: 10, label: "$10 off order" },
};

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  promoCode: string | null;
  promoLabel: string | null;
  subtotal: number;
  discount: number;
  totalItems: number;
  cartOpen: boolean;
  wishlistOpen: boolean;
  searchOpen: boolean;
  checkoutOpen: boolean;
  activeProduct: StoreProduct | null;
  theme: "light" | "dark";
  toasts: ToastMessage[];
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setActiveProduct: (product: StoreProduct | null) => void;
  toggleTheme: () => void;
  addToCart: (productId: string, size?: SizeOption, quantity?: number, openDrawer?: boolean) => void;
  addManyToCart: (productIds: string[], size?: SizeOption) => void;
  updateQuantity: (productId: string, size: SizeOption, delta: number) => void;
  removeFromCart: (productId: string, size: SizeOption) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  notify: (title: string, description?: string) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = React.createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "atelier-rail-store-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = React.useState<CartItem[]>([
    { productId: "bone-tee", size: "M", quantity: 1 },
  ]);
  const [wishlist, setWishlist] = React.useState<string[]>(["cardigan-olive", "oxford-sky"]);
  const [promoCode, setPromoCode] = React.useState<string | null>(null);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [wishlistOpen, setWishlistOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);
  const [activeProduct, setActiveProduct] = React.useState<StoreProduct | null>(null);
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);
  const hydrated = React.useRef(false);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          cart?: CartItem[];
          wishlist?: string[];
          promoCode?: string | null;
          theme?: "light" | "dark";
        };
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (parsed.promoCode && PROMO_RATES[parsed.promoCode]) setPromoCode(parsed.promoCode);
        if (parsed.theme === "dark" || parsed.theme === "light") setTheme(parsed.theme);
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setTheme("dark");
      }
    } catch {
      // Ignore malformed storage
    } finally {
      hydrated.current = true;
    }
  }, []);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (!hydrated.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist, promoCode, theme }));
    } catch {
      // Ignore quota errors
    }
  }, [cart, wishlist, promoCode, theme]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const dismissToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = React.useCallback((title: string, description?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, description }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const addToCart = React.useCallback(
    (productId: string, size: SizeOption = "M", quantity = 1, openDrawer = true) => {
      const product = getProductById(productId);
      if (!product) return;
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.productId === productId && item.size === size);
        if (idx > -1) {
          return prev.map((item, i) =>
            i === idx ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [...prev, { productId, size, quantity }];
      });
      notify(`Added to bag`, `${product.name} · Size ${size}`);
      if (openDrawer) setCartOpen(true);
    },
    [notify],
  );

  const addManyToCart = React.useCallback(
    (productIds: string[], size: SizeOption = "M") => {
      setCart((prev) => {
        const next = [...prev];
        for (const id of productIds) {
          const product = getProductById(id);
          if (!product) continue;
          const chosenSize = product.sizes.includes(size) ? size : product.sizes[0] ?? "M";
          const idx = next.findIndex((item) => item.productId === id && item.size === chosenSize);
          if (idx > -1) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({ productId: id, size: chosenSize, quantity: 1 });
          }
        }
        return next;
      });
      notify("Capsule added to bag", `${productIds.length} pieces added in size ${size}`);
      setCartOpen(true);
    },
    [notify],
  );

  const updateQuantity = React.useCallback((productId: string, size: SizeOption, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = React.useCallback((productId: string, size: SizeOption) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  }, []);

  const clearCart = React.useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const toggleWishlist = React.useCallback(
    (productId: string) => {
      const product = STORE_PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (product) {
          notify(
            exists ? "Removed from saved" : "Saved to wishlist",
            product.name,
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [notify],
  );

  const isWishlisted = React.useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const applyPromo = React.useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      if (!PROMO_RATES[code]) {
        notify("Invalid promo code", "Try RAIL15 for 15% off or ATELIER10 for $10 off.");
        return false;
      }
      setPromoCode(code);
      notify(`Code ${code} applied`, PROMO_RATES[code].label);
      return true;
    },
    [notify],
  );

  const removePromo = React.useCallback(() => {
    setPromoCode(null);
  }, []);

  const toggleTheme = React.useCallback(() => {
    const nextTheme = theme === "light" ? "dark" : "light";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition || reduced) {
      setTheme(nextTheme);
      return;
    }

    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        root.classList.toggle("dark", nextTheme === "dark");
        setTheme(nextTheme);
      });
    });

    transition.finished
      .finally(() => {
        root.classList.remove("theme-transitioning");
      })
      .catch(() => {
        root.classList.remove("theme-transitioning");
      });
  }, [theme]);

  const subtotal = React.useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.productId);
        return sum + (product?.price ?? 0) * item.quantity;
      }, 0),
    [cart],
  );

  const discount = React.useMemo(() => {
    if (!promoCode || subtotal <= 0) return 0;
    const rule = PROMO_RATES[promoCode];
    if (!rule) return 0;
    return rule.type === "percent"
      ? Math.round(subtotal * rule.value * 100) / 100
      : Math.min(subtotal, rule.value);
  }, [promoCode, subtotal]);

  const totalItems = React.useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const promoLabel = promoCode ? PROMO_RATES[promoCode]?.label ?? null : null;

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      <StoreContext.Provider
        value={{
          cart,
          wishlist,
          promoCode,
          promoLabel,
          subtotal,
          discount,
          totalItems,
          cartOpen,
          wishlistOpen,
          searchOpen,
          checkoutOpen,
          activeProduct,
          theme,
          toasts,
          setCartOpen,
          setWishlistOpen,
          setSearchOpen,
          setCheckoutOpen,
          setActiveProduct,
          toggleTheme,
          addToCart,
          addManyToCart,
          updateQuantity,
          removeFromCart,
          clearCart,
          toggleWishlist,
          isWishlisted,
          applyPromo,
          removePromo,
          notify,
          dismissToast,
        }}
      >
        {children}
      </StoreContext.Provider>
    </MotionConfig>
  );
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
