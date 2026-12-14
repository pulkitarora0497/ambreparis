"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  trackAddShippingInfo,
  trackBeginCheckout,
  trackGenerateLead,
} from "@/lib/analytics";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatINR,
  isValidIndianMobile,
  isValidPinCode,
  SITE_CONFIG,
} from "@/lib/format";
import type { CheckoutFormData } from "@/types/product";

type ValidatedField = Exclude<keyof CheckoutFormData, "orderNote">;

const VALIDATED_FIELDS: ValidatedField[] = [
  "fullName",
  "mobile",
  "address",
  "city",
  "state",
  "pinCode",
];

const getFieldClassName = (hasError: boolean, extra = "") =>
  `scroll-mt-24 bg-light-surface border ${
    hasError ? "border-error" : "border-outline-strong"
  } px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none ${extra}`.trim();

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    compareSubtotal,
    totalDiscount,
    orderNote,
    hydrated,
    clearCart,
  } = useCart();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: "",
    mobile: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    orderNote: orderNote || "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [whatsappHandoffUrl, setWhatsappHandoffUrl] = useState<string | null>(null);
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [handoffCompleted, setHandoffCompleted] = useState(false);

  const checkoutTrackedRef = useRef(false);
  const fieldRefs = useRef<
    Partial<Record<ValidatedField, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>>
  >({});

  const setFieldRef =
    (field: ValidatedField) =>
    (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null) => {
      fieldRefs.current[field] = el;
    };

  const updateField = <K extends keyof CheckoutFormData>(
    field: K,
    value: CheckoutFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  useEffect(() => {
    if (orderNote && !form.orderNote) {
      setForm((prev) => ({ ...prev, orderNote }));
    }
  }, [orderNote, form.orderNote]);

  useEffect(() => {
    if (hydrated && items.length > 0 && !checkoutTrackedRef.current) {
      checkoutTrackedRef.current = true;
      trackBeginCheckout(items);
    }
  }, [hydrated, items]);

  const getValidationErrors = (): Partial<Record<keyof CheckoutFormData, string>> => {
    const next: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!isValidIndianMobile(form.mobile)) {
      next.mobile = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (form.address.trim().length < 8) {
      next.address = "Please enter your complete delivery address (house/flat, street, landmark).";
    }
    if (form.city.trim().length < 2) {
      next.city = "Please enter your city.";
    }
    if (!form.state.trim()) {
      next.state = "Please select or enter your state.";
    }
    if (!isValidPinCode(form.pinCode)) {
      next.pinCode = "Please enter a valid 6-digit PIN code.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) return;

    const nextErrors = getValidationErrors();
    setErrors(nextErrors);

    const firstInvalidField = VALIDATED_FIELDS.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      const target = fieldRefs.current[firstInvalidField];
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.focus({ preventScroll: true });
      }
      return;
    }

    const message = buildWhatsAppOrderMessage(items, form, form.orderNote);
    const url = buildWhatsAppUrl(message);

    trackAddShippingInfo(items);
    trackGenerateLead(items);

    setGeneratedMessage(message);
    setWhatsappHandoffUrl(url);

    // Open WhatsApp Click-to-Chat without clearing the cart until user explicitly confirms handoff
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleConfirmSent = () => {
    clearCart();
    setHandoffCompleted(true);
  };

  if (handoffCompleted) {
    return (
      <main className="flex-1 bg-light-surface py-section-md">
        <div className="max-w-2xl mx-auto px-page-margin">
          <div className="border border-light-outline bg-light-surface-secondary p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <CheckCircle2 className="w-10 h-10 text-success" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark">
              WhatsApp Enquiry Handed Off
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Thank you for sending your order via WhatsApp.
            </h1>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Your cart has been cleared. Our AMBRÉ concierge team on{" "}
              <span className="tabular-nums font-medium text-light-on-surface">
                {SITE_CONFIG.whatsappDisplay}
              </span>{" "}
              will verify item availability and confirm your order directly in your WhatsApp chat.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
              <Link
                href="/products"
                className="bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                href="/"
                className="border border-light-primary text-light-on-surface px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-light-surface transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-light-surface py-section-sm lg:py-section-md">
      <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
        <h1 className="sr-only">Checkout via WhatsApp</h1>

        {!hydrated ? (
          <div className="py-section-md font-body text-body-md text-light-on-surface-muted">
            Loading checkout...
          </div>
        ) : items.length === 0 ? (
          <div className="border border-light-outline bg-light-surface-secondary p-section-sm text-center flex flex-col items-center gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Your cart is empty.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Add at least one item to your cart before starting WhatsApp checkout.
            </p>
            <Link
              href="/products"
              className="bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Delivery Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-light-outline p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
              >
                <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline pb-gutter-sm">
                  Delivery Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="checkout-name"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
                    >
                      Full Name <span className="text-error">*</span>
                    </label>
                    <input
                      ref={setFieldRef("fullName")}
                      id="checkout-name"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.fullName)}
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder="Aarav Mehta"
                      className={getFieldClassName(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <span className="font-body text-body-sm text-error">
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="checkout-mobile"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
                    >
                      Mobile Number <span className="text-error">*</span>
                    </label>
                    <input
                      ref={setFieldRef("mobile")}
                      id="checkout-mobile"
                      type="tel"
                      required
                      aria-invalid={Boolean(errors.mobile)}
                      autoComplete="tel"
                      value={form.mobile}
                      onChange={(e) => updateField("mobile", e.target.value)}
                      placeholder="98XXXXXXXX"
                      className={getFieldClassName(Boolean(errors.mobile), "tabular-nums")}
                    />
                    {errors.mobile && (
                      <span className="font-body text-body-sm text-error">
                        {errors.mobile}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="checkout-address"
                    className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
                  >
                    Complete Delivery Address <span className="text-error">*</span>
                  </label>
                  <textarea
                    ref={setFieldRef("address")}
                    id="checkout-address"
                    required
                    aria-invalid={Boolean(errors.address)}
                    rows={3}
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(e) => updateField("address", e.target.value)}
                    placeholder="House / Flat No., Building Name, Street, Area, Landmark"
                    className={getFieldClassName(Boolean(errors.address))}
                  />
                  {errors.address && (
                    <span className="font-body text-body-sm text-error">
                      {errors.address}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="checkout-city"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
                    >
                      City <span className="text-error">*</span>
                    </label>
                    <input
                      ref={setFieldRef("city")}
                      id="checkout-city"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.city)}
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      placeholder="Mumbai"
                      className={getFieldClassName(Boolean(errors.city))}
                    />
                    {errors.city && (
                      <span className="font-body text-body-sm text-error">
                        {errors.city}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="checkout-state"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
                    >
                      State <span className="text-error">*</span>
                    </label>
                    <select
                      ref={setFieldRef("state")}
                      id="checkout-state"
                      required
                      aria-invalid={Boolean(errors.state)}
                      value={form.state}
                      onChange={(e) => updateField("state", e.target.value)}
                      className={getFieldClassName(Boolean(errors.state))}
                    >
                      <option value="">Select State</option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.state && (
                      <span className="font-body text-body-sm text-error">
                        {errors.state}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="checkout-pin"
                      className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
                    >
                      PIN Code <span className="text-error">*</span>
                    </label>
                    <input
                      ref={setFieldRef("pinCode")}
                      id="checkout-pin"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      aria-invalid={Boolean(errors.pinCode)}
                      autoComplete="postal-code"
                      value={form.pinCode}
                      onChange={(e) =>
                        updateField("pinCode", e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="400001"
                      className={getFieldClassName(Boolean(errors.pinCode), "tabular-nums")}
                    />
                    {errors.pinCode && (
                      <span className="font-body text-body-sm text-error">
                        {errors.pinCode}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="checkout-note"
                    className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
                  >
                    Order Note / Gift Message (Optional)
                  </label>
                  <input
                    id="checkout-note"
                    type="text"
                    value={form.orderNote || ""}
                    onChange={(e) => updateField("orderNote", e.target.value)}
                    placeholder="Preferred delivery timing or gift message"
                    className={getFieldClassName(false)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary py-gutter-md px-gutter-xl font-label text-label-lg uppercase tracking-widest hover:bg-champagne-dark transition-colors duration-state-change"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Place Order via WhatsApp</span>
                </button>
              </form>

              {/* Explicit Post-Handoff Panel (cart is NOT cleared until user confirms) */}
              {whatsappHandoffUrl && (
                <div className="mt-gutter-lg border border-champagne bg-champagne-light/40 p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-start gap-gutter-sm">
                    <MessageCircle
                      className="w-5 h-5 text-champagne-dark shrink-0 mt-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        WhatsApp Window Opened — Complete Your Send
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-muted mt-gutter-xs">
                        Opening WhatsApp does not automatically confirm your order. Please tap Send inside WhatsApp to share your order with {SITE_CONFIG.whatsappDisplay}. Your cart items remain saved below until you confirm.
                      </p>
                    </div>
                  </div>

                  {generatedMessage && (
                    <pre className="bg-light-surface border border-light-outline p-gutter-md font-body text-body-sm text-light-on-surface whitespace-pre-wrap overflow-x-auto">
                      {generatedMessage}
                    </pre>
                  )}

                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <a
                      href={whatsappHandoffUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs border border-light-primary bg-light-surface px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-widest text-light-on-surface hover:bg-light-surface-secondary"
                    >
                      <span>Re-open WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleConfirmSent}
                      className="inline-flex items-center gap-gutter-xs bg-success text-on-success px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity"
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>I have sent my order on WhatsApp — Clear Cart</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-5 border border-light-outline bg-light-surface-secondary p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline pb-gutter-sm">
                Order Summary
              </h2>

              <div className="divide-y divide-light-outline">
                {items.map((item) => {
                  const variantDisplay = [
                    item.variantLabel,
                    item.size ? `Size ${item.size}` : "",
                  ]
                    .filter(Boolean)
                    .join(" · ");
                  return (
                    <div
                      key={`${item.productId}-${item.variantId || ""}-${item.size || ""}`}
                      className="py-gutter-sm flex items-center gap-gutter-md"
                    >
                      <div className="relative w-14 h-14 bg-light-surface border border-light-outline shrink-0">
                        <Image
                          src={item.image}
                          alt={item.altText}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-headline text-title-md text-light-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-muted truncate">
                          {variantDisplay} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-title text-title-sm text-light-on-surface tabular-nums shrink-0">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-light-outline pt-gutter-md flex flex-col gap-gutter-xs font-body text-body-sm">
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-success font-medium tabular-nums">
                    <span>MRP Savings</span>
                    <span>−{formatINR(totalDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-light-on-surface-muted">
                  <span>1-Year Warranty</span>
                  <span className="text-champagne-dark">Complimentary</span>
                </div>
                <div className="flex justify-between items-baseline pt-gutter-sm border-t border-light-outline tabular-nums">
                  <span className="font-title text-title-md text-light-on-surface">
                    Total Payable
                  </span>
                  <div className="flex items-baseline gap-gutter-sm">
                    {compareSubtotal > subtotal && (
                      <span className="font-body text-body-sm text-light-on-surface-muted line-through">
                        {formatINR(compareSubtotal)}
                      </span>
                    )}
                    <span className="font-title text-title-lg text-light-on-surface">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline font-body text-body-sm text-light-on-surface-muted">
                <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Eligible for 7-day free replacement and 1-year complimentary warranty.
                </span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
