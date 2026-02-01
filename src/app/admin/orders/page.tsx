"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";

interface OrderSummary {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  total: number;
  status: string;
  createdAt: string;
}

const statusColors: Record<string, string> = {
  PENDING: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  PAID: "text-khon-green bg-khon-green/10 border-khon-green/20",
  PROCESSING: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  SHIPPED: "text-purple-400 bg-purple-400/10 border-purple-400/20",
  DELIVERED: "text-khon-gold bg-khon-gold/10 border-khon-gold/20",
  CANCELLED: "text-red-400 bg-red-400/10 border-red-400/20",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch("/api/admin/orders");
        const data = await response.json();
        if (data.success) {
          setOrders(data.data);
        }
      } catch {
        // DB may not be connected
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  const columns = [
    {
      key: "orderNumber",
      header: "Order",
      render: (order: OrderSummary) => (
        <span className="font-medium text-khon-ivory">
          #{order.orderNumber}
        </span>
      ),
    },
    {
      key: "customer",
      header: "Customer",
      render: (order: OrderSummary) => (
        <div>
          <p className="text-khon-ivory">{order.customerName}</p>
          <p className="text-xs text-khon-ivory/40">{order.customerEmail}</p>
        </div>
      ),
    },
    {
      key: "total",
      header: "Total",
      render: (order: OrderSummary) => (
        <span className="text-khon-gold font-medium">
          ${Number(order.total).toLocaleString()}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (order: OrderSummary) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-medium uppercase tracking-wide border ${statusColors[order.status] ?? "text-khon-ivory/50"}`}
        >
          {order.status}
        </span>
      ),
    },
    {
      key: "date",
      header: "Date",
      render: (order: OrderSummary) => (
        <span className="text-khon-ivory/50">
          {new Date(order.createdAt).toLocaleDateString()}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-32 bg-khon-dark-surface rounded" />
        <div className="h-64 bg-khon-dark-surface rounded" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-khon-ivory">Orders</h1>
        <p className="text-sm text-khon-ivory/40 mt-1">
          Manage customer orders
        </p>
      </div>

      <div className="bg-khon-dark-surface rounded border border-khon-gold/10">
        <DataTable
          columns={columns}
          data={orders}
          keyExtractor={(o) => o.id}
          emptyMessage="No orders yet. Orders will appear here once customers complete purchases."
        />
      </div>
    </div>
  );
}
