"use client";

import { RotateCcw, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  carCatalog,
  getProductCategoryLabel,
  isCompatible,
  productBrands,
  productCategories,
  products,
  type ProductCategoryId,
} from "@/data/products";
import { formatPrice, plural } from "@/lib/format";

type SortKey = "popular" | "price-asc" | "price-desc";

interface FiltersState {
  query: string;
  category: ProductCategoryId | "all";
  brands: string[];
  minPrice: string;
  maxPrice: string;
  inStockOnly: boolean;
  make: string;
  model: string;
  sort: SortKey;
}

const initialFilters: FiltersState = {
  query: "",
  category: "all",
  brands: [],
  minPrice: "",
  maxPrice: "",
  inStockOnly: false,
  make: "",
  model: "",
  sort: "popular",
};

const sortLabels: Record<SortKey, string> = {
  popular: "По популярности",
  "price-asc": "Сначала дешевле",
  "price-desc": "Сначала дороже",
};

function toNumber(value: string): number | null {
  if (value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function CatalogExplorer({ initialCategory }: { initialCategory: ProductCategoryId | "all" }) {
  const [f, setF] = useState<FiltersState>({ ...initialFilters, category: initialCategory });
  const [panelOpen, setPanelOpen] = useState(false);

  const update = <K extends keyof FiltersState>(key: K, value: FiltersState[K]) => setF((prev) => ({ ...prev, [key]: value }));

  const min = toNumber(f.minPrice);
  const max = toNumber(f.maxPrice);

  const results = useMemo(() => {
    const q = f.query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (q && !`${p.name} ${p.brand} ${p.sku}`.toLowerCase().includes(q)) return false;
      if (f.category !== "all" && p.category !== f.category) return false;
      if (f.brands.length > 0 && !f.brands.includes(p.brand)) return false;
      if (min !== null && p.price < min) return false;
      if (max !== null && p.price > max) return false;
      if (f.inStockOnly && p.stock !== "in-stock") return false;
      if (!isCompatible(p, f.make, f.model)) return false;
      return true;
    });
    const sorted = [...list];
    if (f.sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (f.sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else sorted.sort((a, b) => b.popularity - a.popularity);
    return sorted;
  }, [f, min, max]);

  const models = carCatalog.find((c) => c.make === f.make)?.models ?? [];

  const activeChips: { key: string; label: string; remove: () => void }[] = [];
  if (f.query.trim()) activeChips.push({ key: "query", label: `Поиск: «${f.query.trim()}»`, remove: () => update("query", "") });
  if (f.category !== "all")
    activeChips.push({ key: "category", label: getProductCategoryLabel(f.category), remove: () => update("category", "all") });
  f.brands.forEach((b) =>
    activeChips.push({ key: `brand-${b}`, label: b, remove: () => update("brands", f.brands.filter((x) => x !== b)) }),
  );
  if (min !== null || max !== null) {
    const label =
      min !== null && max !== null
        ? `Цена: ${formatPrice(min)} – ${formatPrice(max)}`
        : min !== null
          ? `Цена от ${formatPrice(min)}`
          : `Цена до ${formatPrice(max ?? 0)}`;
    activeChips.push({ key: "price", label, remove: () => setF((p) => ({ ...p, minPrice: "", maxPrice: "" })) });
  }
  if (f.inStockOnly) activeChips.push({ key: "stock", label: "Только в наличии", remove: () => update("inStockOnly", false) });
  if (f.make)
    activeChips.push({
      key: "car",
      label: f.model ? `${f.make} ${f.model}` : f.make,
      remove: () => setF((p) => ({ ...p, make: "", model: "" })),
    });

  const hasFilters = activeChips.length > 0;
  const reset = () => setF({ ...initialFilters });

  const priceInvalid = min !== null && max !== null && min > max;

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          aria-expanded={panelOpen}
          aria-controls="catalog-filters"
          className="btn btn-outline w-full"
        >
          <SlidersHorizontal className="size-5" aria-hidden="true" />
          Фильтры{hasFilters ? ` (${activeChips.length})` : ""}
        </button>
      </div>

      <aside
        id="catalog-filters"
        aria-label="Фильтры каталога"
        className={`${panelOpen ? "block" : "hidden"} card self-start p-5 lg:sticky lg:top-32 lg:block`}
      >
        <div className="space-y-6">
          <div>
            <label htmlFor="catalog-search" className="mb-1.5 block text-sm font-extrabold">
              Поиск по названию
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="catalog-search"
                type="search"
                value={f.query}
                onChange={(e) => update("query", e.target.value)}
                placeholder="Масло, колодки, фильтр…"
                className="field-input pl-11"
              />
            </div>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-extrabold">Категория</legend>
            <div className="space-y-1">
              {[{ id: "all" as const, label: "Все товары" }, ...productCategories].map((c) => {
                const count = c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length;
                return (
                  <label key={c.id} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-sand">
                    <input
                      type="radio"
                      name="category"
                      checked={f.category === c.id}
                      onChange={() => update("category", c.id)}
                      className="size-4 accent-accent"
                    />
                    <span className="flex-1 text-[0.95rem]">{c.label}</span>
                    <span className="text-xs text-muted">{count}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-extrabold">Производитель</legend>
            <div className="grid max-h-56 gap-0.5 overflow-y-auto pr-1">
              {productBrands.map((b) => (
                <label key={b} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-sand">
                  <input
                    type="checkbox"
                    checked={f.brands.includes(b)}
                    onChange={(e) => update("brands", e.target.checked ? [...f.brands, b] : f.brands.filter((x) => x !== b))}
                    className="size-4 accent-accent"
                  />
                  <span className="text-[0.95rem]">{b}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-extrabold">Цена, ₽</legend>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="price-min" className="sr-only">
                  Цена от
                </label>
                <input
                  id="price-min"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder="от"
                  value={f.minPrice}
                  onChange={(e) => update("minPrice", e.target.value)}
                  className="field-input"
                />
              </div>
              <div>
                <label htmlFor="price-max" className="sr-only">
                  Цена до
                </label>
                <input
                  id="price-max"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder="до"
                  value={f.maxPrice}
                  onChange={(e) => update("maxPrice", e.target.value)}
                  className="field-input"
                />
              </div>
            </div>
            {priceInvalid ? (
              <p role="alert" className="mt-1.5 text-sm font-semibold text-[#b3261e]">
                Минимальная цена больше максимальной.
              </p>
            ) : null}
          </fieldset>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-sand">
            <input
              type="checkbox"
              checked={f.inStockOnly}
              onChange={(e) => update("inStockOnly", e.target.checked)}
              className="size-4 accent-accent"
            />
            <span className="text-[0.95rem] font-bold">Только в наличии</span>
          </label>

          <fieldset>
            <legend className="mb-2 text-sm font-extrabold">Ваш автомобиль</legend>
            <div className="grid gap-2">
              <div>
                <label htmlFor="car-make" className="sr-only">
                  Марка автомобиля
                </label>
                <select
                  id="car-make"
                  value={f.make}
                  onChange={(e) => setF((p) => ({ ...p, make: e.target.value, model: "" }))}
                  className="field-input"
                >
                  <option value="">Любая марка</option>
                  {carCatalog.map((c) => (
                    <option key={c.make} value={c.make}>
                      {c.make}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="car-model" className="sr-only">
                  Модель автомобиля
                </label>
                <select
                  id="car-model"
                  value={f.model}
                  onChange={(e) => update("model", e.target.value)}
                  disabled={!f.make}
                  className="field-input disabled:opacity-60"
                >
                  <option value="">{f.make ? "Любая модель" : "Сначала выберите марку"}</option>
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          <button type="button" onClick={reset} disabled={!hasFilters} className="btn btn-outline btn-sm w-full">
            <RotateCcw className="size-4" aria-hidden="true" />
            Сбросить фильтры
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-bold" role="status" aria-live="polite">
            Найдено: {results.length} {plural(results.length, ["товар", "товара", "товаров"])}
          </p>
          <div className="flex items-center gap-2">
            <label htmlFor="catalog-sort" className="text-sm font-bold whitespace-nowrap">
              Сортировка
            </label>
            <select
              id="catalog-sort"
              value={f.sort}
              onChange={(e) => update("sort", e.target.value as SortKey)}
              className="field-input min-h-11 py-2"
            >
              {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {sortLabels[k]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasFilters ? (
          <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Активные фильтры">
            {activeChips.map((chip) => (
              <li key={chip.key}>
                <button
                  type="button"
                  onClick={chip.remove}
                  aria-label={`Убрать фильтр: ${chip.label}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 py-1 text-sm font-bold text-white hover:bg-graphite-2"
                >
                  {chip.label}
                  <X className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={reset} className="px-2 py-1 text-sm font-extrabold text-accent-text underline underline-offset-4">
                Сбросить всё
              </button>
            </li>
          </ul>
        ) : null}

        {results.length > 0 ? (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
            {results.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="card mt-6 flex flex-col items-center px-6 py-16 text-center">
            <SearchX className="size-12 text-muted" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-extrabold">По вашему запросу ничего не найдено</h2>
            <p className="mt-2 max-w-md text-muted">
              Измените фильтры или сбросьте их. Если нужной детали нет в каталоге — оставьте заявку, мы подберём её под заказ.
            </p>
            <button type="button" onClick={reset} className="btn btn-dark mt-6">
              <RotateCcw className="size-5" aria-hidden="true" />
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
