"use client";

import { useState, useEffect } from "react";
import { Package, Loader2 } from "lucide-react";
import { OrderDetail } from "./order-detail";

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
  status: string;
  createdAt: string;
}

export function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch("/api/orders");
        if (response.ok) {
          const data = await response.json();
          setOrders(data.orders ?? []);
        }
      } catch {
        // Silently fail — user sees empty state
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 text-khon-gold animate-spin" />
      </div>
    );
  }

  if (selectedOrder) {
    return (
      <OrderDetail
        order={selectedOrder}
        onBack={() => setSelectedOrder(null)}
      />
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="w-12 h-12 text-khon-ivory/20 mx-auto mb-4" />
        <p className="text-khon-ivory/50">No orders yet</p>
        <p className="text-khon-ivory/30 text-sm mt-1">
          Your order history will appear here after your first purchase.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <button
          key={order.id}
          onClick={() => setSelectedOrder(order)}
          className="w-full text-left bg-khon-dark-surface rounded border border-khon-gold/10 p-4 hover:border-khon-gold/30 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-khon-ivory">
              {order.orderNumber}
            </span>
            <StatusBadge status={order.status} />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-khon-ivory/50">
              {new Date(order.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
            <span className="text-khon-gold font-medium">
              ${Number(order.total).toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
          </div>
          <p className="text-xs text-khon-ivory/30 mt-2">
            {(order.items as OrderItem[])
              .map((i) => `${i.nameEn} x${i.quantity}`)
              .join(", ")}
          </p>
        </button>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    PENDING: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    PAID: "bg-khon-green/10 text-khon-green border-khon-green/20",
    PROCESSING: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    SHIPPED: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    DELIVERED: "bg-khon-green/10 text-khon-green border-khon-green/20",
    CANCELLED: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <span
      className={`text-xs px-2 py-0.5 rounded border ${colors[status] ?? "bg-khon-ivory/10 text-khon-ivory/50 border-khon-ivory/10"}`}
    >
      {status}
    </span>
  );
}
