"use client";

import * as React from "react";
import { ArrowUpDown, Eye, Heart, Plus, Star } from "lucide-react";
import {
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

function ProductCard({ product }: { product: StoreProduct }) {
  const { addToCart, toggleWishlist, isWishlisted, setActiveProduct } = useStore();
  const [hovered, setHovered] = React.useState(false);
  const saved = isWishlisted(product.id);

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-lg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/55 p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 30%, color-mix(in oklab, var(--color-foreground) 5%, transparent), transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          {product.badge ? (
            <span className="rounded-full bg-foreground px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-background uppercase">
              {product.badge}
            </span>
          ) : (
            <span className="rounded-full border border-border bg-background/80 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              {product.weight}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`inline-flex size-8 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
              saved
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background/80 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Heart className={`size-3.5 ${saved ? "fill-current" : ""}`} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setActiveProduct(product)}
          className="relative mx-auto mt-2 block h-[78%] w-full cursor-pointer text-left focus-visible:outline-none"
          aria-label={`Inspect ${product.name}`}
        >
          {product.image && (
            <>
              <img
                src={product.image}
                alt={product.name}
                className={`absolute inset-0 size-full object-contain object-center transition-all duration-500 ${
                  hovered && product.backImage ? "scale-95 opacity-0" : "scale-100 opacity-100"
                }`}
              />
              {product.backImage && (
                <img
                  src={product.backImage}
                  alt={`${product.name} back view`}
                  className={`absolute inset-0 size-full object-contain object-center transition-all duration-500 ${
                    hovered ? "scale-105 opacity-100" : "scale-95 opacity-0"
                  }`}
                />
              )}
            </>
          )}
        </button>

        {/* Quick add size strip */}
        <div className="absolute inset-x-3 bottom-3 z-20 translate-y-2 rounded-xl border border-border/80 bg-background/95 p-2 opacity-0 shadow-md backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
            <span>Quick Add</span>
            <button
              type="button"
              onClick={() => setActiveProduct(product)}
              className="inline-flex items-center gap-1 text-foreground hover:underline"
            >
              <Eye className="size-3" />
              Inspect
            </button>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {(["XS", "S", "M", "L", "XL"] as SizeOption[]).map((sz) => {
              const available = product.sizes.includes(sz);
              return (
                <button
                  key={sz}
                  type="button"
                  disabled={!available}
                  onClick={() => addToCart(product.id, sz)}
                  className="inline-flex h-7 items-center justify-center rounded-md border border-border text-[11px] font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-35"
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {product.category} · {product.colorName}
              </p>
              <button
                type="button"
                onClick={() => setActiveProduct(product)}
                className="mt-0.5 text-left text-sm font-semibold tracking-tight hover:underline"
              >
                {product.name}
              </button>
            </div>
            <span className="font-mono text-sm font-semibold">${product.price}</span>
          </div>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-border/60 pt-3">
          <div className="flex items-center gap-2">
            <span
              className="size-3.5 rounded-full border border-foreground/20 shadow-inner"
              style={{ backgroundColor: product.color }}
              title={product.colorName}
            />
            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Star className="size-3 fill-foreground text-foreground" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, product.sizes.includes("M") ? "M" : product.sizes[0])}
            className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <Plus className="size-3" />
            Add
          </button>
        </div>
      </div>
    </article>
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
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Archive Collection · 10 Garments
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Everyday architectural silhouettes
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
            Hover any card to reveal the back drape, choose a size for instant bag addition, or click to inspect full fabric metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs">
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
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? STORE_PRODUCTS.length
                : STORE_PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? "bg-foreground text-background"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
                <span className="font-mono text-[10px] opacity-70">{count}</span>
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
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
