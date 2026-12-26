"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Layers, Palette, ShoppingBag, Sparkles } from "lucide-react";
import ClothingRailHero, { type GarmentKind, type RailGarment } from "@/components/ui/product-rail-gallery";
import {
  APPLE_EASE,
  BlurTextReveal,
  FadeReveal,
  ParallaxBand,
  SpotlightCard,
} from "@/components/ui/motion-primitives";
import { getProductById, LOOKBOOK_CAPSULES, type SizeOption } from "@/lib/catalog";
import { useStore } from "@/components/store/store-context";

const PALETTE_SWATCHES = [
  { name: "Chalk Bone", hex: "#EAE5DA" },
  { name: "Studio Ink", hex: "#1B1C1E" },
  { name: "Sage Moss", hex: "#6B7B5C" },
  { name: "Terracotta", hex: "#A8523B" },
  { name: "Nordic Slate", hex: "#5C6D7E" },
  { name: "Warm Ochre", hex: "#CE8F32" },
];

const STUDIO_SILHOUETTES: Array<{ id: string; name: string; kind: GarmentKind; tag: string; details: string[] }> = [
  { id: "bespoke-tee", name: "Bespoke Tee · 240 gsm", kind: "tee", tag: "$58", details: ["Custom dye", "240 gsm combed cotton"] },
  { id: "bespoke-knit", name: "Bespoke Crew · Lambswool", kind: "knit", tag: "$110", details: ["Custom dye", "5-gauge knit"] },
  { id: "bespoke-hoodie", name: "Bespoke Hoodie · 400 gsm", kind: "hoodie", tag: "$98", details: ["Custom dye", "Loopback fleece"] },
  { id: "bespoke-shirt", name: "Bespoke Shirt · Oxford", kind: "shirt", tag: "$84", details: ["Custom dye", "Basketweave cotton"] },
  { id: "bespoke-jacket", name: "Bespoke Chore Jacket", kind: "jacket", tag: "$148", details: ["Custom dye", "Heavy twill"] },
  { id: "bespoke-coat", name: "Bespoke Overcoat", kind: "coat", tag: "$220", details: ["Custom dye", "Brushed wool blend"] },
];

export function LookbookSection() {
  const { addManyToCart, setActiveProduct, notify } = useStore();
  const [capsuleSize, setCapsuleSize] = React.useState<SizeOption>("M");
  const [customColor, setCustomColor] = React.useState(PALETTE_SWATCHES[2]);
  const [hangerStyle, setHangerStyle] = React.useState<"wood" | "matte">("wood");

  const bespokeItems: RailGarment[] = React.useMemo(
    () =>
      STUDIO_SILHOUETTES.map((item) => ({
        ...item,
        color: customColor.hex,
        description: `Made-to-order ${item.name.toLowerCase()} finished in ${customColor.name}.`,
      })),
    [customColor],
  );

  return (
    <>
      {/* Curated 3-piece capsules */}
      <section id="capsules" className="border-y border-border/70 bg-muted/35 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Curated Capsules
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                <BlurTextReveal text="Three-piece uniform edits" />
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
                Coordinated silhouettes designed to layer together cleanly. Pick your size and add a full capsule in one click.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs">
              <span className="text-muted-foreground">Capsule size:</span>
              {(["XS", "S", "M", "L", "XL"] as SizeOption[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setCapsuleSize(sz)}
                  className={`rounded-full px-2.5 py-0.5 font-medium transition-colors ${
                    capsuleSize === sz
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </FadeReveal>

          <ParallaxBand offset={14} className="mt-8">
            <div className="grid gap-6 lg:grid-cols-3">
              {LOOKBOOK_CAPSULES.map((capsule, idx) => {
                const items = capsule.itemIds
                  .map((id) => getProductById(id))
                  .filter((p): p is NonNullable<typeof p> => Boolean(p));
                const total = items.reduce((sum, p) => sum + p.price, 0);

                return (
                  <motion.article
                    key={capsule.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: APPLE_EASE }}
                    className="flex flex-col"
                  >
                    <SpotlightCard className="flex flex-1 flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-lg">
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-secondary-foreground">
                            <Layers className="size-3" />
                            {capsule.subtitle}
                          </span>
                          <span className="font-mono text-xs font-semibold text-muted-foreground">
                            ${total}
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-semibold tracking-tight">{capsule.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {capsule.description}
                        </p>

                        <div className="mt-5 grid grid-cols-3 gap-2.5">
                          {items.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setActiveProduct(item)}
                              className="group flex flex-col items-center rounded-2xl border border-border/70 bg-muted/45 p-2.5 text-center transition-all hover:border-foreground/30 hover:bg-muted/70"
                            >
                              <div className="relative aspect-[200/260] w-full">
                                {item.image && (
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                                  />
                                )}
                              </div>
                              <span className="mt-1.5 line-clamp-1 text-[11px] font-medium">
                                {item.name.split(" · ")[0]}
                              </span>
                              <span className="font-mono text-[10px] text-muted-foreground">
                                ${item.price}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                        <span className="text-[11px] font-medium text-muted-foreground">
                          {capsule.discountLabel}
                        </span>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.95 }}
                          onClick={() => addManyToCart(capsule.itemIds, capsuleSize)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background"
                        >
                          <ShoppingBag className="size-3.5" />
                          Add look ({capsuleSize})
                        </motion.button>
                      </div>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </div>
          </ParallaxBand>
        </div>
      </section>

      {/* Bespoke Garment Dye Studio */}
      <section id="studio" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeReveal className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="flex flex-col justify-between gap-6 border-b border-border/80 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                <Palette className="size-3.5" />
                Atelier Bespoke Dye Lab
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                <BlurTextReveal text="Preview custom dye lots on the rail" />
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
                Test custom pigment batches across all six architectural blocks—complete with procedural knit textures, ribbing, and cedar wood or matte hangers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                {PALETTE_SWATCHES.map((swatch) => (
                  <motion.button
                    key={swatch.name}
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setCustomColor(swatch)}
                    aria-label={`Select dye color ${swatch.name}`}
                    className={`size-7 rounded-full border transition-transform ${
                      customColor.name === swatch.name
                        ? "scale-110 border-foreground ring-2 ring-foreground ring-offset-2 ring-offset-card"
                        : "border-foreground/20 hover:scale-105"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                    title={swatch.name}
                  />
                ))}
              </div>

              <div className="inline-flex rounded-full border border-border bg-muted/60 p-1 text-xs">
                {(["wood", "matte"] as const).map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => setHangerStyle(mat)}
                    className={`rounded-full px-3 py-1 capitalize transition-colors ${
                      hangerStyle === mat
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {mat} hanger
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ClothingRailHero
            items={bespokeItems}
            hanger={hangerStyle}
            caption={`Active dye lot: ${customColor.name} · Click any silhouette to spin front-to-back or request a bespoke sample.`}
            renderDetailFooter={(item, close) => (
              <button
                type="button"
                onClick={() => {
                  notify(
                    "Bespoke sample requested",
                    `${item.name} in ${customColor.name} added to studio inquiry.`,
                  );
                  close();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
              >
                <Sparkles className="size-4" />
                Request {customColor.name} swatch
              </button>
            )}
          />
        </FadeReveal>
      </section>
    </>
  );
}
