"use client";

import { CalendarCheck, Clock, Search, SearchX, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { SafeImage } from "@/components/ui/SafeImage";
import { articleCategories, articles, formatArticleDate, type Article, type ArticleCategory } from "@/data/articles";
import { plural } from "@/lib/format";

export function BlogExplorer() {
  const [category, setCategory] = useState<ArticleCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  // Последняя открытая статья остаётся в DOM на время закрытия диалога
  const [lastArticle, setLastArticle] = useState<Article | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "all" && a.category !== category) return false;
      if (!q) return true;
      return `${a.title} ${a.excerpt}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  const open = (a: Article) => {
    setLastArticle(a);
    setActiveSlug(a.slug);
  };
  const close = () => setActiveSlug(null);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Категории статей" className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            Все статьи
          </button>
          {articleCategories.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="blog-search" className="sr-only">
            Поиск по статьям
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по статьям"
            className="field-input pl-11"
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" role="status" aria-live="polite">
        Найдено: {filtered.length} {plural(filtered.length, ["статья", "статьи", "статей"])}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <li key={a.slug}>
              <article className="card group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-xl hover:shadow-ink/10">
                <SafeImage
                  src={a.image}
                  alt={`Иллюстрация к статье «${a.title}»`}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  wrapperClassName="aspect-[3/2]"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    <span className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-extrabold text-ink">{a.category}</span>
                    <time dateTime={a.date}>{formatArticleDate(a.date)}</time>
                  </p>
                  <h2 className="mt-3 text-xl font-extrabold leading-snug">
                    <button
                      type="button"
                      onClick={() => open(a)}
                      aria-haspopup="dialog"
                      className="text-left after:absolute after:inset-0 after:content-['']"
                    >
                      {a.title}
                    </button>
                  </h2>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{a.excerpt}</p>
                  <p className="mt-4 flex items-center gap-1.5 text-sm font-bold text-accent-text">
                    <Clock className="size-4" aria-hidden="true" />
                    {a.readMinutes} мин чтения · Читать статью
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-4 flex flex-col items-center px-6 py-16 text-center">
          <SearchX className="size-12 text-muted" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-extrabold">Статьи не найдены</h2>
          <p className="mt-2 max-w-md text-muted">Попробуйте изменить запрос или выбрать другую категорию.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="btn btn-dark mt-6"
          >
            <X className="size-5" aria-hidden="true" />
            Сбросить фильтры
          </button>
        </div>
      )}

      <Dialog open={activeSlug !== null} onClose={close} label={lastArticle ? `Статья: ${lastArticle.title}` : "Статья"}>
        {lastArticle ? (
          <div className="overflow-y-auto">
            <SafeImage src={lastArticle.image} alt="" sizes="768px" wrapperClassName="aspect-[16/7] w-full" />
            <article className="p-6 sm:p-10">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                <span className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-extrabold text-ink">{lastArticle.category}</span>
                <time dateTime={lastArticle.date}>{formatArticleDate(lastArticle.date)}</time>
                <span>{lastArticle.readMinutes} мин чтения</span>
              </p>
              <h2 className="h-display mt-4 text-2xl sm:text-3xl">{lastArticle.title}</h2>
              <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
                {lastArticle.body.map((block, i) =>
                  block.startsWith("## ") ? (
                    <h3 key={i} className="pt-3 text-xl font-extrabold">
                      {block.slice(3)}
                    </h3>
                  ) : (
                    <p key={i}>{block}</p>
                  ),
                )}
              </div>
              <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
                <Link href="/booking" className="btn btn-primary">
                  <CalendarCheck className="size-5" aria-hidden="true" />
                  Записаться на диагностику
                </Link>
                <button type="button" onClick={close} className="btn btn-outline">
                  Закрыть статью
                </button>
              </div>
            </article>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
