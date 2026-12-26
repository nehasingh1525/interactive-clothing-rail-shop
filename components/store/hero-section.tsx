"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Check, Heart, Pause, Play, ShoppingBag, SlidersHorizontal } from "lucide-react";
import ClothingRailHero, { type RailGarment } from "@/components/ui/product-rail-gallery";
import {
  getProductById,
  STORE_PRODUCTS,
  type ProductCategory,
  type SizeOption,
} from "@/lib/catalog";
import { useStore } from "@/components/store/store-context";

const RAIL_FILTERS: Array<"All" | ProductCategory> = [
  "All",
  "Tees",
  "Knitwear",
  "Shirts",
  "Hoodies",
];

function RailDetailShopBar({
  item,
  onClose,
}: {
  item: RailGarment;
  onClose: () => void;
}) {
  const product = getProductById(item.id);
  const { addToCart, toggleWishlist, isWishlisted, setActiveProduct } = useStore();
  const sizes = product?.sizes ?? (["XS", "S", "M", "L", "XL"] as SizeOption[]);
  const [size, setSize] = React.useState<SizeOption>(sizes.includes("M") ? "M" : sizes[0]);
  const [justAdded, setJustAdded] = React.useState(false);

  if (!product) return null;
  const saved = isWishlisted(product.id);

  return (
    <div className="flex flex-col gap-3.5 text-left">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {product.colorName} · {product.weight}
          </p>
          <p className="mt-0.5 text-lg font-semibold tracking-tight">${product.price}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            onClose();
            window.setTimeout(() => setActiveProduct(product), 280);
          }}
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Full specs & sizing
          <ArrowDownRight className="size-3.5" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
        {sizes.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSize(s)}
            className={`h-8 min-w-9 rounded-full border px-2.5 text-xs font-medium transition-colors ${
              size === s
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            addToCart(product.id, size, 1, false);
            setJustAdded(true);
            window.setTimeout(() => setJustAdded(false), 1400);
          }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:scale-[1.01]"
        >
          {justAdded ? <Check className="size-4" /> : <ShoppingBag className="size-4" />}
          {justAdded ? `Added (${size})` : `Add to bag · $${product.price}`}
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className={`inline-flex size-10 items-center justify-center rounded-full border transition-colors ${
            saved
              ? "border-foreground bg-foreground/10 text-foreground"
              : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
          }`}
        >
          <Heart className={`size-4 ${saved ? "fill-current" : ""}`} />
        </motion.button>
      </div>
    </div>
  );
}

export function HeroRailSection() {
  const [filter, setFilter] = React.useState<"All" | ProductCategory>("All");
  const [autoplay, setAutoplay] = React.useState(true);
  const [hanger, setHanger] = React.useState<"none" | "wood" | "matte">("none");

  const railItems = React.useMemo(
    () =>
      filter === "All"
        ? STORE_PRODUCTS
        : STORE_PRODUCTS.filter((item) => item.category === filter),
    [filter],
  );

  return (
    <section id="rail-hero" className="relative border-b border-border/70">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pt-5 sm:px-6 lg:px-8">
        <div className="relative flex flex-wrap items-center gap-1 rounded-full border border-border/80 bg-card/70 p-1 backdrop-blur-md">
          {RAIL_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  active ? "text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-rail-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-foreground"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="hidden items-center gap-1 rounded-full border border-border bg-card/70 px-2 py-1 backdrop-blur-md sm:inline-flex">
            <SlidersHorizontal className="ml-1 size-3 text-muted-foreground" />
            <span className="px-1 text-[11px] text-muted-foreground">Hanger</span>
            {(["none", "wood", "matte"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setHanger(mode)}
                className={`relative rounded-full px-2.5 py-0.5 text-[11px] capitalize transition-colors ${
                  hanger === mode ? "text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {hanger === mode && (
                  <motion.span
                    layoutId="hero-hanger-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-foreground"
                  />
                )}
                <span className="relative z-10">{mode}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAutoplay((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-md transition-colors hover:text-foreground"
          >
            {autoplay ? <Pause className="size-3" /> : <Play className="size-3" />}
            {autoplay ? "Auto-turn on" : "Auto-turn off"}
          </button>
        </div>
      </div>

      <ClothingRailHero
        key={filter}
        items={railItems}
        hanger={hanger}
        eyebrow={`Season 04 · ${railItems.length} ${railItems.length === 1 ? "piece" : "pieces"} on the rail`}
        heading="Handle every garment before you add it to bag."
        caption="Brush along the rail, drag a hanger sideways, or lift any piece to spin front-to-back and choose your size."
        autoplay={autoplay}
        renderDetailFooter={(item, close) => (
          <RailDetailShopBar item={item} onClose={close} />
        )}
        action={
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background shadow-sm transition-shadow hover:shadow-md"
            >
              Shop the full edit
              <ArrowDownRight className="size-4" />
            </a>
            <a
              href="#capsules"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Explore 3-piece capsules
            </a>
          </div>
        }
      />
    </section>
  );
}
