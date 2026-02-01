import type { MetadataRoute } from "next";
import { getAllProducts, getCharacterSlug } from "@/lib/products";

const BASE_URL = process.env.NEXTAUTH_URL ?? "https://khonmasks.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const products = getAllProducts();

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${BASE_URL}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const characters = ["PHRA_RAM", "SIDA", "HANUMAN", "TOSAKANTH", "PHRA_RAK"];
  const collectionPages: MetadataRoute.Sitemap = characters.map((char) => ({
    url: `${BASE_URL}/collections/${getCharacterSlug(char)}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/collections`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  return [...staticPages, ...collectionPages, ...productPages];
}
