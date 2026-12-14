"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "@/data/catalog";
import { trackAddToCart, trackRemoveFromCart, trackViewCart } from "@/lib/analytics";
import type { CartItem, Product } from "@/types/product";

const CART_STORAGE_KEY = "ambre_cart_v1";
const NOTE_STORAGE_KEY = "ambre_order_note_v1";
const GIFT_DEADLINE_STORAGE_KEY = "ambre_gift_deadline_v1";
export const SPECIAL_GIFT_DURATION_SECONDS = 120;

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  compareSubtotal: number;
  totalDiscount: number;
  giftSecondsRemaining: number;
  isDrawerOpen: boolean;
  orderNote: string;
  hydrated: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  setOrderNote: (note: string) => void;
  addToCart: (
    product: Product,
    options?: {
      quantity?: number;
      variantId?: string;
      variantLabel?: string;
      size?: string;
      image?: string;
      openCartDrawer?: boolean;
    }
  ) => { ok: boolean; reason?: string };
  removeFromCart: (productId: string, variantId?: string, size?: string) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    variantId?: string,
    size?: string
  ) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function isSameLine(
  a: CartItem,
  productId: string,
  variantId?: string,
  size?: string
): boolean {
  return (
    a.productId === productId &&
    (a.variantId || "") === (variantId || "") &&
    (a.size || "") === (size || "")
  );
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orderNote, setOrderNoteState] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [giftSecondsRemaining, setGiftSecondsRemaining] = useState(SPECIAL_GIFT_DURATION_SECONDS);

  // Hydrate cart from localStorage and validate product availability against static catalog
  useEffect(() => {
    try {
      const rawCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (rawCart) {
        const parsed = JSON.parse(rawCart) as CartItem[];
        const validated = parsed.filter((entry) => {
          const prod = getProductById(entry.productId);
          return prod && prod.availability === "in_stock" && entry.quantity > 0;
        });
        setItems(validated);
      }
      const rawNote = window.localStorage.getItem(NOTE_STORAGE_KEY);
      if (rawNote) {
        setOrderNoteState(rawNote);
      }
    } catch {
      // Ignore malformed localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  // Manage 2-minute special gift countdown when items are in the cart
  useEffect(() => {
    if (!hydrated) return;
    if (items.length === 0) {
      setGiftSecondsRemaining(SPECIAL_GIFT_DURATION_SECONDS);
      try {
        window.localStorage.removeItem(GIFT_DEADLINE_STORAGE_KEY);
      } catch {
        // Ignore
      }
      return;
    }

    let deadline = Date.now() + SPECIAL_GIFT_DURATION_SECONDS * 1000;
    try {
      const stored = window.localStorage.getItem(GIFT_DEADLINE_STORAGE_KEY);
      if (stored) {
        const parsed = Number(stored);
        if (Number.isFinite(parsed) && parsed > 0) {
          deadline = parsed;
        }
      } else {
        window.localStorage.setItem(GIFT_DEADLINE_STORAGE_KEY, String(deadline));
      }
    } catch {
      // Ignore
    }

    const updateRemaining = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setGiftSecondsRemaining(remaining);
    };

    updateRemaining();
    const timer = window.setInterval(updateRemaining, 1000);
    return () => window.clearInterval(timer);
  }, [items.length, hydrated]);

  const setOrderNote = useCallback((note: string) => {
    setOrderNoteState(note);
    try {
      window.localStorage.setItem(NOTE_STORAGE_KEY, note);
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const openDrawer = useCallback(() => {
    setIsDrawerOpen(true);
    setItems((current) => {
      if (current.length > 0) {
        trackViewCart(current);
      }
      return current;
    });
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        quantity?: number;
        variantId?: string;
        variantLabel?: string;
        size?: string;
        image?: string;
        openCartDrawer?: boolean;
      }
    ): { ok: boolean; reason?: string } => {
      const latest = getProductById(product.id);
      if (!latest || latest.availability !== "in_stock") {
        return { ok: false, reason: "This item is currently out of stock." };
      }

      const qty = Math.max(1, Math.min(20, options?.quantity ?? 1));
      const defaultVariant = latest.variants?.[0];
      const variantId = options?.variantId ?? defaultVariant?.id;
      const variantLabel =
        options?.variantLabel ?? defaultVariant?.label ?? latest.shortDescription;
      const size = options?.size;
      const image = options?.image ?? latest.images[0];

      const addedItem: CartItem = {
        productId: latest.id,
        slug: latest.slug,
        name: latest.name,
        category: latest.category,
        categoryLabel: latest.categoryLabel,
        variantId,
        variantLabel,
        size,
        price: latest.price,
        mrp: latest.mrp,
        quantity: qty,
        image,
        altText: latest.altText,
      };

      setItems((prev) => {
        const idx = prev.findIndex((i) => isSameLine(i, latest.id, variantId, size));
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(20, updated[idx].quantity + qty),
          };
          return updated;
        }
        return [...prev, addedItem];
      });

      trackAddToCart(addedItem);

      if (options?.openCartDrawer !== false) {
        setIsDrawerOpen(true);
      }
      return { ok: true };
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, variantId?: string, size?: string) => {
      setItems((prev) => {
        const target = prev.find((i) => isSameLine(i, productId, variantId, size));
        if (target) {
          trackRemoveFromCart(target);
        }
        return prev.filter((i) => !isSameLine(i, productId, variantId, size));
      });
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string, size?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, variantId, size);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          isSameLine(i, productId, variantId, size)
            ? { ...i, quantity: Math.min(20, quantity) }
            : i
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setOrderNote("");
    try {
      window.localStorage.removeItem(CART_STORAGE_KEY);
      window.localStorage.removeItem(NOTE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, [setOrderNote]);

  const summary = useMemo(() => {
    const totalItems = items.reduce((s, i) => s + i.quantity, 0);
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const compareSubtotal = items.reduce((s, i) => s + i.mrp * i.quantity, 0);
    const totalDiscount = Math.max(0, compareSubtotal - subtotal);
    return {
      totalItems,
      subtotal,
      compareSubtotal,
      totalDiscount,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        ...summary,
        giftSecondsRemaining,
        isDrawerOpen,
        orderNote,
        hydrated,
        openDrawer,
        closeDrawer,
        setOrderNote,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
