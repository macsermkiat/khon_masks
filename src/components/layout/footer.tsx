import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

const footerLinks = {
  shop: [
    { name: "All Collections", href: "/collections" },
    { name: "Phra Ram", href: "/collections/phra-ram" },
    { name: "Sida", href: "/collections/sida" },
    { name: "Hanuman", href: "/collections/hanuman" },
    { name: "Tosakanth", href: "/collections/tosakanth" },
    { name: "Phra Rak", href: "/collections/phra-rak" },
  ],
  about: [
    { name: "About Khon Masks", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ],
  account: [
    { name: "My Account", href: "/account" },
    { name: "Shopping Cart", href: "/cart" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-khon-charcoal text-khon-ivory border-t border-khon-gold/10 relative">
      {/* Gold line separator with glow at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-khon-gold/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold mb-4">
              Khon Masks
            </h3>
            <p className="text-sm text-khon-ivory/50 leading-relaxed">
              Where Ancient Artistry Meets Timeless Elegance. Handcrafted
              traditional Thai Khon masks honoring the Ramakien epic.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-khon-gold">
              Shop
            </h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-khon-ivory/50 hover:text-khon-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-khon-gold">
              Learn
            </h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-khon-ivory/50 hover:text-khon-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 mt-8 text-khon-gold">
              Account
            </h4>
            <ul className="space-y-2">
              {footerLinks.account.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-khon-ivory/50 hover:text-khon-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-khon-gold">
              Newsletter
            </h4>
            <p className="text-sm text-khon-ivory/50 mb-4">
              Receive updates on new collections and cultural stories.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-khon-gold/10 flex flex-col sm:flex-row justify-between items-center gap-4 relative">
          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-khon-gold/20 to-transparent" />
          <p className="text-xs text-khon-ivory/30">
            &copy; {new Date().getFullYear()} Khon Masks. All rights reserved.
          </p>
          <p className="text-xs text-khon-ivory/30">
            Honoring Thai classical art and the Ramakien tradition
          </p>
        </div>
      </div>
    </footer>
  );
}
