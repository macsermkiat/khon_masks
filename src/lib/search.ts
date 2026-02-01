import { type Product, getAllProducts, formatCharacterName } from "@/lib/products";

export function searchProducts(query: string): Product[] {
  const trimmed = query.trim().toLowerCase();
  if (trimmed.length === 0) {
    return [];
  }

  const allProducts = getAllProducts();
  const terms = trimmed.split(/\s+/);

  return allProducts.filter((product) => {
    const searchableText = [
      product.nameEn,
      product.nameTh,
      formatCharacterName(product.character),
      product.character.replace(/_/g, " "),
      product.descriptionEn,
      product.descriptionTh,
      ...product.symbolism,
      product.targetAudience,
      product.specifications.materials,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => searchableText.includes(term));
  });
}
