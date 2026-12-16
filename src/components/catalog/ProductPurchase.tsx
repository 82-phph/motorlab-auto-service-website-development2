"use client";

import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/format";

interface ProductPurchaseProps {
  slug: string;
  name: string;
  price: number;
}

export function ProductPurchase({ slug, name, price }: ProductPurchaseProps) {
  const [qty, setQty] = useState(1);
  const { openCart, count } = useCart();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center rounded-xl border-2 border-ink/15 bg-paper" role="group" aria-label="Количество">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="Уменьшить количество"
            className="grid size-12 place-items-center rounded-l-xl hover:bg-sand disabled:opacity-40"
          >
            <Minus className="size-5" aria-hidden="true" />
          </button>
          <label htmlFor="product-qty" className="sr-only">
            Количество, шт.
          </label>
          <input
            id="product-qty"
            type="number"
            min={1}
            max={99}
            inputMode="numeric"
            value={qty}
            onChange={(e) => {
              const n = Math.floor(Number(e.target.value));
              setQty(Number.isFinite(n) ? Math.min(99, Math.max(1, n)) : 1);
            }}
            className="h-12 w-14 [appearance:textfield] bg-transparent text-center text-lg font-extrabold focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            disabled={qty >= 99}
            aria-label="Увеличить количество"
            className="grid size-12 place-items-center rounded-r-xl hover:bg-sand disabled:opacity-40"
          >
            <Plus className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="text-sm text-muted">
          Итого: <strong className="text-lg text-ink">{formatPrice(price * qty)}</strong>
        </p>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <AddToCartButton slug={slug} productName={name} qty={qty} className="sm:min-w-56" />
        <button type="button" onClick={openCart} className="btn btn-outline">
          <ShoppingBag className="size-5" aria-hidden="true" />
          Открыть заявку{count > 0 ? ` (${count})` : ""}
        </button>
      </div>
    </div>
  );
}
