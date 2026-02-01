import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui";

const characters = [
  {
    name: "Phra Ram",
    nameTh: "พระราม",
    slug: "phra-ram",
    trait: "Leadership & Righteousness",
    description:
      "The heroic prince and ideal ruler. Phra Ram embodies dharma, justice, and the moral strength to lead with compassion.",
    image: "/images/masks/PhraRam1.jpg",
  },
  {
    name: "Sida",
    nameTh: "สีดา",
    slug: "sida",
    trait: "Virtue & Resilience",
    description:
      "The devoted queen whose grace under hardship reveals that true strength lies in faithfulness and inner calm.",
    image: "/images/masks/Sida1.jpg",
  },
  {
    name: "Hanuman",
    nameTh: "หนุมาน",
    slug: "hanuman",
    trait: "Devotion & Courage",
    description:
      "The fearless monkey warrior. Hanuman channels boundless energy and unwavering loyalty into every battle.",
    image: "/images/masks/Hanuman0.jpg",
  },
  {
    name: "Tosakanth",
    nameTh: "ทศกัณฐ์",
    slug: "tosakanth",
    trait: "Power & Complexity",
    description:
      "The ten-faced demon king. Tosakanth reveals that even great power carries the weight of desire and consequence.",
    image: "/images/masks/Todsakanth1.jpg",
  },
  {
    name: "Phra Rak",
    nameTh: "พระลักษมณ์",
    slug: "phra-rak",
    trait: "Loyalty & Brotherhood",
    description:
      "The steadfast brother. Phra Rak stands beside Phra Ram as a pillar of loyalty, sacrifice, and quiet heroism.",
    image: "/images/masks/PhraRak1.jpg",
  },
];

export function FeaturedCharacters() {
  return (
    <section className="py-24 px-6 bg-khon-charcoal">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
            The Ramakien
          </p>
          <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-4 inline-block">
            Meet the Characters
          </h2>
          <p className="text-base md:text-lg text-khon-ivory/40 max-w-2xl mx-auto">
            Five legendary figures from Thailand&apos;s national epic. Each mask
            captures a timeless virtue that resonates with collectors worldwide.
          </p>
        </div>

        {/* Character Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {characters.map((character) => (
            <Link
              key={character.slug}
              href={`/collections/${character.slug}`}
              className="group"
            >
              <div
                className="relative rounded shadow-lg shadow-black/30 overflow-hidden bg-khon-dark-surface border border-khon-gold/10 gold-border-glow hover:border-khon-gold/40 hover:scale-105 transition-all duration-300 h-full"
              >
                {/* Character Image */}
                <div className="aspect-square relative overflow-hidden bg-khon-dark">
                  <Image
                    src={character.image}
                    alt={`${character.name} Khon mask`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  />
                  {/* Gold shimmer overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-khon-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <Badge variant="character" className="mb-3">
                    {character.trait.split(" & ")[0]}
                  </Badge>
                  <h3 className="text-lg font-bold text-khon-ivory mb-0.5 group-hover:text-khon-gold transition-colors">
                    {character.name}
                  </h3>
                  <p className="text-sm text-khon-gold/60 font-[family-name:var(--font-sarabun)] mb-3">
                    {character.nameTh}
                  </p>
                  <p className="text-xs text-khon-ivory/40 leading-relaxed">
                    {character.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/collections"
            className="inline-flex items-center text-sm font-medium text-khon-gold hover:text-khon-gold-bright transition-colors group"
          >
            View All Collections
            <span className="ml-2 group-hover:translate-x-1 transition-transform">
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
