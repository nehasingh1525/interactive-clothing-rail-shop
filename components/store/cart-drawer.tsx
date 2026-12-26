"use client";

import * as React from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { getProductById } from "@/lib/catalog";
import { FREE_SHIPPING_THRESHOLD, useStore } from "@/components/store/store-context";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    subtotal,
    discount,
    promoCode,
    promoLabel,
    applyPromo,
    removePromo,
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

  if (!cartOpen) return null;

  const totalAfterDiscount = Math.max(0, subtotal - discount);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totalAfterDiscount);
  const progress = Math.min(100, Math.round((totalAfterDiscount / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="absolute inset-0 bg-background/75 backdrop-blur-sm"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-4" />
            <h2 className="text-base font-semibold tracking-tight">Your Bag</h2>
            <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
              {cart.reduce((sum, i) => sum + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
            className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Free shipping meter */}
        <div className="border-b border-border bg-muted/40 px-6 py-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Truck className="size-3.5" />
              {remainingForFreeShipping === 0
                ? "You unlocked complimentary express shipping!"
                : `Add $${remainingForFreeShipping.toFixed(0)} more for free express shipping`}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-foreground transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Line items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <ShoppingBag className="size-5" />
              </span>
              <p className="mt-4 text-sm font-medium">Your bag is empty</p>
              <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                Lift a garment from the rail or explore the collection grid to add your first piece.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-5 rounded-full bg-foreground px-5 py-2 text-xs font-medium text-background"
              >
                Explore the rail
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((entry) => {
                const product = getProductById(entry.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${entry.productId}-${entry.size}`}
                    className="flex gap-4 rounded-2xl border border-border bg-background/60 p-3"
                  >
                    <div className="relative h-24 w-18 shrink-0 overflow-hidden rounded-xl bg-muted/60 p-1.5">
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="size-full object-contain"
                        />
                      )}
                    </div>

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
                          <span className="w-6 text-center font-mono text-xs">{entry.quantity}</span>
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
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Summary & checkout */}
        {cart.length > 0 && (
          <div className="border-t border-border bg-background/80 p-6">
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

            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.01] active:scale-[0.99]"
            >
              Proceed to Checkout
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
