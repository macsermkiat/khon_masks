"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { OrderSummary } from "@/components/cart/order-summary";
import { Button } from "@/components/ui";

export default function CartPage() {
  const { items, totalItems, clearCart } = useCart();

  if (totalItems === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-khon-dark-surface border border-khon-gold/10 flex items-center justify-center mb-6">
          <ShoppingBag className="w-8 h-8 text-khon-gold/30" />
        </div>
        <h1 className="text-3xl font-bold text-khon-ivory mb-3">
          Your Cart is Empty
        </h1>
        <p className="text-base text-khon-ivory/40 max-w-md mb-8">
          Discover our collection of handcrafted Khon masks and find the
          character that speaks to your values.
        </p>
        <Link href="/collections">
          <Button variant="primary" size="lg">
            Explore Collections
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="border-b border-khon-gold/10 bg-khon-charcoal">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-khon-ivory">
                Shopping Cart
              </h1>
              <p className="text-sm text-khon-ivory/40 mt-1">
                {totalItems} {totalItems === 1 ? "item" : "items"} in your
                collection
              </p>
            </div>
            <button
              onClick={clearCart}
              className="hidden sm:inline-flex items-center gap-2 text-sm text-khon-ivory/30 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear Cart
            </button>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Line Items */}
          <div className="lg:col-span-2">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-sm text-khon-ivory/40 hover:text-khon-gold transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>

            <div>
              {items.map((item) => (
                <CartLineItem key={item.productId} item={item} />
              ))}
            </div>

            {/* Mobile Clear Cart */}
            <div className="sm:hidden mt-6">
              <button
                onClick={clearCart}
                className="inline-flex items-center gap-2 text-sm text-khon-ivory/30 hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <OrderSummary />
          </div>
        </div>
      </section>
    </main>
  );
}
