"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { APPLE_EASE } from "@/components/ui/motion-primitives";
import { STORE_PRODUCTS } from "@/lib/catalog";
import { useStore } from "@/components/store/store-context";

const QUICK_TAGS = ["240 gsm", "fleece", "wool", "Oxford", "Oversized", "Breton"];

export function SearchModal() {
  const { searchOpen, setSearchOpen, setActiveProduct } = useStore();
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!searchOpen) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STORE_PRODUCTS.slice(0, 6);
    return STORE_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.details?.some((d) => d.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search garments"
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={() => setSearchOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Search className="size-4 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tees, lambswool, 400 gsm fleece, oxford..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-b border-border/70 bg-muted/35 px-5 py-2.5">
              <span className="mr-1 text-[11px] text-muted-foreground">Popular:</span>
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-3">
              {results.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted-foreground">
                  No garments matching &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setActiveProduct(product);
                        }}
                        className="flex w-full items-center justify-between gap-4 rounded-2xl p-2.5 text-left transition-colors hover:bg-muted"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="size-12 shrink-0 overflow-hidden rounded-xl bg-muted/70 p-1">
                            {product.image && (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="size-full object-contain"
                              />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{product.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {product.category} · {product.colorName} · {product.weight}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-semibold">${product.price}</span>
                          <ArrowRight className="size-4 text-muted-foreground" />
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
