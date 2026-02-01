"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/products";
import { Button, Input } from "@/components/ui";
import type { CheckoutFormData } from "@/lib/validations/checkout";
import { useSession } from "next-auth/react";

const SHIPPING_THRESHOLD = 5000;
const SHIPPING_COST = 50;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, totalItems } = useCart();
  const { data: session } = useSession();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    defaultValues: {
      customerName: session?.user?.name ?? "",
      customerEmail: session?.user?.email ?? "",
      shippingAddress: {
        country: "US",
      },
    },
  });

  const shippingFree = subtotal >= SHIPPING_THRESHOLD;
  const shipping = shippingFree ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <main className="min-h-screen py-20 px-6 max-w-4xl mx-auto text-center">
        <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-khon-ivory mb-4">
          Your cart is empty
        </h1>
        <Link href="/collections" className="text-khon-gold hover:underline">
          Browse our collection
        </Link>
      </main>
    );
  }

  async function onSubmit(data: CheckoutFormData) {
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            slug: item.slug,
            nameEn: item.nameEn,
            quantity: item.quantity,
            price: item.price,
            image: item.image,
          })),
          customerName: data.customerName,
          customerEmail: data.customerEmail,
          shippingAddress: data.shippingAddress,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Checkout failed");
      }

      if (result.url) {
        window.location.href = result.url;
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm text-khon-ivory/40 hover:text-khon-gold transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-khon-ivory mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Information */}
              <section className="bg-khon-dark-surface rounded border border-khon-gold/10 p-6">
                <h2 className="text-lg font-bold text-khon-ivory mb-4">
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-khon-ivory/50 mb-1">
                      Full Name
                    </label>
                    <Input
                      {...register("customerName", {
                        required: "Full name is required",
                      })}
                      placeholder="Your full name"
                    />
                    {errors.customerName && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.customerName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm text-khon-ivory/50 mb-1">
                      Email
                    </label>
                    <Input
                      type="email"
                      {...register("customerEmail", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Invalid email address",
                        },
                      })}
                      placeholder="you@example.com"
                    />
                    {errors.customerEmail && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.customerEmail.message}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section className="bg-khon-dark-surface rounded border border-khon-gold/10 p-6">
                <h2 className="text-lg font-bold text-khon-ivory mb-4">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-khon-ivory/50 mb-1">
                      Address Line 1
                    </label>
                    <Input
                      {...register("shippingAddress.line1", {
                        required: "Address is required",
                      })}
                      placeholder="Street address"
                    />
                    {errors.shippingAddress?.line1 && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.shippingAddress.line1.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm text-khon-ivory/50 mb-1">
                      Address Line 2{" "}
                      <span className="text-khon-ivory/30">(optional)</span>
                    </label>
                    <Input
                      {...register("shippingAddress.line2")}
                      placeholder="Apartment, suite, etc."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-khon-ivory/50 mb-1">
                        City
                      </label>
                      <Input
                        {...register("shippingAddress.city", {
                          required: "City is required",
                        })}
                        placeholder="City"
                      />
                      {errors.shippingAddress?.city && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.shippingAddress.city.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-khon-ivory/50 mb-1">
                        State / Province
                      </label>
                      <Input
                        {...register("shippingAddress.state", {
                          required: "State is required",
                        })}
                        placeholder="State"
                      />
                      {errors.shippingAddress?.state && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.shippingAddress.state.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-khon-ivory/50 mb-1">
                        Postal Code
                      </label>
                      <Input
                        {...register("shippingAddress.postalCode", {
                          required: "Postal code is required",
                        })}
                        placeholder="Postal code"
                      />
                      {errors.shippingAddress?.postalCode && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.shippingAddress.postalCode.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-khon-ivory/50 mb-1">
                        Country
                      </label>
                      <Input
                        {...register("shippingAddress.country", {
                          required: "Country is required",
                        })}
                        placeholder="Country"
                      />
                      {errors.shippingAddress?.country && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.shippingAddress.country.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div className="bg-khon-dark-surface rounded border border-khon-gold/10 p-6 sticky top-28">
                <h2 className="text-lg font-bold text-khon-ivory mb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-khon-ivory/60">
                        {item.nameEn}{" "}
                        <span className="text-khon-ivory/30">
                          x{item.quantity}
                        </span>
                      </span>
                      <span className="text-khon-ivory font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-khon-gold/10 pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-khon-ivory/50">
                      Subtotal ({totalItems}{" "}
                      {totalItems === 1 ? "item" : "items"})
                    </span>
                    <span className="text-khon-ivory">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-khon-ivory/50">Shipping</span>
                    <span className="text-khon-ivory">
                      {shippingFree ? (
                        <span className="text-khon-green">Free</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  <div className="border-t border-khon-gold/10 pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-khon-ivory">Total</span>
                      <span className="font-bold text-khon-gold text-lg">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="mt-4 p-3 rounded bg-red-500/10 border border-red-500/20">
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-6"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Pay {formatPrice(total)}
                    </>
                  )}
                </Button>

                <p className="text-xs text-khon-ivory/30 text-center mt-3">
                  Secure checkout powered by Stripe
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
