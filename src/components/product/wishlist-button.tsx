"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/wishlist-context";

interface WishlistButtonProps {
  productId: string;
}

export function WishlistButton({ productId }: WishlistButtonProps) {
  const { isInWishlist, toggle } = useWishlist();
  const active = isInWishlist(productId);

  return (
    <button
      onClick={() => toggle(productId)}
      className="inline-flex items-center gap-2 text-sm text-khon-ivory/40 hover:text-khon-gold transition-colors"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart
        className={`w-4 h-4 ${active ? "fill-khon-gold text-khon-gold" : ""}`}
      />
      {active ? "In Wishlist" : "Add to Wishlist"}
    </button>
  );
}
