import { CalendarCheck, Car, ShieldCheck, Truck, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductPurchase } from "@/components/catalog/ProductPurchase";
import { StockBadge } from "@/components/catalog/StockBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteConfig } from "@/config/site";
import { getProduct, getProductCategoryLabel, products } from "@/data/products";
import { getService } from "@/data/services";
import { formatPrice } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Товар не найден" };
  return {
    title: `${product.name} — купить в Москве`,
    description: `${product.short} Цена ${formatPrice(product.price)}. Установка в автосервисе ${siteConfig.name}.`,
    alternates: { canonical: `/catalog/${product.slug}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const service = product.serviceSlug ? getService(product.serviceSlug) : undefined;
  const bookingHref = service ? `/booking?service=${service.slug}&product=${product.slug}` : `/booking?product=${product.slug}`;
  const similar = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: product.brand },
    sku: product.sku,
    description: product.description,
    offers: {
      "@type": "Offer",
      priceCurrency: "RUB",
      price: product.price,
      availability: product.stock === "in-stock" ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <PageHeader
        title={product.name}
        crumbs={[
          { label: "Каталог", href: "/catalog" },
          { label: getProductCategoryLabel(product.category), href: `/catalog?category=${product.category}` },
          { label: product.brand },
        ]}
      />

      <div className="container-page mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <SafeImage
          src={product.image}
          alt={product.name}
          sizes="(min-width: 1024px) 600px, 100vw"
          priority
          wrapperClassName="aspect-square rounded-[1.75rem] border border-line lg:sticky lg:top-32 lg:self-start"
        />

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <StockBadge stock={product.stock} />
            <span className="text-sm text-muted">Артикул: {product.sku}</span>
            <span className="text-sm text-muted">Производитель: {product.brand}</span>
          </div>

          <p className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="h-display text-4xl">{formatPrice(product.price)}</span>
            {product.oldPrice ? <span className="text-xl text-muted line-through">{formatPrice(product.oldPrice)}</span> : null}
          </p>

          <p className="mt-5 text-lg leading-relaxed">{product.description}</p>

          <div className="mt-8 rounded-[1.5rem] bg-sand p-5 sm:p-6">
            <ProductPurchase slug={product.slug} name={product.name} price={product.price} />
            <p className="mt-4 text-sm text-muted">
              Это запрос, а не оплата: менеджер подтвердит наличие, совместимость и итоговую цену.
            </p>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            <li className="flex items-start gap-2 text-sm">
              <Truck className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
              {product.stock === "in-stock" ? "Выдача в день обращения" : "Поставка за 1–3 дня"}
            </li>
            <li className="flex items-start gap-2 text-sm">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
              Гарантия производителя
            </li>
            <li className="flex items-start gap-2 text-sm">
              <Wrench className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
              Установка в нашем сервисе
            </li>
          </ul>

          {service ? (
            <Link href={bookingHref} className="btn btn-dark mt-6 w-full sm:w-auto">
              <CalendarCheck className="size-5" aria-hidden="true" />
              Записаться на установку: {service.title}
            </Link>
          ) : null}

          <section className="mt-12" aria-labelledby="specs">
            <h2 id="specs" className="h-display text-2xl">
              Характеристики
            </h2>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {product.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-2 gap-4 py-3">
                  <dt className="text-muted">{s.label}</dt>
                  <dd className="font-bold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12" aria-labelledby="compat">
            <h2 id="compat" className="h-display text-2xl">
              Совместимость
            </h2>
            {product.universal ? (
              <p className="mt-5 flex items-center gap-2">
                <Car className="size-5 text-accent-text" aria-hidden="true" />
                Универсальный товар: подходит для всех автомобилей, подбираем по характеристикам.
              </p>
            ) : (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {product.compatibility.map((c) => (
                  <li key={c.make} className="card p-4">
                    <p className="flex items-center gap-2 font-extrabold">
                      <Car className="size-5 text-accent-text" aria-hidden="true" />
                      {c.make}
                    </p>
                    <p className="mt-1 text-sm text-muted">{c.models.join(", ")}</p>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-sm text-muted">
              Точную совместимость уточняем по VIN-коду — укажите его в комментарии к заявке.
            </p>
          </section>
        </div>
      </div>

      {similar.length > 0 ? (
        <section className="container-page mt-20" aria-labelledby="similar">
          <h2 id="similar" className="h-display text-2xl sm:text-3xl">
            Похожие товары
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {similar.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
