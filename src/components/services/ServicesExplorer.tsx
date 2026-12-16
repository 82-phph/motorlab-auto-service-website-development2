"use client";

import { Search, SearchX, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { serviceCategories, services, type ServiceCategoryId } from "@/data/services";
import { plural } from "@/lib/format";

export function ServicesExplorer({ initialCategory }: { initialCategory: ServiceCategoryId | "all" }) {
  const [category, setCategory] = useState<ServiceCategoryId | "all">(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (!q) return true;
      return `${s.title} ${s.short} ${s.symptoms.join(" ")}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  const reset = () => {
    setCategory("all");
    setQuery("");
  };

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Категории услуг" className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            Все услуги
          </button>
          {serviceCategories.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="service-search" className="sr-only">
            Поиск по услугам
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например: тормоза, масло…"
            className="field-input pl-11"
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" role="status" aria-live="polite">
        Найдено: {filtered.length} {plural(filtered.length, ["услуга", "услуги", "услуг"])}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-4 flex flex-col items-center px-6 py-16 text-center">
          <SearchX className="size-12 text-muted" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-extrabold">Ничего не найдено</h2>
          <p className="mt-2 max-w-md text-muted">
            Попробуйте изменить запрос или выбрать другую категорию. Если не нашли нужную работу — позвоните, мы подскажем.
          </p>
          <button type="button" onClick={reset} className="btn btn-dark mt-6">
            <X className="size-5" aria-hidden="true" />
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  );
}
