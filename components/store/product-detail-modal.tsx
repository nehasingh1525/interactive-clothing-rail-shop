"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Heart, Minus, Plus, Ruler, ShieldCheck, ShoppingBag, Star, Truck, X } from "lucide-react";
import { APPLE_EASE } from "@/components/ui/motion-primitives";
import { getProductSwatches, SIZE_GUIDE_ROWS, type SizeOption } from "@/lib/catalog";
import { useStore } from "@/components/store/store-context";

export function ProductDetailModal() {
  const { activeProduct, setActiveProduct, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [size, setSize] = React.useState<SizeOption>("M");
  const [quantity, setQuantity] = React.useState(1);
  const [view, setView] = React.useState<"front" | "back" | "side">("front");
  const [showGuide, setShowGuide] = React.useState(false);
  const [tab, setTab] = React.useState<"fabric" | "care">("fabric");

  React.useEffect(() => {
    if (!activeProduct) return;
    setSize(activeProduct.sizes.includes("M") ? "M" : activeProduct.sizes[0]);
    setQuantity(1);
    setView("front");
    setShowGuide(false);
  }, [activeProduct]);

  React.useEffect(() => {
    if (!activeProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProduct, setActiveProduct]);

  const swatches = React.useMemo(
    () => (activeProduct ? getProductSwatches(activeProduct) : []),
    [activeProduct],
  );

  const saved = activeProduct ? isWishlisted(activeProduct.id) : false;
  const currentImg = activeProduct
    ? view === "back"
      ? activeProduct.backImage ?? activeProduct.image
      : view === "side"
        ? activeProduct.sideImage ?? activeProduct.image
        : activeProduct.image
    : undefined;

  return (
    <AnimatePresence>
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={() => setActiveProduct(null)}
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
            className="relative z-10 grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product modal"
              className="absolute right-4 top-4 z-20 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/90 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            {/* Left gallery */}
            <div className="flex flex-col justify-between bg-muted/50 p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono">{activeProduct.sku}</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="size-3.5 fill-foreground text-foreground" />
                  {activeProduct.rating.toFixed(1)} · {activeProduct.reviewCount} reviews
                </span>
              </div>

              <div className="relative mx-auto my-6 aspect-[200/270] w-full max-w-[280px]">
                <AnimatePresence mode="wait">
                  {currentImg && (
                    <motion.img
                      key={`${activeProduct.id}-${view}`}
                      src={currentImg}
                      alt={`${activeProduct.name} (${view})`}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.24, ease: APPLE_EASE }}
                      className="size-full object-contain"
                    />
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-2">
                {(
                  [
                    ["front", "Front"],
                    ["back", "Back"],
                    ["side", "Side Profile"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setView(key)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      view === key
                        ? "text-background"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {view === key && (
                      <motion.span
                        layoutId="modal-view-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-foreground"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right purchase panel */}
            <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="size-3.5 rounded-full border border-foreground/20"
                    style={{ backgroundColor: activeProduct.color }}
                  />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {activeProduct.category} · {activeProduct.colorName}
                  </span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h2 id="product-modal-title" className="text-2xl font-semibold tracking-tight">
                    {activeProduct.name}
                  </h2>
                  <span className="font-mono text-xl font-semibold">${activeProduct.price}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {activeProduct.description}
                </p>

                {/* Colorway Swatches */}
                {swatches.length > 1 && (
                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Colorway:
                    </span>
                    <div className="flex items-center gap-2">
                      {swatches.map((swatch) => (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() => setActiveProduct(swatch)}
                          title={swatch.colorName}
                          aria-label={`Switch to ${swatch.colorName}`}
                          className={`size-5 rounded-full border transition-transform ${
                            swatch.id === activeProduct.id
                              ? "scale-110 border-foreground ring-2 ring-foreground ring-offset-2 ring-offset-card"
                              : "border-foreground/20 hover:scale-105"
                          }`}
                          style={{ backgroundColor: swatch.color }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Size picker */}
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Select Size
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowGuide((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline underline-offset-4"
                    >
                      <Ruler className="size-3.5" />
                      {showGuide ? "Hide size guide" : "Size guide"}
                    </button>
                  </div>

                  <div className="mt-2.5 grid grid-cols-5 gap-2">
                    {(["XS", "S", "M", "L", "XL"] as SizeOption[]).map((sz) => {
                      const available = activeProduct.sizes.includes(sz);
                      return (
                        <button
                          key={sz}
                          type="button"
                          disabled={!available}
                          onClick={() => setSize(sz)}
                          className={`h-10 rounded-xl border text-xs font-semibold transition-colors ${
                            size === sz
                              ? "border-foreground bg-foreground text-background"
                              : "border-border bg-background text-foreground hover:border-foreground/40"
                          } disabled:cursor-not-allowed disabled:opacity-35`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence>
                    {showGuide && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 overflow-hidden rounded-xl border border-border bg-muted/40"
                      >
                        <table className="w-full text-left text-[11px]">
                          <thead className="border-b border-border bg-muted/70 font-mono uppercase text-muted-foreground">
                            <tr>
                              <th className="px-3 py-2">Size</th>
                              <th className="px-3 py-2">Chest</th>
                              <th className="px-3 py-2">Length</th>
                              <th className="px-3 py-2">Shoulder</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SIZE_GUIDE_ROWS.map((row) => (
                              <tr key={row.size} className="border-b border-border/50 last:border-0">
                                <td className="px-3 py-1.5 font-semibold">{row.size}</td>
                                <td className="px-3 py-1.5 text-muted-foreground">{row.chest}</td>
                                <td className="px-3 py-1.5 text-muted-foreground">{row.length}</td>
                                <td className="px-3 py-1.5 text-muted-foreground">{row.shoulder}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Quantity + Actions */}
                <div className="mt-6 flex items-center gap-2.5">
                  <div className="inline-flex h-11 items-center rounded-full border border-border bg-background px-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-7 text-center font-mono text-xs font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                      className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      addToCart(activeProduct.id, size, quantity, true);
                      setActiveProduct(null);
                    }}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background"
                  >
                    <ShoppingBag className="size-4" />
                    Add to bag · ${(activeProduct.price * quantity).toFixed(0)}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={() => toggleWishlist(activeProduct.id)}
                    aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                    className={`inline-flex size-11 items-center justify-center rounded-full border transition-colors ${
                      saved
                        ? "border-foreground bg-foreground/10 text-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Heart className={`size-4 ${saved ? "fill-current" : ""}`} />
                  </motion.button>
                </div>

                {/* Specs tabs */}
                <div className="mt-6 border-t border-border pt-4">
                  <div className="flex gap-5 border-b border-border/70 pb-2 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setTab("fabric")}
                      className={
                        tab === "fabric"
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }
                    >
                      Fabric & Fit
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab("care")}
                      className={
                        tab === "care"
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }
                    >
                      Care Instructions
                    </button>
                  </div>

                  {tab === "fabric" ? (
                    <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <dt className="text-muted-foreground">Composition</dt>
                        <dd className="mt-0.5 font-medium">{activeProduct.fabric}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Weight</dt>
                        <dd className="mt-0.5 font-medium">{activeProduct.weight}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Silhouette</dt>
                        <dd className="mt-0.5 font-medium">{activeProduct.fit}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Availability</dt>
                        <dd className="mt-0.5 inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                          <Check className="size-3" /> In stock
                        </dd>
                      </div>
                    </dl>
                  ) : (
                    <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                      {activeProduct.care.map((rule) => (
                        <li key={rule} className="flex items-center gap-2">
                          <span className="size-1 rounded-full bg-foreground/40" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-border/70 pt-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="size-3.5" /> Free shipping over $150
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5" /> 30-day studio returns
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
