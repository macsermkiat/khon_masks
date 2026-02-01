"use client";

import { ArrowLeft } from "lucide-react";

interface OrderItem {
  nameEn: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  total: number;
  subtotal?: number;
  shipping?: number;
  status: string;
  createdAt: string;
  shippingAddress?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
}

interface OrderDetailProps {
  order: Order;
  onBack: () => void;
}

export function OrderDetail({ order, onBack }: OrderDetailProps) {
  const items = order.items as OrderItem[];
  const address = order.shippingAddress;

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-khon-ivory/40 hover:text-khon-gold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Orders
      </button>

      <div className="bg-khon-dark-surface rounded border border-khon-gold/10 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-khon-ivory">
            {order.orderNumber}
          </h3>
          <span className="text-xs px-2 py-0.5 rounded border bg-khon-green/10 text-khon-green border-khon-green/20">
            {order.status}
          </span>
        </div>

        <p className="text-sm text-khon-ivory/50 mb-6">
          Placed on{" "}
          {new Date(order.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        {/* Items */}
        <div className="border-t border-khon-gold/10 pt-4 space-y-3">
          <h4 className="text-sm font-medium text-khon-ivory/70">Items</h4>
          {items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="text-khon-ivory/60">
                {item.nameEn}{" "}
                <span className="text-khon-ivory/30">x{item.quantity}</span>
              </span>
              <span className="text-khon-ivory font-medium">
                ${(item.price * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="border-t border-khon-gold/10 pt-4 mt-4 space-y-2 text-sm">
          {order.subtotal != null && (
            <div className="flex justify-between">
              <span className="text-khon-ivory/50">Subtotal</span>
              <span className="text-khon-ivory">
                ${Number(order.subtotal).toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
          )}
          {order.shipping != null && (
            <div className="flex justify-between">
              <span className="text-khon-ivory/50">Shipping</span>
              <span className="text-khon-ivory">
                {Number(order.shipping) === 0
                  ? "Free"
                  : `$${Number(order.shipping).toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
              </span>
            </div>
          )}
          <div className="flex justify-between font-bold pt-2 border-t border-khon-gold/10">
            <span className="text-khon-ivory">Total</span>
            <span className="text-khon-gold">
              ${Number(order.total).toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Shipping Address */}
        {address && (
          <div className="border-t border-khon-gold/10 pt-4 mt-4">
            <h4 className="text-sm font-medium text-khon-ivory/70 mb-2">
              Shipping Address
            </h4>
            <div className="text-sm text-khon-ivory/50 space-y-1">
              {address.line1 && <p>{address.line1}</p>}
              {address.line2 && <p>{address.line2}</p>}
              <p>
                {[address.city, address.state, address.postalCode]
                  .filter(Boolean)
                  .join(", ")}
              </p>
              {address.country && <p>{address.country}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
