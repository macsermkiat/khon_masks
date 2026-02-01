import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui";

export function AboutKhon() {
  return (
    <section className="py-24 px-6 bg-khon-charcoal">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/5] rounded shadow-lg shadow-black/30 overflow-hidden relative bg-khon-dark border border-khon-gold/10">
              <Image
                src="/images/masks/Sida2.jpg"
                alt="Traditional Khon mask craftsmanship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating gold accent with glow */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-khon-gold/10 rounded hidden lg:block gold-glow" />
          </div>

          {/* Content Side */}
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
              Heritage & Craft
            </p>
            <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-6 leading-tight inline-block">
              The Art of Khon
            </h2>

            <div className="space-y-4 text-base text-khon-ivory/50 leading-relaxed">
              <p>
                Khon (โขน) is Thailand&apos;s most revered classical masked dance
                drama, inscribed by UNESCO as an Intangible Cultural Heritage of
                Humanity. For centuries, these elaborate performances have brought
                the Ramakien epic to life in the royal court and beyond.
              </p>
              <p>
                Each mask is a masterwork of traditional craftsmanship — sculpted
                from papier-mâché, adorned with gold leaf, and painted by hand
                using techniques passed down through generations of artisans.
              </p>
              <p>
                Our collection honors this living tradition. Every piece carries
                the spirit of its character and the skill of its maker, offering
                collectors a tangible connection to one of Southeast Asia&apos;s
                greatest artistic traditions.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/about">
                <Button variant="primary">
                  Learn More About Khon
                </Button>
              </Link>
            </div>

            {/* Stats with shimmer on numbers */}
            <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-khon-gold/10">
              <div>
                <p className="shimmer-text text-3xl font-bold inline-block">500+</p>
                <p className="text-xs text-khon-ivory/30 mt-1">
                  Years of tradition
                </p>
              </div>
              <div>
                <p className="shimmer-text text-3xl font-bold inline-block">UNESCO</p>
                <p className="text-xs text-khon-ivory/30 mt-1">
                  Cultural Heritage
                </p>
              </div>
              <div>
                <p className="shimmer-text text-3xl font-bold inline-block">100%</p>
                <p className="text-xs text-khon-ivory/30 mt-1">
                  Handcrafted
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
