"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpDown, Check, Eye, Heart, Plus, Star } from "lucide-react";
import {
  APPLE_EASE,
  BlurTextReveal,
  FadeReveal,
  SpotlightCard,
} from "@/components/ui/motion-primitives";
import {
  getProductSwatches,
  STORE_PRODUCTS,
  type ProductCategory,
  type SizeOption,
  type StoreProduct,
} from "@/lib/catalog";
import { useStore } from "@/components/store/store-context";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";
type WeightFilter = "all" | "heavy" | "fleece" | "knit";

const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Tees",
  "Knitwear",
  "Shirts",
  "Hoodies",
];

function ProductCard({ product, index }: { product: StoreProduct; index: number }) {
  const { addToCart, toggleWishlist, isWishlisted, setActiveProduct } = useStore();
  const [selectedVariant, setSelectedVariant] = React.useState<StoreProduct>(product);
  const [hovered, setHovered] = React.useState(false);
  const [addedSize, setAddedSize] = React.useState<SizeOption | null>(null);
  const [heartPulse, setHeartPulse] = React.useState(false);

  React.useEffect(() => {
    setSelectedVariant(product);
  }, [product]);

  const swatches = React.useMemo(() => getProductSwatches(product), [product]);
  const saved = isWishlisted(selectedVariant.id);

  const handleQuickAdd = (sz: SizeOption) => {
    addToCart(selectedVariant.id, sz);
    setAddedSize(sz);
    window.setTimeout(() => setAddedSize(null), 1100);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(selectedVariant.id);
    setHeartPulse(true);
    window.setTimeout(() => setHeartPulse(false), 500);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: APPLE_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col"
    >
      <SpotlightCard className="flex flex-1 flex-col rounded-2xl border border-border/80 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.22)]">
        {/* Media stage */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/45 p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at 50% 28%, color-mix(in oklab, var(--color-foreground) 6%, transparent), transparent 72%)",
            }}
          />

          {/* Top badges + wishlist heart burst */}
          <div className="relative z-20 flex items-center justify-between gap-2">
            {selectedVariant.badge ? (
              <span className="rounded-full bg-foreground px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-background uppercase">
                {selectedVariant.badge}
              </span>
            ) : (
              <span className="rounded-full border border-border bg-background/85 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-sm">
                {selectedVariant.weight}
              </span>
            )}

            <div className="flex items-center gap-1.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => setActiveProduct(selectedVariant)}
                aria-label={`Quick view ${selectedVariant.name}`}
                className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-background/85 text-muted-foreground opacity-0 backdrop-blur-md transition-all duration-200 hover:border-foreground/40 hover:text-foreground group-hover:opacity-100"
              >
                <Eye className="size-3.5" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.82 }}
                animate={heartPulse ? { scale: [1, 1.28, 0.94, 1] } : { scale: 1 }}
                transition={{ duration: 0.38 }}
                onClick={handleWishlist}
                aria-label={
                  saved
                    ? `Remove ${selectedVariant.name} from wishlist`
                    : `Save ${selectedVariant.name} to wishlist`
                }
                className={`relative inline-flex size-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                  saved
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background/85 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                <Heart className={`size-3.5 transition-transform ${saved ? "fill-current" : ""}`} />
                {heartPulse && saved && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0.8 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-foreground"
                  />
                )}
              </motion.button>
            </div>
          </div>

          {/* Front / Back animated image swap */}
          <button
            type="button"
            onClick={() => setActiveProduct(selectedVariant)}
            className="relative mx-auto mt-1 block h-[78%] w-full cursor-pointer text-left focus-visible:outline-none"
            aria-label={`Inspect ${selectedVariant.name}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedVariant.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: APPLE_EASE }}
                className="relative size-full"
              >
                {selectedVariant.image && (
                  <>
                    <img
                      src={selectedVariant.image}
                      alt={selectedVariant.name}
                      className={`absolute inset-0 size-full object-contain object-center transition-all duration-500 ease-out ${
                        hovered && selectedVariant.backImage
                          ? "scale-95 opacity-0"
                          : "scale-100 opacity-100 group-hover:scale-[1.03]"
                      }`}
                    />
                    {selectedVariant.backImage && (
                      <img
                        src={selectedVariant.backImage}
                        alt={`${selectedVariant.name} back view`}
                        className={`absolute inset-0 size-full object-contain object-center transition-all duration-500 ease-out ${
                          hovered ? "scale-[1.04] opacity-100" : "scale-95 opacity-0"
                        }`}
                      />
                    )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Subtle Front/Back pill indicator */}
          {selectedVariant.backImage && (
            <span className="pointer-events-none absolute left-4 bottom-4 z-10 rounded-full border border-border/70 bg-background/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground opacity-80 backdrop-blur-sm transition-opacity group-hover:opacity-0">
              {hovered ? "Back" : "Front"}
            </span>
          )}

          {/* Quick-add size selector bar */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 translate-y-3 rounded-xl border border-border/90 bg-background/95 p-2 opacity-0 shadow-lg backdrop-blur-xl transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
            <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              <span>{addedSize ? `Added ${addedSize}` : "Quick Add Size"}</span>
              <button
                type="button"
                onClick={() => setActiveProduct(selectedVariant)}
                className="inline-flex items-center gap-1 text-foreground hover:underline"
              >
                <Eye className="size-3" />
                Quick view
              </button>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {(["XS", "S", "M", "L", "XL"] as SizeOption[]).map((sz) => {
                const available = selectedVariant.sizes.includes(sz);
                const isAdded = addedSize === sz;
                return (
                  <motion.button
                    key={sz}
                    type="button"
                    whileTap={available ? { scale: 0.9 } : undefined}
                    disabled={!available}
                    onClick={() => handleQuickAdd(sz)}
                    className={`inline-flex h-7 items-center justify-center rounded-md border text-[11px] font-medium transition-colors ${
                      isAdded
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
                    } disabled:cursor-not-allowed disabled:opacity-35`}
                  >
                    {isAdded ? <Check className="size-3" /> : sz}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Metadata & interactive color swatches */}
        <div className="relative z-10 flex flex-1 flex-col justify-between gap-3 p-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {selectedVariant.category} · {selectedVariant.colorName}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveProduct(selectedVariant)}
                  className="mt-0.5 text-left text-sm font-semibold tracking-tight hover:underline"
                >
                  {selectedVariant.name}
                </button>
              </div>
              <span className="font-mono text-sm font-semibold">${selectedVariant.price}</span>
            </div>

            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {selectedVariant.description}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-border/60 pt-3">
            {/* Interactive Color Swatches */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Colorways">
              {swatches.map((swatch) => {
                const isSelected = swatch.id === selectedVariant.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelectedVariant(swatch)}
                    title={swatch.colorName}
                    aria-label={`Select colorway ${swatch.colorName}`}
                    aria-pressed={isSelected}
                    className={`relative size-4 rounded-full border transition-transform ${
                      isSelected
                        ? "scale-110 border-foreground ring-1 ring-foreground ring-offset-2 ring-offset-card"
                        : "border-foreground/20 hover:scale-110"
                    }`}
                    style={{ backgroundColor: swatch.color }}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <Star className="size-3 fill-foreground text-foreground" />
                {selectedVariant.rating.toFixed(1)}
              </span>

              <button
                type="button"
                onClick={() =>
                  handleQuickAdd(
                    selectedVariant.sizes.includes("M") ? "M" : selectedVariant.sizes[0],
                  )
                }
                className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Plus className="size-3" />
                Add
              </button>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export function CatalogSection() {
  const [category, setCategory] = React.useState<"All" | ProductCategory>("All");
  const [weight, setWeight] = React.useState<WeightFilter>("all");
  const [sort, setSort] = React.useState<SortKey>("featured");

  const filtered = React.useMemo(() => {
    let list = [...STORE_PRODUCTS];
    if (category !== "All") {
      list = list.filter((item) => item.category === category);
    }
    if (weight === "heavy") {
      list = list.filter((item) => item.weight.includes("240") || item.weight.includes("265"));
    } else if (weight === "fleece") {
      list = list.filter((item) => item.weight.includes("400"));
    } else if (weight === "knit") {
      list = list.filter((item) => item.kind === "knit");
    }

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, weight, sort]);

  return (
    <section id="collection" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeReveal className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Archive Collection · 10 Garments
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            <BlurTextReveal text="Everyday architectural silhouettes" />
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
            Hover any card to reveal the back drape, switch color swatches live, choose a size for instant bag addition, or open Quick View.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs">
            <ArrowUpDown className="size-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-transparent font-medium text-foreground outline-none"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </label>
        </div>
      </FadeReveal>

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All"
                ? STORE_PRODUCTS.length
                : STORE_PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-background"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-foreground"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span className="relative z-10 font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["all", "All fabrics"],
              ["heavy", "240+ gsm Jersey"],
              ["fleece", "400 gsm Fleece"],
              ["knit", "Knit & Slub"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setWeight(key)}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                weight === key
                  ? "bg-secondary text-secondary-foreground ring-1 ring-foreground/20"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="text-sm font-medium">No garments match this filter combination.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setWeight("all");
            }}
            className="mt-3 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>
      )}
    </section>
  );
}
