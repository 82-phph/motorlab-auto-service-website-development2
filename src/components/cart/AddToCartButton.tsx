"use client";

import { Check, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

interface AddToCartButtonProps {
  slug: string;
  productName: string;
  qty?: number;
  compact?: boolean;
  className?: string;
}

export function AddToCartButton({ slug, productName, qty = 1, compact = false, className = "" }: AddToCartButtonProps) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(t);
  }, [added]);

  return (
    <button
      type="button"
      onClick={() => {
        add(slug, qty);
        setAdded(true);
      }}
      aria-label={compact ? `Добавить в заявку: ${productName}` : undefined}
      className={`btn ${added ? "btn-dark" : "btn-primary"} ${compact ? "btn-sm" : ""} ${className}`}
    >
      {added ? <Check className="size-5" aria-hidden="true" /> : <ShoppingCart className="size-5" aria-hidden="true" />}
      <span aria-live="polite">{added ? "Добавлено" : compact ? "В заявку" : "Добавить в заявку"}</span>
    </button>
  );
}
