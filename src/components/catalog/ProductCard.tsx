import { Car } from "lucide-react";
import Link from "next/link";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { SafeImage } from "@/components/ui/SafeImage";
import { StockBadge } from "@/components/catalog/StockBadge";
import { getProductCategoryLabel, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { compatibilitySummary } from "@/lib/catalog";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/10">
      <SafeImage
        src={product.image}
        alt={product.name}
        sizes="(min-width: 1280px) 280px, (min-width: 640px) 33vw, 50vw"
        wrapperClassName="aspect-square"
        className="transition-transform duration-500 group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold tracking-wider text-muted uppercase">{product.brand}</p>
          <StockBadge stock={product.stock} short />
        </div>
        <h3 className="mt-2 text-[0.95rem] leading-snug font-extrabold sm:text-base">
          <Link href={`/catalog/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-muted">{getProductCategoryLabel(product.category)}</p>
        <p className="mt-3 flex items-start gap-1.5 text-sm text-muted">
          <Car className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{compatibilitySummary(product)}</span>
        </p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-xl font-extrabold">{formatPrice(product.price)}</p>
            {product.oldPrice ? <p className="text-sm text-muted line-through">{formatPrice(product.oldPrice)}</p> : null}
          </div>
          <div className="relative z-10">
            <AddToCartButton slug={product.slug} productName={product.name} compact />
          </div>
        </div>
      </div>
    </article>
  );
}
