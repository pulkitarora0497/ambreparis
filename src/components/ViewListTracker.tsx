"use client";

import { useEffect, useRef } from "react";
import { trackViewItemList } from "@/lib/analytics";
import type { Product } from "@/types/product";

interface ViewListTrackerProps {
  listName: string;
  products: Product[];
  categoryName?: string;
}

export function ViewListTracker({
  listName,
  products,
  categoryName,
}: ViewListTrackerProps) {
  const firedRef = useRef<string | null>(null);

  useEffect(() => {
    const key = `${listName}:${categoryName || ""}:${products.length}`;
    if (firedRef.current === key) return;
    firedRef.current = key;
    trackViewItemList(listName, products, categoryName);
  }, [listName, products, categoryName]);

  return null;
}
