import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProductsByCharacter,
  formatCharacterName,
} from "@/lib/products";
import { ProductGrid } from "@/components/product/product-grid";
import { getCharacterBackground } from "@/lib/character-backgrounds";

const characterData: Record<
  string,
  { nameTh: string; description: string; key: string }
> = {
  "phra-ram": {
    nameTh: "พระราม",
    description:
      "The heroic prince and avatar of Vishnu. Phra Ram masks embody dharma, justice, and the moral strength of an ideal ruler.",
    key: "PHRA_RAM",
  },
  sida: {
    nameTh: "สีดา",
    description:
      "The devoted queen of virtue. Sida masks capture purity, faithfulness, and the quiet resilience of inner strength.",
    key: "SIDA",
  },
  hanuman: {
    nameTh: "หนุมาน",
    description:
      "The fearless monkey warrior. Hanuman masks celebrate boundless courage, fierce loyalty, and unstoppable spirit.",
    key: "HANUMAN",
  },
  tosakanth: {
    nameTh: "ทศกัณฐ์",
    description:
      "The ten-faced demon king. Tosakanth masks reveal the dramatic tension between brilliance, power, and desire.",
    key: "TOSAKANTH",
  },
  "phra-rak": {
    nameTh: "พระลักษมณ์",
    description:
      "The steadfast brother. Phra Rak masks honor the quiet heroism of loyalty, duty, and selfless devotion.",
    key: "PHRA_RAK",
  },
};

interface CharacterPageProps {
  params: Promise<{ character: string }>;
}

export async function generateMetadata({
  params,
}: CharacterPageProps): Promise<Metadata> {
  const { character } = await params;
  const data = characterData[character];

  if (!data) {
    return { title: "Character Not Found" };
  }

  const name = formatCharacterName(data.key);
  return {
    title: `${name} Collection`,
    description: data.description,
  };
}

export function generateStaticParams() {
  return Object.keys(characterData).map((character) => ({ character }));
}

export default async function CharacterCollectionPage({
  params,
}: CharacterPageProps) {
  const { character } = await params;
  const data = characterData[character];

  if (!data) {
    notFound();
  }

  const name = formatCharacterName(data.key);
  const products = getProductsByCharacter(data.key);

  return (
    <main className="min-h-screen">
      {/* Character Hero with watercolor background */}
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <Image
          src={getCharacterBackground(data.key).wide}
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
            Character Collection
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-khon-ivory mb-2">
            {name}
          </h1>
          <p className="text-xl md:text-2xl text-khon-gold/60 font-[family-name:var(--font-sarabun)] mb-6">
            {data.nameTh}
          </p>
          <p className="text-base text-khon-ivory/50 max-w-2xl mx-auto">
            {data.description}
          </p>
        </div>
      </section>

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
          <span className="text-khon-gold">{name}</span>
        </div>
      </nav>

      {/* Product Grid */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <ProductGrid products={products} showFilters={false} />
      </section>
    </main>
  );
}
