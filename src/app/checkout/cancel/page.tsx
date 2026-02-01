import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui";

export default function CheckoutCancelPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <XCircle className="w-16 h-16 text-khon-rose mx-auto" />

        <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-khon-ivory">
          Checkout Cancelled
        </h1>

        <p className="text-khon-ivory/60 leading-relaxed">
          Your payment was not processed. No charges have been made. Your cart
          items are still saved if you&apos;d like to try again.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link href="/cart">
            <Button variant="primary">Return to Cart</Button>
          </Link>
          <Link href="/collections">
            <Button variant="secondary">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
