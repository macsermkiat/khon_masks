"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, Search, User, LogOut } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useSession, signOut } from "next-auth/react";

const characters = [
  { name: "Phra Ram", href: "/collections/phra-ram" },
  { name: "Sida", href: "/collections/sida" },
  { name: "Hanuman", href: "/collections/hanuman" },
  { name: "Tosakanth", href: "/collections/tosakanth" },
  { name: "Phra Rak", href: "/collections/phra-rak" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 bg-khon-black/95 backdrop-blur-sm border-b border-khon-gold/10 relative">
      {/* Subtle gold shimmer line under header */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-khon-gold/30 to-transparent" />
      <nav className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo with shimmer */}
          <Link href="/" className="flex-shrink-0">
            <span className="shimmer-text font-[family-name:var(--font-playfair-display)] text-2xl font-bold tracking-tight">
              Khon Masks
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {/* Character Dropdown */}
            <div className="relative group">
              <Link
                href="/collections"
                className="text-sm font-medium text-khon-ivory/70 hover:text-khon-gold transition-colors"
              >
                Collections
              </Link>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-khon-dark-surface rounded shadow-lg shadow-black/30 border border-khon-gold/10 py-2 min-w-[160px]">
                  {characters.map((char) => (
                    <Link
                      key={char.name}
                      href={char.href}
                      className="block px-4 py-2 text-sm text-khon-ivory/70 hover:bg-khon-gold/10 hover:text-khon-gold transition-colors"
                    >
                      {char.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="text-sm font-medium text-khon-ivory/70 hover:text-khon-gold transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-khon-ivory/70 hover:text-khon-gold transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              className="hidden sm:block text-xs font-medium text-khon-ivory/50 hover:text-khon-gold transition-colors"
              aria-label="Toggle language"
            >
              EN <span className="text-khon-gold/30">|</span>{" "}
              <span className="font-[family-name:var(--font-sarabun)]">
                ไทย
              </span>
            </button>

            <Link
              href="/search"
              className="text-khon-ivory/50 hover:text-khon-gold transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Auth: User menu */}
            {session?.user ? (
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  href="/account"
                  className="text-sm text-khon-ivory/70 hover:text-khon-gold transition-colors"
                >
                  {session.user.name ?? "Account"}
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-khon-ivory/40 hover:text-khon-gold transition-colors"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="hidden sm:block text-khon-ivory/50 hover:text-khon-gold transition-colors"
                aria-label="Sign in"
              >
                <User className="w-5 h-5" />
              </Link>
            )}

            <Link
              href="/cart"
              className="relative text-khon-ivory/50 hover:text-khon-gold transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-khon-gold text-khon-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-khon-ivory"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-khon-gold/10 pt-4">
            <div className="flex flex-col gap-1">
              <Link
                href="/collections"
                className="px-3 py-2 text-sm font-medium text-khon-ivory/70 hover:bg-khon-gold/10 hover:text-khon-gold rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Collections
              </Link>
              <Link
                href="/about"
                className="px-3 py-2 text-sm font-medium text-khon-ivory/70 hover:bg-khon-gold/10 hover:text-khon-gold rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="px-3 py-2 text-sm font-medium text-khon-ivory/70 hover:bg-khon-gold/10 hover:text-khon-gold rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="mt-2 pt-2 border-t border-khon-gold/10">
                <p className="px-3 py-1 text-xs font-medium text-khon-gold/50 uppercase tracking-wider">
                  Characters
                </p>
                {characters.map((char) => (
                  <Link
                    key={char.name}
                    href={char.href}
                    className="px-3 py-2 text-sm text-khon-ivory/60 hover:bg-khon-gold/10 hover:text-khon-gold rounded transition-colors block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {char.name}
                  </Link>
                ))}
              </div>
              <div className="mt-2 pt-2 border-t border-khon-gold/10">
                {session?.user ? (
                  <>
                    <Link
                      href="/account"
                      className="px-3 py-2 text-sm font-medium text-khon-ivory/70 hover:bg-khon-gold/10 hover:text-khon-gold rounded transition-colors block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      My Account ({session.user.name})
                    </Link>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-khon-ivory/50 hover:bg-khon-gold/10 hover:text-khon-gold rounded transition-colors"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth/login"
                    className="px-3 py-2 text-sm font-medium text-khon-ivory/70 hover:bg-khon-gold/10 hover:text-khon-gold rounded transition-colors block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
