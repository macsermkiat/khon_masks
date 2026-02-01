"use client";

import { useEffect, useState } from "react";
import { Package, ShoppingCart, DollarSign, AlertTriangle } from "lucide-react";
import { StatsCard } from "@/components/admin/stats-card";
import { getAllProducts, formatPrice } from "@/lib/products";

interface DashboardStats {
  totalProducts: number;
  totalStock: number;
  lowStockCount: number;
  catalogValue: number;
  lowStockProducts: { nameEn: string; stock: number }[];
}

function computeStats(): DashboardStats {
  const products = getAllProducts();
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStockProducts = products
    .filter((p) => p.stock <= 3)
    .map((p) => ({ nameEn: p.nameEn, stock: p.stock }));
  const catalogValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

  return {
    totalProducts: products.length,
    totalStock,
    lowStockCount: lowStockProducts.length,
    catalogValue,
    lowStockProducts,
  };
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    setStats(computeStats());
  }, []);

  if (!stats) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-48 bg-khon-dark-surface rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 bg-khon-dark-surface rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-khon-ivory">Dashboard</h1>
        <p className="text-sm text-khon-ivory/40 mt-1">
          Overview of your Khon Masks store
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Products"
          value={stats.totalProducts}
          icon={Package}
          description={`${stats.totalStock} total units in stock`}
        />
        <StatsCard
          title="Catalog Value"
          value={formatPrice(stats.catalogValue)}
          icon={DollarSign}
          description="Total value of inventory"
        />
        <StatsCard
          title="Orders"
          value="--"
          icon={ShoppingCart}
          description="Connect database to view"
        />
        <StatsCard
          title="Low Stock Alerts"
          value={stats.lowStockCount}
          icon={AlertTriangle}
          description={stats.lowStockCount > 0 ? "Products need restocking" : "All stocked"}
        />
      </div>

      {stats.lowStockProducts.length > 0 && (
        <div className="bg-khon-dark-surface rounded border border-khon-gold/10 p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-khon-gold mb-4">
            Low Stock Alerts
          </h2>
          <div className="space-y-3">
            {stats.lowStockProducts.map((product) => (
              <div
                key={product.nameEn}
                className="flex items-center justify-between py-2 border-b border-khon-gold/5 last:border-0"
              >
                <span className="text-sm text-khon-ivory">
                  {product.nameEn}
                </span>
                <span
                  className={`text-sm font-medium ${
                    product.stock <= 1
                      ? "text-red-400"
                      : "text-yellow-400"
                  }`}
                >
                  {product.stock} left
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
