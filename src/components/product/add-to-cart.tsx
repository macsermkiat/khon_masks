"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { Button } from "@/components/ui";
import { QuantitySelector } from "./quantity-selector";
import { WishlistButton } from "./wishlist-button";
import { useCart } from "@/lib/cart-context";

interface AddToCartProps {
  productId: string;
  slug: string;
  nameEn: string;
  nameTh: string;
  character: string;
  price: number;
  stock: number;
  image: string;
}

export function AddToCart({
  productId,
  slug,
  nameEn,
  nameTh,
  character,
  price,
  stock,
  image,
}: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, isInCart } = useCart();

  function handleAddToCart() {
    addItem(
      {
        productId,
        slug,
        nameEn,
        nameTh,
        character,
        price,
        image,
        maxStock: stock,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const inStock = stock > 0;
  const alreadyInCart = isInCart(productId);

  return (
    <div className="space-y-4">
      {/* Stock Status */}
      <div className="flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${inStock ? "bg-khon-green" : "bg-red-400"}`}
        />
        <span className="text-sm text-khon-ivory/50">
          {inStock ? `${stock} in stock` : "Out of stock"}
        </span>
        {alreadyInCart && !added && (
          <span className="text-xs text-khon-gold font-medium ml-2">
            Already in cart
          </span>
        )}
      </div>

      {/* Quantity + Add to Cart */}
      {inStock && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <QuantitySelector max={stock} onChange={setQuantity} />

          <Button
            onClick={handleAddToCart}
            variant={added ? "secondary" : "primary"}
            size="lg"
            className="w-full sm:w-auto"
          >
            {added ? (
              <>
                <Check className="w-5 h-5 mr-2" />
                Added!
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5 mr-2" />
                Add to Collection
              </>
            )}
          </Button>
        </div>
      )}

      {/* Wishlist */}
      <WishlistButton productId={productId} />
    </div>
  );
}
