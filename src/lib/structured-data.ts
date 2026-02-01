import type { Product } from "@/lib/products";

const BASE_URL = process.env.NEXTAUTH_URL ?? "https://khonmasks.com";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Khon Masks",
    url: BASE_URL,
    description:
      "Handcrafted traditional Thai Khon masks. Each piece honors the Ramakien epic with authentic artistry, gold leaf detail, and centuries of cultural heritage.",
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@khonmasks.com",
      contactType: "customer service",
    },
  };
}

export function getProductSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.nameEn} (${product.nameTh}) Khon Mask`,
    description: product.descriptionEn,
    image: product.images.map((img) => `${BASE_URL}${img}`),
    url: `${BASE_URL}/products/${product.slug}`,
    brand: {
      "@type": "Brand",
      name: "Khon Masks",
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${BASE_URL}/products/${product.slug}`,
    },
    material: product.specifications.materials,
    weight: {
      "@type": "QuantitativeValue",
      value: parseFloat(product.specifications.weight),
      unitCode: "KGM",
    },
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Khon Masks",
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
