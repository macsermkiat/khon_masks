"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "./product-card";
import type { Product } from "@/lib/products";
import { formatCharacterName } from "@/lib/products";

type SortOption = "featured" | "price-asc" | "price-desc" | "name";

interface ProductGridProps {
  products: Product[];
  showFilters?: boolean;
}

const characters = [
  { value: "ALL", label: "All Characters" },
  { value: "PHRA_RAM", label: "Phra Ram" },
  { value: "SIDA", label: "Sida" },
  { value: "HANUMAN", label: "Hanuman" },
  { value: "TOSAKANTH", label: "Tosakanth" },
  { value: "PHRA_RAK", label: "Phra Rak" },
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
];

function sortProducts(items: Product[], sort: SortOption): Product[] {
  const sorted = [...items];
  switch (sort) {
    case "featured":
      return sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name":
      return sorted.sort((a, b) => a.nameEn.localeCompare(b.nameEn));
    default:
      return sorted;
  }
}

export function ProductGrid({ products, showFilters = true }: ProductGridProps) {
  const [characterFilter, setCharacterFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const filtered =
      characterFilter === "ALL"
        ? products
        : products.filter((p) => p.character === characterFilter);
    return sortProducts(filtered, sortBy);
  }, [products, characterFilter, sortBy]);

  return (
    <div>
      {showFilters && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          {/* Character Filter */}
          <div className="flex flex-wrap gap-2">
            {characters.map((char) => (
              <button
                key={char.value}
                onClick={() => setCharacterFilter(char.value)}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  characterFilter === char.value
                    ? "bg-khon-gold text-khon-black"
                    : "bg-khon-dark-surface text-khon-ivory/60 hover:text-khon-gold border border-khon-gold/20"
                }`}
              >
                {char.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-sm text-khon-ivory/40"
            >
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded border border-khon-gold/20 bg-khon-dark-surface px-3 py-2 text-sm text-khon-ivory focus:border-khon-gold focus:outline-none"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Results count */}
      <p className="text-sm text-khon-ivory/30 mb-6">
        {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "mask" : "masks"}
        {characterFilter !== "ALL" && (
          <span> in {formatCharacterName(characterFilter)}</span>
        )}
      </p>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              slug={product.slug}
              nameEn={product.nameEn}
              nameTh={product.nameTh}
              character={product.character}
              price={product.price}
              image={product.images[0] ?? ""}
              featured={product.featured}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-lg text-khon-ivory/30">
            No masks found for this filter.
          </p>
          <button
            onClick={() => setCharacterFilter("ALL")}
            className="mt-4 text-sm text-khon-gold hover:text-khon-gold-bright underline"
          >
            View all masks
          </button>
        </div>
      )}
    </div>
  );
}
