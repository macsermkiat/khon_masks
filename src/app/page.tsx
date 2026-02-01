import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturedCharacters } from "@/components/home/featured-characters";

const ShopByValues = dynamic(
  () =>
    import("@/components/home/shop-by-values").then((mod) => mod.ShopByValues),
  { loading: () => <div className="py-24" /> }
);

const AboutKhon = dynamic(
  () => import("@/components/home/about-khon").then((mod) => mod.AboutKhon),
  { loading: () => <div className="py-24 bg-khon-charcoal" /> }
);

const GallerySection = dynamic(
  () =>
    import("@/components/home/gallery-section").then(
      (mod) => mod.GallerySection
    ),
  { loading: () => <div className="py-24" /> }
);

const NewsletterSection = dynamic(
  () =>
    import("@/components/home/newsletter-section").then(
      (mod) => mod.NewsletterSection
    ),
  { loading: () => <div className="py-24 bg-khon-charcoal" /> }
);

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedCharacters />
      <ShopByValues />
      <AboutKhon />
      <GallerySection />
      <NewsletterSection />
    </main>
  );
}
