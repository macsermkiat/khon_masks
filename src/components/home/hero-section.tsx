import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui";
import { heroBgPath } from "@/lib/character-backgrounds";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[90vh]">
      {/* Watercolor background */}
      <div className="absolute inset-0">
        <Image
          src={heroBgPath}
          alt=""
          fill
          className="object-cover opacity-30"
          priority
          sizes="100vw"
        />
        {/* Deep black overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(5,5,5,0.85) 0%, rgba(10,10,10,0.70) 40%, rgba(5,5,5,0.90) 100%)",
          }}
        />
      </div>

      {/* Gold radial glow behind title */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 600px 400px at 50% 45%, rgba(212,175,55,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Sparkle particles overlay */}
      <div className="sparkle-bg absolute inset-0 pointer-events-none" />

      {/* Subtle gold dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, #D4AF37 1px, transparent 1px), radial-gradient(circle at 75% 75%, #D4AF37 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 text-center">
        {/* Decorative gold line with glow */}
        <div className="w-16 h-px bg-khon-gold/50 mb-8 gold-glow" />

        <p className="text-sm md:text-base uppercase tracking-[0.3em] text-khon-gold/80 mb-6 font-medium">
          Traditional Thai Artistry
        </p>

        <h1 className="shimmer-text text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-[1.1]">
          Khon Masks
        </h1>

        <p className="text-xl md:text-2xl lg:text-3xl text-khon-gold/70 max-w-3xl mb-4 leading-relaxed font-light">
          Where Ancient Artistry Meets Timeless Elegance
        </p>

        <p className="text-base md:text-lg text-khon-ivory/50 max-w-xl mb-10 leading-relaxed">
          Discover handcrafted masks from the Ramakien epic — each piece a
          bridge between centuries of heritage and modern artful living.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/collections">
            <Button size="lg" variant="primary">
              Discover Your Character
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline">
              The Art of Khon
            </Button>
          </Link>
        </div>

        {/* Decorative gold line with glow */}
        <div className="w-16 h-px bg-khon-gold/50 mt-16 gold-glow" />
      </div>
    </section>
  );
}
