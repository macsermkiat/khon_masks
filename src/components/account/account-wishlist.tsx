"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, X } from "lucide-react";
import { useWishlist } from "@/lib/wishlist-context";
import { products, formatPrice, formatCharacterName } from "@/lib/products";

export function AccountWishlist() {
  const { items, toggle } = useWishlist();
  const wishlistProducts = products.filter((p) => items.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <Heart className="w-12 h-12 text-khon-ivory/20 mx-auto mb-4" />
        <p className="text-khon-ivory/50">Your wishlist is empty</p>
        <p className="text-khon-ivory/30 text-sm mt-1">
          Browse our collections and save your favorites.
        </p>
        <Link
          href="/collections"
          className="inline-block mt-4 text-sm text-khon-gold hover:underline"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {wishlistProducts.map((product) => (
        <div
          key={product.id}
          className="bg-khon-dark-surface rounded border border-khon-gold/10 p-4 flex gap-4"
        >
          <Link href={`/products/${product.slug}`} className="flex-shrink-0">
            <div className="relative w-20 h-20 rounded overflow-hidden bg-khon-black/30">
              <Image
                src={product.images[0]}
                alt={product.nameEn}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
          </Link>
          <div className="flex-1 min-w-0">
            <Link
              href={`/products/${product.slug}`}
              className="text-khon-ivory font-medium hover:text-khon-gold transition-colors block truncate"
            >
              {product.nameEn}
            </Link>
            <p className="text-xs text-khon-ivory/40 mt-0.5">
              {formatCharacterName(product.character)}
            </p>
            <p className="text-khon-gold font-medium text-sm mt-1">
              {formatPrice(product.price)}
            </p>
          </div>
          <button
            onClick={() => toggle(product.id)}
            className="flex-shrink-0 text-khon-ivory/30 hover:text-red-400 transition-colors"
            aria-label={`Remove ${product.nameEn} from wishlist`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
