import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { characters, craftsmanshipSteps } from "@/lib/characters-data";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Khon Masks & the Ramakien",
  description:
    "Learn about the art of Khon, Thailand's UNESCO-recognized classical masked dance drama, the Ramakien epic, and the master craftsmanship behind each handmade mask.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-6 text-center overflow-hidden bg-khon-charcoal">
        <div className="absolute inset-0 bg-gradient-to-b from-khon-dark/60 to-khon-charcoal" />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
            Heritage & Tradition
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-khon-ivory mb-6 leading-tight">
            The Art of Khon
          </h1>
          <p className="text-base md:text-lg text-khon-ivory/50 leading-relaxed">
            A living tradition spanning over five centuries, Khon brings the
            Ramakien epic to life through elaborate masks, graceful dance, and
            timeless storytelling.
          </p>
        </div>
      </section>

      {/* Khon History */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-khon-gold/10 rounded hidden lg:block" />
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
              History
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-6">
              What is Khon?
            </h2>
            <div className="space-y-4 text-base text-khon-ivory/50 leading-relaxed">
              <p>
                Khon (โขน) is Thailand&apos;s most revered classical masked
                dance drama. Originating in the royal courts of the Ayutthaya
                Kingdom over 500 years ago, it combines elaborate costuming,
                intricate choreography, orchestral music, and vocal narration to
                bring the Ramakien epic to life.
              </p>
              <p>
                Historically performed only for the king and royal court, Khon
                was considered a sacred art form. Each performance required
                months of preparation — from crafting the masks and costumes to
                rehearsing the precise movements that convey each character&apos;s
                emotions and story.
              </p>
              <p>
                The masks themselves are central to Khon. Unlike many theatrical
                traditions where actors use facial expressions, Khon performers
                communicate entirely through body movement, with the mask serving
                as both identity and spiritual vessel for the character.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* UNESCO Heritage */}
      <section className="py-20 px-6 bg-khon-charcoal">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
            UNESCO Recognition
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-6">
            Intangible Cultural Heritage of Humanity
          </h2>
          <p className="text-base text-khon-ivory/50 leading-relaxed mb-10 max-w-2xl mx-auto">
            In 2018, UNESCO inscribed Khon masked dance drama as an Intangible
            Cultural Heritage of Humanity, recognizing its profound significance
            to Thai identity and world culture. This honor acknowledges not only
            the art form itself but the generations of artisans, dancers,
            musicians, and storytellers who have preserved it.
          </p>
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div>
              <p className="text-3xl font-bold text-khon-gold">500+</p>
              <p className="text-xs text-khon-ivory/30 mt-1">
                Years of tradition
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-khon-gold">2018</p>
              <p className="text-xs text-khon-ivory/30 mt-1">
                UNESCO Inscription
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-khon-gold">100%</p>
              <p className="text-xs text-khon-ivory/30 mt-1">Handcrafted</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Ramakien Epic */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
              The Epic
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-6">
              The Ramakien
            </h2>
            <p className="text-base text-khon-ivory/50 leading-relaxed max-w-2xl mx-auto">
              Thailand&apos;s national epic, the Ramakien (รามเกียรติ์), is an
              adaptation of the ancient Indian Ramayana. Woven into the fabric of
              Thai culture, it tells the story of the god-king Phra Ram and his
              quest to rescue his beloved Sida from the demon king Tosakanth.
            </p>
          </div>

          <div className="space-y-4 text-base text-khon-ivory/50 leading-relaxed">
            <p>
              The Ramakien is far more than entertainment. It is a moral
              framework, a guide to ethical conduct, and a mirror reflecting the
              complexities of human nature. Its characters embody universal
              values — justice, loyalty, courage, love — and universal
              temptations — power, jealousy, desire.
            </p>
            <p>
              First written down by King Rama I in the late 18th century, the
              Ramakien has been a cornerstone of Thai art, literature, and
              performance for centuries. Its scenes adorn the walls of the Grand
              Palace, its characters appear in temple murals across the country,
              and its stories continue to inspire new generations of artists and
              performers.
            </p>
          </div>
        </div>
      </section>

      {/* Character Guide */}
      <section className="py-20 px-6 bg-khon-charcoal">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
              The Characters
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-4">
              Legendary Figures of the Ramakien
            </h2>
            <p className="text-base text-khon-ivory/50 max-w-2xl mx-auto">
              Each character embodies distinct virtues and human complexities,
              brought to life through the art of the mask.
            </p>
          </div>

          <div className="space-y-16">
            {characters.map((char, index) => (
              <div
                key={char.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div
                  className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="aspect-[3/4] rounded shadow-lg shadow-black/30 overflow-hidden relative bg-khon-dark border border-khon-gold/10 max-w-sm mx-auto">
                    <Image
                      src={char.image}
                      alt={`${char.nameEn} Khon mask`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </div>
                </div>

                <div
                  className={`${index % 2 === 1 ? "lg:order-1 lg:text-right" : ""}`}
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-khon-gold/60 mb-2 font-medium">
                    {char.role}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-khon-ivory mb-1">
                    {char.nameEn}
                  </h3>
                  <p className="text-lg text-khon-gold/50 font-[family-name:var(--font-sarabun)] mb-4">
                    {char.nameTh}
                  </p>
                  <p className="text-sm text-khon-ivory/40 italic mb-4">
                    {char.faceColor}
                  </p>
                  <p className="text-base text-khon-ivory/50 leading-relaxed mb-6">
                    {char.story}
                  </p>
                  <div
                    className={`flex gap-3 flex-wrap ${index % 2 === 1 ? "lg:justify-end" : ""}`}
                  >
                    {char.traits.map((trait) => (
                      <span
                        key={trait}
                        className="px-3 py-1 text-xs font-medium uppercase tracking-wide text-khon-gold border border-khon-gold/20 rounded-sm bg-khon-gold/5"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Link href={`/collections/${char.id}`}>
                      <Button variant="outline" size="sm">
                        View Mask
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Process */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
              Master Craftsmanship
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-4">
              How a Khon Mask is Made
            </h2>
            <p className="text-base text-khon-ivory/50 max-w-2xl mx-auto">
              Each mask requires weeks of painstaking work by skilled artisans,
              following techniques perfected over centuries.
            </p>
          </div>

          <div className="space-y-8">
            {craftsmanshipSteps.map((step) => (
              <div
                key={step.step}
                className="flex gap-6 items-start group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full border border-khon-gold/30 flex items-center justify-center bg-khon-dark-surface group-hover:bg-khon-gold/10 transition-colors">
                  <span className="text-sm font-bold text-khon-gold">
                    {step.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-khon-ivory mb-0.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-khon-gold/40 font-[family-name:var(--font-sarabun)] mb-2">
                    {step.titleTh}
                  </p>
                  <p className="text-sm text-khon-ivory/50 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 px-6 bg-khon-charcoal">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
            Our Mission
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-khon-ivory mb-6">
            Preserving a Living Art
          </h2>
          <div className="space-y-4 text-base text-khon-ivory/50 leading-relaxed">
            <p>
              We believe that the art of Khon mask-making deserves to thrive in
              the modern world. By connecting master artisans with collectors
              worldwide, we help sustain a tradition that might otherwise fade.
            </p>
            <p>
              Every purchase directly supports Thai artisans and their families,
              ensuring that the knowledge and skill required to create these
              extraordinary works of art is passed to the next generation.
            </p>
            <p>
              Our masks are not souvenirs. They are authentic cultural artifacts
              — each one a unique work of art that carries the spirit of its
              character and the soul of its maker.
            </p>
          </div>
          <div className="mt-10">
            <Link href="/collections">
              <Button variant="primary" size="lg">
                Explore the Collection
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
