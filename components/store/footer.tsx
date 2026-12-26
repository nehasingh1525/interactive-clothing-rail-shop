"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/store/brand-logo";
import { useStore } from "@/components/store/store-context";

export function StoreFooter() {
  const { notify } = useStore();
  const [email, setEmail] = React.useState("");

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label="Atelier Rail — Garment Studio">
              <BrandLogo />
            </a>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted-foreground">
              Small-batch heavyweight essentials designed around tactile inspection, honest fabric weights, and timeless silhouettes.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                notify("Subscribed to Atelier Dispatch", "Watch your inbox for early capsule access & code RAIL15.");
                setEmail("");
              }}
              className="mt-5 flex max-w-sm gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Join the seasonal dispatch..."
                className="h-10 flex-1 rounded-full border border-input bg-background px-4 text-xs outline-none focus:border-foreground"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105"
              >
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li><a href="#rail-hero" className="hover:underline">Interactive Rail</a></li>
              <li><a href="#collection" className="hover:underline">All Garments</a></li>
              <li><a href="#capsules" className="hover:underline">3-Piece Capsules</a></li>
              <li><a href="#studio" className="hover:underline">Bespoke Dye Lab</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Studio Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
              <li>Complimentary shipping over $150</li>
              <li>30-day studio returns & exchanges</li>
              <li>Lifetime seam repair guarantee</li>
              <li>Promo code: <span className="font-mono text-foreground">RAIL15</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Atelier
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
              <li>42 Mercer St, New York</li>
              <li>Mon–Sat · 10:00 – 19:00</li>
              <li>studio@atelier-rail.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 text-[11px] text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Atelier Rail Studio. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS & ClothingRailHero.</p>
        </div>
      </div>
    </footer>
  );
}
