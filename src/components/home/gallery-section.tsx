import Image from "next/image";

const galleryItems = [
  { id: 1, src: "/images/masks/PhraRam1.jpg", alt: "Phra Ram Khon mask", aspect: "aspect-square", span: "" },
  { id: 2, src: "/images/masks/Hanuman1.jpg", alt: "Hanuman Khon mask", aspect: "aspect-[4/5]", span: "row-span-2" },
  { id: 3, src: "/images/masks/Sida3.jpg", alt: "Sida Khon mask", aspect: "aspect-square", span: "" },
  { id: 4, src: "/images/masks/Todsakanth1.jpg", alt: "Tosakanth Khon mask", aspect: "aspect-[5/4]", span: "col-span-2" },
  { id: 5, src: "/images/masks/PhraRak2.jpg", alt: "Phra Rak Khon mask", aspect: "aspect-square", span: "" },
  { id: 6, src: "/images/masks/Hanuman3.jpg", alt: "Hanuman Khon mask detail", aspect: "aspect-square", span: "" },
];

export function GallerySection() {
  return (
    <section className="py-24 px-6 bg-khon-black sparkle-bg relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-khon-gold mb-4 font-medium">
            Community
          </p>
          <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-4 inline-block">
            Collector&apos;s Gallery
          </h2>
          <p className="text-base md:text-lg text-khon-ivory/40 max-w-2xl mx-auto">
            See how collectors around the world display and honor these
            masterworks in their homes and spaces.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`${item.span} rounded overflow-hidden shadow-lg shadow-black/30 border border-khon-gold/10 gold-border-glow group cursor-pointer`}
            >
              <div
                className={`${item.aspect} relative hover:scale-105 transition-transform duration-300 bg-khon-dark`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                {/* Gold-tinted hover overlay */}
                <div className="absolute inset-0 bg-khon-black/0 group-hover:bg-khon-gold/10 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-khon-gold opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                    View
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social CTA */}
        <div className="text-center mt-10">
          <p className="text-sm text-khon-ivory/30">
            Share your collection with{" "}
            <span className="text-khon-gold font-medium">#KhonMasks</span>
          </p>
        </div>
      </div>
    </section>
  );
}
