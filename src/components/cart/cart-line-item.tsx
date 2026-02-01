"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { useCart, type CartItem } from "@/lib/cart-context";
import { formatPrice, formatCharacterName } from "@/lib/products";

interface CartLineItemProps {
  item: CartItem;
}

export function CartLineItem({ item }: CartLineItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 sm:gap-6 py-6 border-b border-khon-gold/10">
      {/* Image */}
      <Link
        href={`/products/${item.slug}`}
        className="flex-shrink-0 w-24 h-32 sm:w-28 sm:h-36 rounded overflow-hidden bg-khon-dark-surface border border-khon-gold/10 relative"
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.nameEn}
            fill
            className="object-cover"
            sizes="120px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-khon-gold/10 rounded-full" />
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div>
            <Link
              href={`/products/${item.slug}`}
              className="text-base font-bold text-khon-ivory hover:text-khon-gold transition-colors"
            >
              {item.nameEn}
            </Link>
            <p className="text-sm text-khon-gold/50 font-[family-name:var(--font-sarabun)]">
              {item.nameTh}
            </p>
            <p className="text-xs text-khon-ivory/30 mt-1">
              {formatCharacterName(item.character)}
            </p>
          </div>
          <button
            onClick={() => removeItem(item.productId)}
            className="text-khon-ivory/20 hover:text-red-400 transition-colors p-1"
            aria-label={`Remove ${item.nameEn} from cart`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-between items-end mt-4">
          {/* Quantity Controls */}
          <div className="flex items-center gap-0 border border-khon-gold/20 rounded">
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              className="px-2.5 py-1.5 text-khon-ivory/50 hover:text-khon-gold transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-3 py-1.5 text-sm font-medium text-khon-ivory border-x border-khon-gold/20 min-w-[2.5rem] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              disabled={item.quantity >= item.maxStock}
              className="px-2.5 py-1.5 text-khon-ivory/50 hover:text-khon-gold disabled:opacity-30 disabled:pointer-events-none transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Price */}
          <p className="text-base font-semibold text-khon-gold">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </div>
  );
}
