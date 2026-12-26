"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, CheckCircle2, CreditCard, Lock, PackageCheck, Truck, X } from "lucide-react";
import { APPLE_EASE } from "@/components/ui/motion-primitives";
import { getProductById } from "@/lib/catalog";
import { FREE_SHIPPING_THRESHOLD, useStore } from "@/components/store/store-context";

type Step = "shipping" | "delivery" | "payment" | "confirmed";

export function CheckoutModal() {
  const {
    cart,
    checkoutOpen,
    setCheckoutOpen,
    subtotal,
    discount,
    clearCart,
  } = useStore();

  const [step, setStep] = React.useState<Step>("shipping");
  const [deliveryMethod, setDeliveryMethod] = React.useState<"standard" | "express">("standard");
  const [orderId, setOrderId] = React.useState("");
  const [form, setForm] = React.useState({
    email: "studio@atelier-rail.com",
    fullName: "Aarav Mehta",
    address: "42 Mercer Street, Apt 4B",
    city: "New York",
    postal: "10013",
    country: "United States",
    cardNumber: "4242 •••• •••• 4242",
    expiry: "08 / 29",
    cvc: "842",
  });

  React.useEffect(() => {
    if (checkoutOpen) {
      setStep("shipping");
      setOrderId("");
    }
  }, [checkoutOpen]);

  React.useEffect(() => {
    if (!checkoutOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCheckoutOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [checkoutOpen, setCheckoutOpen]);

  const afterDiscount = Math.max(0, subtotal - discount);
  const qualifiesFree = afterDiscount >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = deliveryMethod === "express" && !qualifiesFree ? 18 : 0;
  const grandTotal = afterDiscount + shippingCost;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `AR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(id);
    setStep("confirmed");
    clearCart();
  };

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/85 backdrop-blur-md"
            onClick={() => setCheckoutOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: APPLE_EASE }}
            className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Lock className="size-4 text-muted-foreground" />
                <span>Atelier Rail Checkout</span>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            {step === "confirmed" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: APPLE_EASE }}
                className="flex flex-col items-center px-6 py-14 text-center"
              >
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                >
                  <CheckCircle2 className="size-8" />
                </motion.span>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Order {orderId}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Thank you, {form.fullName.split(" ")[0]}. Your garments are being prepared.
                </h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  A confirmation and dispatch tracking link have been prepared for{" "}
                  <span className="font-medium text-foreground">{form.email}</span>. Ships to{" "}
                  {form.address}, {form.city}.
                </p>
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-border bg-muted/40 px-5 py-3 text-xs text-muted-foreground">
                  <PackageCheck className="size-4 text-foreground" />
                  Estimated dispatch: within 24 hours via{" "}
                  {deliveryMethod === "express" || qualifiesFree
                    ? "Express Courier"
                    : "Standard Ground"}
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="mt-8 rounded-full bg-foreground px-7 py-2.5 text-sm font-medium text-background"
                >
                  Continue Shopping
                </button>
              </motion.div>
            ) : (
              <div className="grid md:grid-cols-[1.25fr_0.9fr]">
                <div className="p-6 sm:p-8">
                  {/* Animated Step Pills */}
                  <div className="mb-6 flex items-center gap-2 text-xs font-medium">
                    {(
                      [
                        ["shipping", "1. Address"],
                        ["delivery", "2. Delivery"],
                        ["payment", "3. Payment"],
                      ] as const
                    ).map(([key, label]) => {
                      const active = step === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setStep(key)}
                          className={`relative rounded-full px-3.5 py-1.5 transition-colors ${
                            active ? "text-background" : "bg-muted text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="checkout-step-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-foreground"
                            />
                          )}
                          <span className="relative z-10">{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {step === "shipping" && (
                      <motion.form
                        key="shipping"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.22, ease: APPLE_EASE }}
                        onSubmit={(e) => {
                          e.preventDefault();
                          setStep("delivery");
                        }}
                        className="space-y-4"
                      >
                        <h3 className="text-base font-semibold">Contact & Shipping</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <label className="block space-y-1 text-xs sm:col-span-2">
                            <span className="text-muted-foreground">Email address</span>
                            <input
                              required
                              type="email"
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
                            />
                          </label>
                          <label className="block space-y-1 text-xs sm:col-span-2">
                            <span className="text-muted-foreground">Full name</span>
                            <input
                              required
                              type="text"
                              value={form.fullName}
                              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                              className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
                            />
                          </label>
                          <label className="block space-y-1 text-xs sm:col-span-2">
                            <span className="text-muted-foreground">Street address</span>
                            <input
                              required
                              type="text"
                              value={form.address}
                              onChange={(e) => setForm({ ...form, address: e.target.value })}
                              className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
                            />
                          </label>
                          <label className="block space-y-1 text-xs">
                            <span className="text-muted-foreground">City</span>
                            <input
                              required
                              type="text"
                              value={form.city}
                              onChange={(e) => setForm({ ...form, city: e.target.value })}
                              className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
                            />
                          </label>
                          <label className="block space-y-1 text-xs">
                            <span className="text-muted-foreground">Postal code</span>
                            <input
                              required
                              type="text"
                              value={form.postal}
                              onChange={(e) => setForm({ ...form, postal: e.target.value })}
                              className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-foreground"
                            />
                          </label>
                        </div>
                        <button
                          type="submit"
                          className="mt-2 w-full rounded-full bg-foreground py-3 text-sm font-medium text-background"
                        >
                          Continue to Delivery
                        </button>
                      </motion.form>
                    )}

                    {step === "delivery" && (
                      <motion.div
                        key="delivery"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.22, ease: APPLE_EASE }}
                        className="space-y-4"
                      >
                        <h3 className="text-base font-semibold">Select Delivery Speed</h3>
                        <div className="space-y-3">
                          <button
                            type="button"
                            onClick={() => setDeliveryMethod("standard")}
                            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-colors ${
                              deliveryMethod === "standard"
                                ? "border-foreground bg-muted/50"
                                : "border-border hover:border-foreground/30"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Truck className="size-4" />
                              <div>
                                <p className="text-sm font-medium">Standard Studio Ground</p>
                                <p className="text-xs text-muted-foreground">
                                  3–5 business days · Carbon neutral
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-sm font-semibold">Free</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeliveryMethod("express")}
                            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-colors ${
                              deliveryMethod === "express"
                                ? "border-foreground bg-muted/50"
                                : "border-border hover:border-foreground/30"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <PackageCheck className="size-4" />
                              <div>
                                <p className="text-sm font-medium">Express Courier Air</p>
                                <p className="text-xs text-muted-foreground">
                                  1–2 business days · Priority dispatch
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-sm font-semibold">
                              {qualifiesFree ? "Free" : "$18.00"}
                            </span>
                          </button>
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setStep("shipping")}
                            className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-3 text-xs font-medium"
                          >
                            <ArrowLeft className="size-3.5" /> Back
                          </button>
                          <button
                            type="button"
                            onClick={() => setStep("payment")}
                            className="flex-1 rounded-full bg-foreground py-3 text-sm font-medium text-background"
                          >
                            Continue to Payment
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === "payment" && (
                      <motion.form
                        key="payment"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.22, ease: APPLE_EASE }}
                        onSubmit={handlePlaceOrder}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-base font-semibold">Payment Details</h3>
                          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                            <CreditCard className="size-3.5" /> Demo Checkout
                          </span>
                        </div>

                        <div className="space-y-3 rounded-2xl border border-border bg-muted/30 p-4">
                          <label className="block space-y-1 text-xs">
                            <span className="text-muted-foreground">Card number</span>
                            <input
                              required
                              type="text"
                              value={form.cardNumber}
                              onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                              className="h-10 w-full rounded-xl border border-input bg-background px-3 font-mono text-sm outline-none focus:border-foreground"
                            />
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            <label className="block space-y-1 text-xs">
                              <span className="text-muted-foreground">Expiry</span>
                              <input
                                required
                                type="text"
                                value={form.expiry}
                                onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                                className="h-10 w-full rounded-xl border border-input bg-background px-3 font-mono text-sm outline-none focus:border-foreground"
                              />
                            </label>
                            <label className="block space-y-1 text-xs">
                              <span className="text-muted-foreground">CVC</span>
                              <input
                                required
                                type="text"
                                value={form.cvc}
                                onChange={(e) => setForm({ ...form, cvc: e.target.value })}
                                className="h-10 w-full rounded-xl border border-input bg-background px-3 font-mono text-sm outline-none focus:border-foreground"
                              />
                            </label>
                          </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setStep("delivery")}
                            className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-3 text-xs font-medium"
                          >
                            <ArrowLeft className="size-3.5" /> Back
                          </button>
                          <button
                            type="submit"
                            className="flex-1 rounded-full bg-foreground py-3 text-sm font-medium text-background"
                          >
                            Place Order · ${grandTotal.toFixed(2)}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>

                {/* Order Summary */}
                <div className="border-t border-border bg-muted/35 p-6 sm:p-8 md:border-l md:border-t-0">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Order Summary
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {cart.map((entry) => {
                      const product = getProductById(entry.productId);
                      if (!product) return null;
                      return (
                        <li
                          key={`${entry.productId}-${entry.size}`}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="size-10 shrink-0 rounded-lg border border-border bg-card p-1">
                              {product.image && (
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="size-full object-contain"
                                />
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-muted-foreground">
                                Size {entry.size} × {entry.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono font-medium">
                            ${(product.price * entry.quantity).toFixed(2)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-6 space-y-2 border-t border-border pt-4 text-xs">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span className="font-mono">${subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                        <span>Promo discount</span>
                        <span className="font-mono">-${discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span className="font-mono">
                        {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
                      <span>Total</span>
                      <span className="font-mono">${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
