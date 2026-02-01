import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { sendOrderConfirmation } from "@/lib/email";
import { products } from "@/lib/products";
import type Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "Missing signature or webhook secret" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Webhook signature failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    await handleCheckoutCompleted(session);
  }

  return NextResponse.json({ received: true });
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const metadata = session.metadata ?? {};
  const customerName = metadata.customerName ?? "Customer";
  const customerEmail = metadata.customerEmail ?? session.customer_email ?? "";
  const shippingAddress = metadata.shippingAddress
    ? JSON.parse(metadata.shippingAddress)
    : {};
  const items: Array<{ productId: string; quantity: number; slug: string }> =
    metadata.items ? JSON.parse(metadata.items) : [];

  // Build order items with server-side prices
  const orderItems = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return {
      productId: item.productId,
      slug: item.slug,
      nameEn: product?.nameEn ?? "Unknown",
      quantity: item.quantity,
      price: product?.price ?? 0,
    };
  });

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = (session.total_details?.amount_shipping ?? 0) / 100;
  const total = subtotal + shipping;

  const orderNumber = `KM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      customerEmail,
      customerName,
      items: orderItems,
      subtotal,
      shipping,
      total,
      status: "PAID",
      stripePaymentId: session.payment_intent as string,
      shippingAddress,
    },
  });

  // Reduce stock for each purchased product
  for (const item of items) {
    await prisma.product.update({
      where: { slug: item.slug },
      data: { stock: { decrement: item.quantity } },
    });
  }

  // Send confirmation email
  try {
    await sendOrderConfirmation({
      orderNumber: order.orderNumber,
      customerName,
      customerEmail,
      items: orderItems,
      subtotal,
      shipping,
      total,
    });
  } catch (emailError) {
    // Log but don't fail the webhook — order is already created
    console.error("Failed to send order confirmation email:", emailError);
  }
}
