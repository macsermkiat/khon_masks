"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <CheckCircle className="w-16 h-16 text-khon-green mx-auto" />

        <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-khon-ivory">
          Order Confirmed
        </h1>

        <p className="text-khon-ivory/60 leading-relaxed">
          Thank you for your purchase. A confirmation email has been sent with
          your order details. Your handcrafted Khon mask will be carefully
          prepared and shipped.
        </p>

        {sessionId && (
          <p className="text-xs text-khon-ivory/30 font-mono">
            Session: {sessionId.slice(0, 20)}...
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link href="/account">
            <Button variant="primary">View My Orders</Button>
          </Link>
          <Link href="/collections">
            <Button variant="secondary">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">
          <p className="text-khon-ivory/50">Loading...</p>
        </main>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
