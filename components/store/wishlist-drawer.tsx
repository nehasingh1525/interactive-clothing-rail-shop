"use client";

import * as React from "react";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { getProductById, type SizeOption } from "@/lib/catalog";
import { useStore } from "@/components/store/store-context";

export function WishlistDrawer() {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setActiveProduct,
  } = useStore();
  const [selectedSizes, setSelectedSizes] = React.useState<Record<string, SizeOption>>({});

  React.useEffect(() => {
    if (!wishlistOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWishlistOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [wishlistOpen, setWishlistOpen]);

  if (!wishlistOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="absolute inset-0 bg-background/75 backdrop-blur-sm"
        onClick={() => setWishlistOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Heart className="size-4" />
            <h2 className="text-base font-semibold tracking-tight">Saved Pieces</h2>
            <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
              {wishlist.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {wishlist.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Heart className="size-5" />
              </span>
              <p className="mt-4 text-sm font-medium">No saved garments yet</p>
              <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                Tap the heart icon on any garment to keep track of pieces you are considering.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {wishlist.map((id) => {
                const product = getProductById(id);
                if (!product) return null;
                const chosenSize =
                  selectedSizes[id] ?? (product.sizes.includes("M") ? "M" : product.sizes[0]);

                return (
                  <li
                    key={id}
                    className="flex gap-4 rounded-2xl border border-border bg-background/60 p-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setWishlistOpen(false);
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
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="font-mono text-xs text-muted-foreground">
                            ${product.price} · {product.colorName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center gap-2">
                        <select
                          value={chosenSize}
                          onChange={(e) =>
                            setSelectedSizes((prev) => ({
                              ...prev,
                              [id]: e.target.value as SizeOption,
                            }))
                          }
                          aria-label={`Select size for ${product.name}`}
                          className="h-8 rounded-full border border-border bg-card px-2.5 text-xs font-medium outline-none"
                        >
                          {product.sizes.map((sz) => (
                            <option key={sz} value={sz}>
                              Size {sz}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => {
                            addToCart(id, chosenSize, 1, true);
                            setWishlistOpen(false);
                          }}
                          className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-foreground px-3 text-xs font-medium text-background"
                        >
                          <ShoppingBag className="size-3" />
                          Move to bag
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
