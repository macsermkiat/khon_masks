import { Resend } from "resend";
import { buildOrderConfirmationHtml } from "@/emails/order-confirmation";

const resend = new Resend(process.env.RESEND_API_KEY);

interface OrderEmailData {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    nameEn: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
}

export async function sendOrderConfirmation(data: OrderEmailData) {
  const html = buildOrderConfirmationHtml(data);

  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "Khon Masks <orders@khonmasks.com>",
    to: data.customerEmail,
    subject: `Order Confirmed — ${data.orderNumber}`,
    html,
  });
}
