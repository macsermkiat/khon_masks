"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";
import { searchProducts } from "@/lib/search";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/products";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

const suggestions = [
  "Hanuman",
  "Sida",
  "gold leaf",
  "warrior",
  "พระราม",
  "loyalty",
];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [hasSearched, setHasSearched] = useState(initialQuery.length > 0);

  const debouncedQuery = useDebounce(query, 300);

  const performSearch = useCallback((q: string) => {
    if (q.trim().length === 0) {
      setResults([]);
      setHasSearched(false);
      return;
    }
    setResults(searchProducts(q));
    setHasSearched(true);
  }, []);

  useEffect(() => {
    performSearch(debouncedQuery);

    const url = debouncedQuery.trim()
      ? `/search?q=${encodeURIComponent(debouncedQuery.trim())}`
      : "/search";
    router.replace(url, { scroll: false });
  }, [debouncedQuery, performSearch, router]);

  return (
    <>
      {/* Search Header */}
      <section className="py-16 px-6 bg-khon-charcoal">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-8">
            Search Our Collection
          </h1>

          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-khon-ivory/30" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by character, symbolism, material..."
              className="w-full rounded border border-khon-gold/20 bg-khon-dark-surface pl-12 pr-4 py-4 text-lg text-khon-ivory placeholder:text-khon-ivory/30 focus:border-khon-gold focus:outline-none focus:ring-1 focus:ring-khon-gold transition-colors"
              autoFocus
            />
          </div>

          {!hasSearched && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-khon-ivory/30 mb-3">
                Try searching for
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setQuery(suggestion)}
                    className="px-3 py-1.5 text-sm text-khon-gold/60 border border-khon-gold/15 rounded-sm hover:border-khon-gold/40 hover:text-khon-gold transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        {hasSearched && (
          <p className="text-sm text-khon-ivory/40 mb-8">
            {results.length === 0
              ? `No results found for "${debouncedQuery}"`
              : `${results.length} result${results.length !== 1 ? "s" : ""} for "${debouncedQuery}"`}
          </p>
        )}

        {results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((product) => (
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
        )}

        {hasSearched && results.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-khon-dark-surface border border-khon-gold/10 flex items-center justify-center mx-auto mb-6">
              <SearchIcon className="w-8 h-8 text-khon-ivory/20" />
            </div>
            <h2 className="text-xl font-bold text-khon-ivory mb-2">
              No masks found
            </h2>
            <p className="text-sm text-khon-ivory/40 mb-6 max-w-md mx-auto">
              Try searching with different keywords. You can search by character
              name (in English or Thai), symbolism, materials, or descriptions.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setQuery(suggestion)}
                  className="px-3 py-1.5 text-sm text-khon-gold/60 border border-khon-gold/15 rounded-sm hover:border-khon-gold/40 hover:text-khon-gold transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function SearchFallback() {
  return (
    <section className="py-16 px-6 bg-khon-charcoal">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-8">
          Search Our Collection
        </h1>
        <div className="h-14 bg-khon-dark-surface rounded animate-pulse" />
      </div>
    </section>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<SearchFallback />}>
        <SearchContent />
      </Suspense>
    </main>
  );
}
