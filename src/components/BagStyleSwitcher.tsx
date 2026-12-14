"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { BAG_STYLES_DIRECTORY, UPCOMING_BAG_STYLES } from "@/data/catalog";

interface BagStyleSwitcherProps {
  currentStyle?: string;
}

export function BagStyleSwitcher({ currentStyle = "all" }: BagStyleSwitcherProps) {
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === "all") {
      router.push("/collections/women-bags");
    } else if (val.startsWith("#")) {
      router.push(`/collections/women-bags${val}`);
    } else {
      router.push(`/collections/women-bags/${val}`);
    }
  };

  return (
    <label className="flex items-center gap-gutter-sm">
      <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted shrink-0">
        Bag Style
      </span>
      <select
        aria-label="Select Women's Bag Style"
        value={currentStyle}
        onChange={handleChange}
        className="bg-light-surface border border-light-outline pl-gutter-md pr-gutter-xl py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface focus:border-light-primary focus:outline-none"
      >
        <option value="all">All Bag Styles</option>
        {BAG_STYLES_DIRECTORY.map((style) => (
          <option key={style.slug} value={style.slug}>
            {style.name}
          </option>
        ))}
        {UPCOMING_BAG_STYLES.map((u) => (
          <option key={u.id} value={`#${u.id}`}>
            {u.name} (Coming Soon)
          </option>
        ))}
      </select>
    </label>
  );
}
