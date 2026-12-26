"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { APPLE_EASE } from "@/components/ui/motion-primitives";
import { getProductById, getRecommendedProducts } from "@/lib/catalog";
import { FREE_SHIPPING_THRESHOLD, useStore } from "@/components/store/store-context";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    setActiveProduct,
    subtotal,
    discount,
    promoCode,
    promoLabel,
    applyPromo,
    removePromo,
    addToCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const [codeInput, setCodeInput] = React.useState("");

  React.useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  const totalAfterDiscount = Math.max(0, subtotal - discount);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totalAfterDiscount);
  const progress = Math.min(100, Math.round((totalAfterDiscount / FREE_SHIPPING_THRESHOLD) * 100));

  const recommendations = React.useMemo(
    () => getRecommendedProducts(cart.map((item) => item.productId), 3),
    [cart],
  );

  return (
    <AnimatePresence>
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-background/75 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="size-4" />
                <h2 className="text-base font-semibold tracking-tight">Your Bag</h2>
                <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </motion.button>
            </div>

            {/* Animated Free Shipping Meter */}
            <div className="border-b border-border bg-muted/40 px-6 py-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  {remainingForFreeShipping === 0 ? (
                    <Sparkles className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Truck className="size-3.5" />
                  )}
                  {remainingForFreeShipping === 0
                    ? "Complimentary express shipping unlocked!"
                    : `Add $${remainingForFreeShipping.toFixed(0)} more for free express shipping`}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">{progress}%</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                <motion.div
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 220, damping: 28 }}
                  className={`h-full rounded-full ${
                    remainingForFreeShipping === 0
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : "bg-foreground"
                  }`}
                />
              </div>
            </div>

            {/* Line Items + Personalized Recommendations */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <ShoppingBag className="size-5" />
                  </span>
                  <p className="mt-4 text-sm font-medium">Your bag is empty</p>
                  <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                    Lift a garment from the rail or pick a recommended staple below.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-5 rounded-full bg-foreground px-5 py-2 text-xs font-medium text-background"
                  >
                    Explore the rail
                  </button>
                </motion.div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {cart.map((entry) => {
                      const product = getProductById(entry.productId);
                      if (!product) return null;
                      return (
                        <motion.li
                          key={`${entry.productId}-${entry.size}`}
                          layout
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 24, height: 0, marginBottom: 0 }}
                          transition={{ duration: 0.25, ease: APPLE_EASE }}
                          className="flex gap-4 overflow-hidden rounded-2xl border border-border bg-background/60 p-3"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setCartOpen(false);
                              setActiveProduct(product);
                            }}
                            className="relative h-24 w-18 shrink-0 overflow-hidden rounded-xl bg-muted/60 p-1.5"
                          >
                            {product.image && (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="size-full object-contain"
                              />
                            )}
                          </button>

                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-medium leading-snug">{product.name}</p>
                                <p className="mt-0.5 text-[11px] text-muted-foreground">
                                  Size {entry.size} · {product.colorName}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(entry.productId, entry.size)}
                                aria-label={`Remove ${product.name}`}
                                className="text-muted-foreground transition-colors hover:text-destructive"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>

                            <div className="mt-2 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-border bg-card px-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(entry.productId, entry.size, -1)}
                                  aria-label="Decrease quantity"
                                  className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                                >
                                  <Minus className="size-3" />
                                </button>
                                <span className="w-6 text-center font-mono text-xs">
                                  {entry.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(entry.productId, entry.size, 1)}
                                  aria-label="Increase quantity"
                                  className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                                >
                                  <Plus className="size-3" />
                                </button>
                              </div>
                              <span className="font-mono text-sm font-semibold">
                                ${(product.price * entry.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}

              {/* Personalized Cross-Sell Recommendations */}
              {recommendations.length > 0 && (
                <div className="mt-6 border-t border-border/70 pt-5">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Complete Your Rail
                    </p>
                    <span className="text-[11px] text-muted-foreground">Pairs well</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {recommendations.map((rec) => (
                      <div
                        key={rec.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-muted/35 p-2.5 transition-colors hover:border-foreground/25"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setCartOpen(false);
                            setActiveProduct(rec);
                          }}
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <div className="size-11 shrink-0 overflow-hidden rounded-xl bg-card p-1">
                            {rec.image && (
                              <img
                                src={rec.image}
                                alt={rec.name}
                                className="size-full object-contain"
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium">{rec.name}</p>
                            <p className="font-mono text-[11px] text-muted-foreground">
                              ${rec.price} · {rec.weight}
                            </p>
                          </div>
                        </button>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.92 }}
                          onClick={() => addToCart(rec.id, rec.sizes.includes("M") ? "M" : rec.sizes[0], 1, true)}
                          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-border bg-card px-3 text-[11px] font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                        >
                          <Plus className="size-3" />
                          Add
                        </motion.button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Summary & Checkout */}
            {cart.length > 0 && (
              <div className="border-t border-border bg-background/85 p-6 backdrop-blur-md">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!codeInput.trim()) return;
                    if (applyPromo(codeInput)) setCodeInput("");
                  }}
                  className="flex gap-2"
                >
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Promo code (try RAIL15)"
                      className="h-9 w-full rounded-full border border-input bg-card pl-8 pr-3 text-xs outline-none focus:border-foreground"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-9 rounded-full border border-border bg-card px-4 text-xs font-medium transition-colors hover:bg-muted"
                  >
                    Apply
                  </button>
                </form>

                {promoCode && (
                  <div className="mt-2.5 flex items-center justify-between rounded-lg bg-secondary/70 px-3 py-1.5 text-xs">
                    <span>
                      Code <strong className="font-mono">{promoCode}</strong> ({promoLabel})
                    </span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div className="mt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="font-mono">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                      <span>Discount</span>
                      <span className="font-mono">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="font-mono">
                      {remainingForFreeShipping === 0 ? "Free" : "Calculated at checkout"}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2.5 text-sm font-semibold">
                    <span>Estimated Total</span>
                    <span className="font-mono">${totalAfterDiscount.toFixed(2)}</span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background shadow-sm transition-shadow hover:shadow-md"
                >
                  Proceed to Checkout
                  <ArrowRight className="size-4" />
                </motion.button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
