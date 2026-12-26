"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Moon, Search, ShoppingBag, Sparkles, Sun, X } from "lucide-react";
import { BrandLogo } from "@/components/store/brand-logo";
import { APPLE_EASE } from "@/components/ui/motion-primitives";
import { useStore } from "@/components/store/store-context";

const NAV_LINKS = [
  { label: "The Rail", href: "#rail-hero" },
  { label: "Collection", href: "#collection" },
  { label: "Capsules", href: "#capsules" },
  { label: "Studio", href: "#studio" },
  { label: "Craft", href: "#craft" },
];

export function StoreNavbar() {
  const {
    totalItems,
    wishlist,
    theme,
    toggleTheme,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useStore();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="flex items-center justify-center gap-2 border-b border-border/60 bg-foreground px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-background">
        <Sparkles className="size-3 shrink-0" />
        <span>
          Seasonal Archive Edit · Complimentary express shipping over $150 · Use{" "}
          <span className="font-mono underline underline-offset-2">RAIL15</span> for 15% off
        </span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>

          <a href="#top" aria-label="Atelier Rail — Garment Studio">
            <BrandLogo />
          </a>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card/70 px-3 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            aria-label="Search garments"
          >
            <Search className="size-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground lg:inline">
              ⌘K
            </kbd>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <AnimatePresence initial={false}>
              {theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -65, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 65, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.18, ease: APPLE_EASE }}
                  className="absolute inline-flex"
                >
                  <Sun className="size-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 65, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -65, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.18, ease: APPLE_EASE }}
                  className="absolute inline-flex"
                >
                  <Moon className="size-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            className="relative inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            aria-label={`Wishlist (${wishlist.length} saved)`}
          >
            <Heart className="size-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-foreground font-mono text-[10px] font-semibold text-background">
                {wishlist.length}
              </span>
            )}
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setCartOpen(true)}
            className="relative inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-3.5 text-xs font-medium text-background shadow-xs transition-shadow hover:shadow-md"
            aria-label={`Shopping bag (${totalItems} items)`}
          >
            <ShoppingBag className="size-3.5" />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex min-w-4 items-center justify-center rounded-full bg-background/20 px-1.5 py-0.5 font-mono text-[10px]">
              {totalItems}
            </span>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-border bg-background px-4 md:hidden"
          >
            <div className="flex flex-col gap-3 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
