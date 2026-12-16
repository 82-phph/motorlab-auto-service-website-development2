import type { Metadata } from "next";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHeader } from "@/components/ui/PageHeader";
import { serviceCategories, type ServiceCategoryId } from "@/data/services";

export const metadata: Metadata = {
  title: "Услуги автосервиса: диагностика, ТО, ремонт тормозов и подвески",
  description:
    "Каталог услуг автосервиса MOTORLAB: компьютерная диагностика, замена масла, ремонт тормозов, подвески, шиномонтаж, развал-схождение. Цены от и сроки работ.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initial: ServiceCategoryId | "all" = serviceCategories.find((c) => c.id === category)?.id ?? "all";

  return (
    <>
      <PageHeader
        title="Услуги автосервиса"
        lead="Выберите нужную работу, посмотрите ориентировочную цену и срок. Точную стоимость назовём после осмотра — до начала ремонта."
        crumbs={[{ label: "Услуги" }]}
      />
      <section className="container-page mt-12" aria-label="Список услуг">
        <ServicesExplorer key={initial} initialCategory={initial} />
      </section>
      <CtaBanner title="Не нашли нужную услугу?" text="Опишите проблему в заявке или позвоните — мастер подскажет, с чего начать диагностику." />
    </>
  );
}
