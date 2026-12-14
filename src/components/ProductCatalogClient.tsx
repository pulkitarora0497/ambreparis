"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { BAG_STYLES_DIRECTORY } from "@/data/catalog";
import { trackViewItemList } from "@/lib/analytics";
import type { BagStyleSlug, CategorySlug, Product } from "@/types/product";

interface ProductCatalogClientProps {
  products: Product[];
}

type SortOption = "featured" | "price-asc" | "price-desc";

const CATEGORY_TABS: { value: CategorySlug | "all"; label: string }[] = [
  { value: "all", label: "All Collections" },
  { value: "perfumes", label: "Perfumes" },
  { value: "shirts", label: "Pure Linen Shirts" },
  { value: "wallets", label: "Leather Wallets" },
  { value: "women-bags", label: "Women's Bags" },
];

export function ProductCatalogClient({ products }: ProductCatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = (searchParams.get("category") as CategorySlug | null) || "all";
  const initialStyle = (searchParams.get("style") as BagStyleSlug | null) || "all";
  const initialQuery = searchParams.get("q") || "";

  const [category, setCategory] = useState<CategorySlug | "all">(initialCategory);
  const [bagStyle, setBagStyle] = useState<BagStyleSlug | "all">(initialStyle);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const cat = (searchParams.get("category") as CategorySlug | null) || "all";
    const stl = (searchParams.get("style") as BagStyleSlug | null) || "all";
    const q = searchParams.get("q") || "";
    setCategory(cat);
    setBagStyle(stl);
    setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    if (category === "women-bags" && bagStyle !== "all") {
      list = list.filter((p) => p.bagStyle === bagStyle);
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          (p.bagStyleLabel || "").toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [products, category, bagStyle, query, sortBy]);

  useEffect(() => {
    const catLabel =
      category === "all"
        ? "All Products"
        : CATEGORY_TABS.find((t) => t.value === category)?.label || category;
    trackViewItemList(
      `Catalogue - ${catLabel}`,
      filtered,
      category !== "all" ? catLabel : undefined
    );
  }, [category, bagStyle, filtered]);

  const handleCategoryChange = (nextCat: CategorySlug | "all") => {
    setCategory(nextCat);
    setBagStyle("all");
    const params = new URLSearchParams();
    if (nextCat !== "all") params.set("category", nextCat);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  return (
    <section className="bg-light-surface py-section-sm lg:py-section-md">
      <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
        {/* Filter & Sort Controls */}
        <div className="flex flex-col gap-gutter-md border-b border-light-outline pb-gutter-lg mb-gutter-xl">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => handleCategoryChange(tab.value)}
                  className={`px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-widest border transition-colors duration-state-change ${
                    active
                      ? "bg-light-primary text-light-on-primary border-light-primary"
                      : "bg-light-surface text-light-on-surface border-light-outline hover:border-outline-strong"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-md">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-light-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search products"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search fragrances, linen, totes..."
                  className="w-full bg-light-surface border border-light-outline pl-9 pr-8 py-gutter-sm font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-muted focus:outline-none focus:border-light-primary"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted hover:text-light-on-surface"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Bag Style sub-filter */}
              {category === "women-bags" && (
                <label className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted">
                    Bag Style
                  </span>
                  <select
                    aria-label="Filter by Bag Style"
                    value={bagStyle}
                    onChange={(e) =>
                      setBagStyle(e.target.value as BagStyleSlug | "all")
                    }
                    className="bg-light-surface border border-light-outline px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface focus:outline-none focus:border-light-primary"
                  >
                    <option value="all">All Bag Styles</option>
                    {BAG_STYLES_DIRECTORY.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted tabular-nums">
                {filtered.length} {filtered.length === 1 ? "Product" : "Products"}
              </span>

              <label className="flex items-center gap-gutter-sm">
                <SlidersHorizontal
                  className="w-4 h-4 text-champagne-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="sr-only">Sort products</span>
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-light-surface border border-light-outline px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="border border-light-outline bg-light-surface-secondary p-section-sm text-center flex flex-col items-center gap-gutter-md">
            <p className="font-headline text-headline-md text-light-on-surface">
              No matching pieces found.
            </p>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Try clearing your filters or viewing all AMBRÉ collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                handleCategoryChange("all");
              }}
              className="bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                listName="Product Catalogue"
                bordered
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
