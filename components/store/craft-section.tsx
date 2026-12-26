"use client";

import { motion } from "motion/react";
import { Award, Leaf, RefreshCw, ShieldCheck, Sparkles, Star } from "lucide-react";
import {
  APPLE_EASE,
  BlurTextReveal,
  FadeReveal,
  SpotlightCard,
} from "@/components/ui/motion-primitives";

const PILLARS = [
  {
    icon: Leaf,
    title: "GOTS Organic & Responsible Wool",
    detail:
      "Milled in family-run workshops using long-staple organic cotton (220–400 gsm) and traceable mulesing-free lambswool.",
  },
  {
    icon: Sparkles,
    title: "Pre-Shrunk Garment Dyeing",
    detail:
      "Every jersey and fleece piece is enzyme-washed and garment-dyed after stitching for zero torque and lived-in drape from day one.",
  },
  {
    icon: RefreshCw,
    title: "30-Day Studio Exchanges",
    detail:
      "Free size exchanges and prepaid return labels on all seasonal orders within 30 days of delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Lifetime Seam Guarantee",
    detail:
      "Reinforced twin-needle seams and corozo/wooden hardware backed by complimentary studio repairs.",
  },
];

const REVIEWS = [
  {
    author: "Aarav M.",
    item: "Heavyweight tee · Bone",
    quote:
      "The 240 gsm jersey holds its boxy shape all day without feeling stiff, and the rail spin view made comparing the back cut effortless.",
  },
  {
    author: "Elena K.",
    item: "Knit cardigan · Olive",
    quote:
      "Substantial lambswool with real wooden buttons. Looks even better in person than on the hanger.",
  },
  {
    author: "Marcus T.",
    item: "Hoodie · Maestiq",
    quote:
      "400 gsm loopback fleece is unreal for layering. Ordered the whole Studio Uniform capsule with RAIL15.",
  },
];

export function CraftSection() {
  return (
    <section id="craft" className="border-t border-border/70 bg-muted/25 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <FadeReveal>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              <Award className="size-3.5" />
              Material Provenance
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              <BlurTextReveal text="Engineered for weight, drape, and longevity." />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We publish exact GSM fabric weights, stitch specs, and care instructions for every garment on the rail—no filler, no seasonal markup cycles.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6">
              <div>
                <p className="font-mono text-2xl font-semibold">240+</p>
                <p className="mt-0.5 text-xs text-muted-foreground">GSM jersey baseline</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold">4.9</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Avg. garment rating</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold">24h</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Studio dispatch</p>
              </div>
            </div>
          </FadeReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: APPLE_EASE }}
                >
                  <SpotlightCard className="h-full rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/25">
                    <span className="relative z-10 inline-flex size-9 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                      <Icon className="size-4" />
                    </span>
                    <h3 className="relative z-10 mt-3.5 text-sm font-semibold">{pillar.title}</h3>
                    <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {pillar.detail}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review, idx) => (
            <motion.blockquote
              key={review.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: APPLE_EASE }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5"
            >
              <div>
                <div className="flex items-center gap-0.5 text-foreground">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-foreground/90">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                <span className="font-semibold text-foreground">{review.author}</span>
                <span>{review.item}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
