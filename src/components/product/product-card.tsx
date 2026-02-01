import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatCharacterName, formatPrice } from "@/lib/products";

interface ProductCardProps {
  slug: string;
  nameEn: string;
  nameTh: string;
  character: string;
  price: number;
  image: string;
  featured?: boolean;
}

export function ProductCard({
  slug,
  nameEn,
  nameTh,
  character,
  price,
  image,
  featured = false,
}: ProductCardProps) {
  return (
    <Link href={`/products/${slug}`} className="group block">
      <div className="bg-khon-dark-surface rounded shadow-lg shadow-black/30 border border-khon-gold/10 overflow-hidden gold-border-glow hover:border-khon-gold/40 hover:scale-105 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[3/4] bg-khon-dark overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={`${nameEn} Khon mask`}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-khon-dark">
              <div className="w-24 h-24 bg-khon-gold/10 rounded-full" />
            </div>
          )}
          {featured && (
            <div className="absolute top-3 left-3">
              <Badge variant="gold" className="shadow-[0_0_10px_rgba(212,175,55,0.3)]">Featured</Badge>
            </div>
          )}
          {/* Gold shimmer overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-khon-gold/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-4">
          <Badge variant="character" className="mb-2">
            {formatCharacterName(character)}
          </Badge>
          <h3 className="text-lg font-bold text-khon-ivory group-hover:text-khon-gold transition-colors">
            {nameEn}
          </h3>
          <p className="text-sm text-khon-gold/50 font-[family-name:var(--font-sarabun)]">
            {nameTh}
          </p>
          <p className="mt-2 text-base font-semibold text-khon-gold">
            {formatPrice(price)}
          </p>
        </div>
      </div>
    </Link>
  );
}

export type { ProductCardProps };
