import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHeader } from "@/components/ui/PageHeader";
import { productCategories, type ProductCategoryId } from "@/data/products";

export const metadata: Metadata = {
  title: "Каталог автозапчастей и расходников",
  description:
    "Автозапчасти и расходники с подбором по марке и модели автомобиля: масла, фильтры, тормозные колодки, аккумуляторы, шины. Установка в автосервисе MOTORLAB.",
  alternates: { canonical: "/catalog" },
};

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initial: ProductCategoryId | "all" = productCategories.find((c) => c.id === category)?.id ?? "all";

  return (
    <>
      <PageHeader
        title="Автозапчасти и расходники"
        lead="Подберём детали по марке и модели вашего автомобиля и установим на нашем сервисе. Добавьте товары в заявку — менеджер подтвердит наличие и цену."
        crumbs={[{ label: "Каталог" }]}
      />
      <section className="container-page mt-10" aria-label="Каталог товаров">
        <CatalogExplorer key={initial} initialCategory={initial} />
      </section>
      <CtaBanner
        title="Нужна помощь с подбором?"
        text="Назовите марку, модель и год — или VIN-код. Мы подберём оригинальные запчасти и аналоги и подскажем, что действительно нужно менять."
      />
    </>
  );
}
