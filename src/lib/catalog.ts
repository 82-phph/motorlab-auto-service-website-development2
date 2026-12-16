import type { Product } from "@/data/products";

/** Краткое описание совместимости для карточки товара */
export function compatibilitySummary(product: Product): string {
  if (product.universal) return "Подходит для всех автомобилей";
  const makes = product.compatibility.map((c) => c.make);
  if (makes.length <= 3) return makes.join(", ");
  return `${makes.slice(0, 3).join(", ")} и ещё ${makes.length - 3}`;
}
