import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import { ProductGrid } from "@/components/product/product-grid";
import { heroBgPath } from "@/lib/character-backgrounds";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore our collection of handcrafted traditional Thai Khon masks. Filter by character, sort by price, and find the mask that speaks to your values.",
};

const characterLinks = [
  { name: "Phra Ram", nameTh: "พระราม", slug: "phra-ram", trait: "Leadership" },
  { name: "Sida", nameTh: "สีดา", slug: "sida", trait: "Virtue" },
  { name: "Hanuman", nameTh: "หนุมาน", slug: "hanuman", trait: "Courage" },
  { name: "Tosakanth", nameTh: "ทศกัณฐ์", slug: "tosakanth", trait: "Power" },
  { name: "Phra Rak", nameTh: "พระลักษมณ์", slug: "phra-rak", trait: "Loyalty" },
];

export default function CollectionsPage() {
  const products = getAllProducts();

  return (
    <main className="min-h-screen">
      {/* Hero Banner with watercolor background */}
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <Image
          src={heroBgPath}
          alt=""
          fill
          className="object-cover opacity-30"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(12,10,9,0.70) 0%, rgba(12,10,9,0.60) 50%, rgba(12,10,9,0.75) 100%)",
          }}
        />
        <div className="relative">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold/70 mb-4 font-medium">
            The Collection
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-khon-ivory mb-4">
            All Khon Masks
          </h1>
          <p className="text-base md:text-lg text-khon-ivory/50 max-w-2xl mx-auto">
            Five legendary characters from the Ramakien, each handcrafted to honor
            centuries of Thai artistic tradition.
          </p>
        </div>
      </section>

      {/* Character Quick Links */}
      <section className="border-b border-khon-gold/10 bg-khon-charcoal">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-6 overflow-x-auto">
          {characterLinks.map((char) => (
            <Link
              key={char.slug}
              href={`/collections/${char.slug}`}
              className="flex-shrink-0 text-center group"
            >
              <p className="text-sm font-medium text-khon-ivory/60 group-hover:text-khon-gold transition-colors">
                {char.name}
              </p>
              <p className="text-xs text-khon-gold/40 font-[family-name:var(--font-sarabun)]">
                {char.nameTh}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <ProductGrid products={products} />
      </section>
    </main>
  );
}
