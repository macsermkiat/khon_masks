import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { stripe } from "@/lib/stripe";
import { products } from "@/lib/products";

const cartItemSchema = z.object({
  productId: z.string(),
  slug: z.string(),
  nameEn: z.string(),
  quantity: z.number().int().min(1),
  price: z.number().positive(),
  image: z.string(),
});

const checkoutRequestSchema = z.object({
  items: z.array(cartItemSchema).min(1),
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  shippingAddress: z.object({
    line1: z.string().min(1),
    line2: z.string().optional(),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().min(1),
  }),
});

const SHIPPING_THRESHOLD = 5000;
const SHIPPING_COST = 50;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = checkoutRequestSchema.parse(body);

    // Validate prices against server-side product data
    const lineItems = parsed.items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        throw new Error(`Product not found: ${item.productId}`);
      }
      if (item.quantity > product.stock) {
        throw new Error(
          `Insufficient stock for ${product.nameEn}. Available: ${product.stock}`
        );
      }
      // Use server-side price, not client-submitted price
      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.nameEn,
            description: `Traditional Thai Khon Mask — ${product.nameTh}`,
            images: product.images
              .slice(0, 1)
              .map((img) => `${process.env.NEXTAUTH_URL}${img}`),
          },
          unit_amount: Math.round(product.price * 100),
        },
        quantity: item.quantity,
      };
    });

    const subtotal = parsed.items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);

    const shippingCost = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: parsed.customerEmail,
      line_items: lineItems,
      ...(shippingCost > 0
        ? {
            shipping_options: [
              {
                shipping_rate_data: {
                  type: "fixed_amount",
                  fixed_amount: { amount: shippingCost * 100, currency: "usd" },
                  display_name: "Standard Shipping",
                },
              },
            ],
          }
        : {
            shipping_options: [
              {
                shipping_rate_data: {
                  type: "fixed_amount",
                  fixed_amount: { amount: 0, currency: "usd" },
                  display_name: "Free Shipping",
                },
              },
            ],
          }),
      metadata: {
        customerName: parsed.customerName,
        customerEmail: parsed.customerEmail,
        shippingAddress: JSON.stringify(parsed.shippingAddress),
        items: JSON.stringify(
          parsed.items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            slug: i.slug,
          }))
        ),
      },
      success_url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/checkout/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid checkout data", details: error.issues },
        { status: 400 }
      );
    }
    const message =
      error instanceof Error ? error.message : "Checkout failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
