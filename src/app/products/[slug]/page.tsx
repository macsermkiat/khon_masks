import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getAllProducts,
  formatCharacterName,
  formatPrice,
  getCharacterSlug,
} from "@/lib/products";
import { Badge } from "@/components/ui";
import { ImageGallery } from "@/components/product/image-gallery";
import { AddToCart } from "@/components/product/add-to-cart";
import { ProductCard } from "@/components/product/product-card";
import { getCharacterBackground } from "@/lib/character-backgrounds";
import { getProductSchema } from "@/lib/structured-data";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.nameEn} (${product.nameTh}) Khon Mask`,
    description: product.descriptionEn.slice(0, 160),
    openGraph: {
      title: `${product.nameEn} (${product.nameTh}) Khon Mask`,
      description: product.descriptionEn.slice(0, 160),
      images: product.images.map((img) => ({ url: img })),
    },
  };
}

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getAllProducts().filter(
    (p) => p.id !== product.id
  );
  const characterName = formatCharacterName(product.character);
  const characterSlug = getCharacterSlug(product.character);

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getProductSchema(product)),
        }}
      />
      {/* Watercolor background for product area */}
      <div className="relative">
        <div className="absolute inset-0 -z-10">
          <Image
            src={getCharacterBackground(product.character).wide}
            alt=""
            fill
            className="object-cover opacity-15"
            sizes="100vw"
          />
        </div>

        {/* Breadcrumb */}
        <nav className="max-w-7xl mx-auto px-6 py-4 border-b border-khon-gold/10">
          <div className="flex items-center gap-2 text-sm text-khon-ivory/30">
            <Link
              href="/collections"
              className="hover:text-khon-gold transition-colors"
            >
              Collections
            </Link>
            <span>/</span>
            <Link
              href={`/collections/${characterSlug}`}
              className="hover:text-khon-gold transition-colors"
            >
              {characterName}
            </Link>
            <span>/</span>
            <span className="text-khon-gold">{product.nameEn}</span>
          </div>
        </nav>

        {/* Product Section */}
        <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — Image Gallery */}
          <ImageGallery
            images={product.images}
            productName={product.nameEn}
          />

          {/* Right — Product Info */}
          <div className="flex flex-col">
            {/* Character Badge */}
            <Link href={`/collections/${characterSlug}`}>
              <Badge variant="character" className="mb-4 w-fit">
                {characterName}
              </Badge>
            </Link>

            {/* Name */}
            <h1 className="text-4xl md:text-5xl font-bold text-khon-ivory mb-1">
              {product.nameEn}
            </h1>
            <p className="text-2xl text-khon-gold/60 font-[family-name:var(--font-sarabun)] mb-6">
              {product.nameTh}
            </p>

            {/* Price */}
            <p className="text-3xl font-bold text-khon-gold mb-8">
              {formatPrice(product.price)}
            </p>

            {/* Description */}
            <div className="mb-8">
              <p className="text-base text-khon-ivory/50 leading-relaxed">
                {product.descriptionEn}
              </p>
            </div>

            {/* Symbolism */}
            <div className="mb-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-khon-gold mb-4">
                Symbolism
              </h2>
              <ul className="space-y-3">
                {product.symbolism.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-khon-gold mt-2 flex-shrink-0" />
                    <span className="text-sm font-medium text-khon-ivory/60 uppercase tracking-wide">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Target Audience */}
            <div className="mb-8 p-4 bg-khon-dark-surface rounded border border-khon-gold/10">
              <p className="text-sm text-khon-ivory/50 italic leading-relaxed">
                {product.targetAudience}
              </p>
            </div>

            {/* Add to Cart */}
            <AddToCart
              productId={product.id}
              slug={product.slug}
              nameEn={product.nameEn}
              nameTh={product.nameTh}
              character={product.character}
              price={product.price}
              stock={product.stock}
              image={product.images[0] ?? ""}
            />
          </div>
        </div>
      </section>
      </div>

      {/* Thai Description */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-khon-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-khon-gold mb-4">
              เกี่ยวกับหน้ากาก
            </h2>
            <p className="text-base text-khon-ivory/40 leading-relaxed font-[family-name:var(--font-sarabun)]">
              {product.descriptionTh}
            </p>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-khon-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Specs */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-khon-gold mb-6">
              Specifications
            </h2>
            <dl className="space-y-4">
              {[
                { label: "Height", value: product.specifications.height },
                { label: "Width", value: product.specifications.width },
                { label: "Weight", value: product.specifications.weight },
                {
                  label: "Materials",
                  value: product.specifications.materials,
                },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between items-baseline border-b border-khon-gold/10 pb-3"
                >
                  <dt className="text-sm text-khon-ivory/40">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-khon-ivory text-right max-w-[60%]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Care Instructions */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-khon-gold mb-6">
              Care Instructions
            </h2>
            <p className="text-sm text-khon-ivory/50 leading-relaxed">
              {product.careInstructions}
            </p>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-khon-charcoal py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-3 font-medium">
                From the Ramakien
              </p>
              <h2 className="text-3xl font-bold text-khon-ivory">
                Related Characters
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((rp) => (
                <ProductCard
                  key={rp.id}
                  slug={rp.slug}
                  nameEn={rp.nameEn}
                  nameTh={rp.nameTh}
                  character={rp.character}
                  price={rp.price}
                  image={rp.images[0] ?? ""}
                  featured={rp.featured}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
