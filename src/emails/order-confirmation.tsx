interface OrderEmailData {
  orderNumber: string;
  customerName: string;
  items: Array<{
    nameEn: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
}

export function buildOrderConfirmationHtml(data: OrderEmailData): string {
  const itemRows = data.items
    .map(
      (item) => `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">
            ${item.nameEn} <span style="color: #999;">&times;${item.quantity}</span>
          </td>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; text-align: right; color: #333;">
            $${(item.price * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </td>
        </tr>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #F5F3EF; font-family: 'Georgia', serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 32px;">
      <h1 style="color: #D4AF37; font-size: 24px; margin: 0;">Khon Masks</h1>
      <p style="color: #999; font-size: 14px; margin-top: 8px;">Order Confirmation</p>
    </div>

    <!-- Main Card -->
    <div style="background: #fff; border-radius: 4px; padding: 32px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <p style="color: #333; font-size: 16px; margin: 0 0 8px;">
        Dear ${escapeHtml(data.customerName)},
      </p>
      <p style="color: #666; font-size: 14px; line-height: 1.6; margin: 0 0 24px;">
        Thank you for your order. Your handcrafted Khon mask will be carefully prepared and shipped to you.
      </p>

      <!-- Order Number -->
      <div style="background: #F5F3EF; border-radius: 4px; padding: 16px; text-align: center; margin-bottom: 24px;">
        <p style="color: #999; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 4px;">
          Order Number
        </p>
        <p style="color: #D4AF37; font-size: 18px; font-weight: bold; margin: 0;">
          ${escapeHtml(data.orderNumber)}
        </p>
      </div>

      <!-- Items -->
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <thead>
          <tr>
            <th style="text-align: left; padding-bottom: 8px; border-bottom: 2px solid #D4AF37; color: #333; font-size: 14px;">Item</th>
            <th style="text-align: right; padding-bottom: 8px; border-bottom: 2px solid #D4AF37; color: #333; font-size: 14px;">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${itemRows}
        </tbody>
      </table>

      <!-- Totals -->
      <div style="border-top: 1px solid #eee; padding-top: 16px;">
        <table style="width: 100%; font-size: 14px;">
          <tr>
            <td style="color: #999; padding: 4px 0;">Subtotal</td>
            <td style="text-align: right; color: #333;">$${data.subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
          </tr>
          <tr>
            <td style="color: #999; padding: 4px 0;">Shipping</td>
            <td style="text-align: right; color: #333;">${data.shipping === 0 ? "Free" : `$${data.shipping.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}</td>
          </tr>
          <tr>
            <td style="color: #D4AF37; font-weight: bold; font-size: 16px; padding-top: 12px;">Total</td>
            <td style="text-align: right; color: #D4AF37; font-weight: bold; font-size: 16px; padding-top: 12px;">
              $${data.total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </td>
          </tr>
        </table>
      </div>
    </div>

    <!-- Footer -->
    <div style="text-align: center; margin-top: 32px; color: #999; font-size: 12px;">
      <p>Where Ancient Artistry Meets Timeless Elegance</p>
      <p style="margin-top: 8px;">&copy; ${new Date().getFullYear()} Khon Masks. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
