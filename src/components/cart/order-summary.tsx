"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/products";
import { Button } from "@/components/ui";

const SHIPPING_THRESHOLD = 5000;
const SHIPPING_COST = 50;

export function OrderSummary() {
  const { subtotal, totalItems } = useCart();

  const shippingFree = subtotal >= SHIPPING_THRESHOLD;
  const shipping = shippingFree ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  return (
    <div className="bg-khon-dark-surface rounded border border-khon-gold/10 p-6 lg:p-8 sticky top-28">
      <h2 className="text-lg font-bold text-khon-ivory mb-6">
        Order Summary
      </h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-khon-ivory/50">
            Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
          </span>
          <span className="font-medium text-khon-ivory">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-khon-ivory/50">Shipping</span>
          <span className="font-medium text-khon-ivory">
            {shippingFree ? (
              <span className="text-khon-green">Free</span>
            ) : (
              formatPrice(shipping)
            )}
          </span>
        </div>

        {!shippingFree && (
          <p className="text-xs text-khon-ivory/30 pt-1">
            Free shipping on orders over {formatPrice(SHIPPING_THRESHOLD)}
          </p>
        )}

        <div className="border-t border-khon-gold/10 pt-3 mt-3">
          <div className="flex justify-between">
            <span className="font-bold text-khon-ivory">Total</span>
            <span className="font-bold text-khon-gold text-lg">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <Link href="/checkout" className="block">
          <Button variant="primary" size="lg" className="w-full">
            Proceed to Checkout
          </Button>
        </Link>
        <Link
          href="/collections"
          className="block text-center text-sm text-khon-ivory/40 hover:text-khon-gold transition-colors"
        >
          Continue Shopping
        </Link>
      </div>

      {/* Security Note */}
      <div className="mt-6 pt-4 border-t border-khon-gold/10">
        <p className="text-xs text-khon-ivory/30 text-center">
          Secure checkout powered by Stripe
        </p>
      </div>
    </div>
  );
}
