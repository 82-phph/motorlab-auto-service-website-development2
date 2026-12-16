export interface CartLine {
  slug: string;
  qty: number;
}

const STORAGE_KEY = "motorlab-cart-v1";
const EMPTY: CartLine[] = [];

let cache: { raw: string | null; items: CartLine[] } = { raw: null, items: EMPTY };
const listeners = new Set<() => void>();

function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    const lines: CartLine[] = [];
    for (const entry of data) {
      if (typeof entry !== "object" || entry === null) continue;
      const { slug, qty } = entry as { slug?: unknown; qty?: unknown };
      if (typeof slug === "string" && typeof qty === "number" && Number.isInteger(qty) && qty > 0) {
        lines.push({ slug, qty: Math.min(qty, 99) });
      }
    }
    return lines;
  } catch {
    return EMPTY;
  }
}

export function getCartSnapshot(): CartLine[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cache.items;
  }
  if (raw !== cache.raw) cache = { raw, items: parse(raw) };
  return cache.items;
}

export function getServerCartSnapshot(): CartLine[] {
  return EMPTY;
}

export function subscribeCart(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(items: CartLine[]): void {
  const raw = JSON.stringify(items);
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // хранилище недоступно (приватный режим) — корзина живёт до перезагрузки
  }
  cache = { raw, items };
  listeners.forEach((l) => l());
}

export function addToCart(slug: string, qty: number): void {
  const items = getCartSnapshot();
  const existing = items.find((i) => i.slug === slug);
  const next = existing
    ? items.map((i) => (i.slug === slug ? { ...i, qty: Math.min(99, i.qty + qty) } : i))
    : [...items, { slug, qty: Math.min(99, qty) }];
  write(next);
}

export function setCartQty(slug: string, qty: number): void {
  const clamped = Math.max(1, Math.min(99, qty));
  write(getCartSnapshot().map((i) => (i.slug === slug ? { ...i, qty: clamped } : i)));
}

export function removeFromCart(slug: string): void {
  write(getCartSnapshot().filter((i) => i.slug !== slug));
}

export function clearCart(): void {
  write([]);
}
