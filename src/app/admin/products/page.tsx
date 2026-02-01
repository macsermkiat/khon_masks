"use client";

import { useState } from "react";
import Image from "next/image";
import { getAllProducts, formatPrice, formatCharacterName } from "@/lib/products";
import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/products";

export default function AdminProductsPage() {
  const [products] = useState(() => getAllProducts());

  const columns = [
    {
      key: "image",
      header: "Image",
      className: "w-16",
      render: (product: Product) => (
        <div className="w-12 h-12 rounded overflow-hidden bg-khon-dark relative">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.nameEn}
              fill
              className="object-cover"
              sizes="48px"
            />
          ) : (
            <div className="w-full h-full bg-khon-gold/10" />
          )}
        </div>
      ),
    },
    {
      key: "name",
      header: "Product",
      render: (product: Product) => (
        <div>
          <p className="font-medium text-khon-ivory">{product.nameEn}</p>
          <p className="text-xs text-khon-gold/40 font-[family-name:var(--font-sarabun)]">
            {product.nameTh}
          </p>
        </div>
      ),
    },
    {
      key: "character",
      header: "Character",
      render: (product: Product) => (
        <Badge variant="character">{formatCharacterName(product.character)}</Badge>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (product: Product) => (
        <span className="text-khon-gold font-medium">
          {formatPrice(product.price)}
        </span>
      ),
    },
    {
      key: "stock",
      header: "Stock",
      render: (product: Product) => (
        <span
          className={`font-medium ${
            product.stock <= 2
              ? "text-red-400"
              : product.stock <= 5
                ? "text-yellow-400"
                : "text-khon-green"
          }`}
        >
          {product.stock}
        </span>
      ),
    },
    {
      key: "featured",
      header: "Featured",
      render: (product: Product) =>
        product.featured ? (
          <Badge variant="gold">Yes</Badge>
        ) : (
          <span className="text-khon-ivory/30">No</span>
        ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-khon-ivory">Products</h1>
          <p className="text-sm text-khon-ivory/40 mt-1">
            Manage your Khon mask catalog
          </p>
        </div>
      </div>

      <div className="bg-khon-dark-surface rounded border border-khon-gold/10">
        <DataTable
          columns={columns}
          data={products}
          keyExtractor={(p) => p.id}
          emptyMessage="No products found"
        />
      </div>

      <p className="text-xs text-khon-ivory/20 mt-4">
        Product data is currently read from the static catalog. Connect the
        database and seed products to enable full CRUD operations.
      </p>
    </div>
  );
}
