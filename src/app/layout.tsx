import type { Metadata } from "next";
import { Playfair_Display, Inter, Sarabun } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartProvider } from "@/lib/cart-context";
import { AuthProvider } from "@/lib/auth-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { getOrganizationSchema, getWebsiteSchema } from "@/lib/structured-data";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const BASE_URL = process.env.NEXTAUTH_URL ?? "https://khonmasks.com";

export const metadata: Metadata = {
  title: {
    default: "Khon Masks — Where Ancient Artistry Meets Timeless Elegance",
    template: "%s | Khon Masks",
  },
  description:
    "Discover handcrafted traditional Thai Khon masks. Each piece honors the Ramakien epic with authentic artistry, gold leaf detail, and centuries of cultural heritage.",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    type: "website",
    siteName: "Khon Masks",
    title: "Khon Masks — Where Ancient Artistry Meets Timeless Elegance",
    description:
      "Discover handcrafted traditional Thai Khon masks. Each piece honors the Ramakien epic with authentic artistry, gold leaf detail, and centuries of cultural heritage.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khon Masks — Where Ancient Artistry Meets Timeless Elegance",
    description:
      "Handcrafted traditional Thai Khon masks from the Ramakien epic.",
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebsiteSchema()),
          }}
        />
      </head>
      <body
        className={`${playfairDisplay.variable} ${inter.variable} ${sarabun.variable} antialiased`}
      >
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <Header />
              <div className="min-h-screen">{children}</div>
              <Footer />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
