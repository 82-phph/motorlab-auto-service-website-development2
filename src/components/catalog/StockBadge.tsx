import { CheckCircle2, Clock } from "lucide-react";
import { stockLabels, type StockStatus } from "@/data/products";

export function StockBadge({ stock, short = false }: { stock: StockStatus; short?: boolean }) {
  const inStock = stock === "in-stock";
  const label = short ? (inStock ? "В наличии" : "Под заказ") : stockLabels[stock];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold ${
        inStock ? "bg-[#e1f3e8] text-[#14532d]" : "bg-[#fdf0d5] text-[#7a4a00]"
      }`}
    >
      {inStock ? <CheckCircle2 className="size-3.5" aria-hidden="true" /> : <Clock className="size-3.5" aria-hidden="true" />}
      {label}
    </span>
  );
}
