import Link from "next/link";

const values = [
  {
    name: "Leadership",
    description: "For those who lead with integrity and purpose",
    characters: "Phra Ram, Tosakanth",
    href: "/collections?value=leadership",
    symbol: "\u2727",
  },
  {
    name: "Loyalty",
    description: "For those who honor bonds and stand by their word",
    characters: "Hanuman, Phra Rak",
    href: "/collections?value=loyalty",
    symbol: "\u2726",
  },
  {
    name: "Strength",
    description: "For those who find power in resilience and courage",
    characters: "Sida, Hanuman",
    href: "/collections?value=strength",
    symbol: "\u2736",
  },
  {
    name: "Wisdom",
    description: "For those who seek knowledge and spiritual balance",
    characters: "Phra Ram, Sida",
    href: "/collections?value=wisdom",
    symbol: "\u2735",
  },
];

export function ShopByValues() {
  return (
    <section className="py-24 px-6 bg-khon-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
            Find Your Character
          </p>
          <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-4 inline-block">
            Shop by Values
          </h2>
          <p className="text-base md:text-lg text-khon-ivory/40 max-w-2xl mx-auto">
            Each Khon mask embodies timeless virtues from the Ramakien. Discover
            the character that reflects your own values.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((value) => (
            <Link key={value.name} href={value.href} className="group">
              <div
                className="relative rounded shadow-lg shadow-black/30 overflow-hidden bg-khon-dark-surface border border-khon-gold/10 gold-border-glow hover:border-khon-gold/40 p-8 md:p-10 hover:scale-[1.02] transition-all duration-300 h-full"
              >
                <span className="text-4xl mb-4 block text-khon-gold/60 group-hover:text-khon-gold transition-colors">
                  {value.symbol}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-khon-gold mb-2">
                  {value.name}
                </h3>
                <p className="text-base text-khon-ivory/50 mb-4">
                  {value.description}
                </p>
                <p className="text-sm text-khon-ivory/30">
                  Featured:{" "}
                  <span className="text-khon-gold/60 font-medium">
                    {value.characters}
                  </span>
                </p>

                {/* Arrow */}
                <div className="absolute top-8 right-8 text-khon-gold/20 group-hover:text-khon-gold/50 transition-colors">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
