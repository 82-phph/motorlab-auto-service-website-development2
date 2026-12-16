import { Clock, Phone, ShieldCheck, Wallet } from "lucide-react";
import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { getSiteNow } from "@/lib/request-schema";

export const metadata: Metadata = {
  title: "Онлайн-запись в автосервис",
  description:
    "Запишитесь на диагностику, ТО или ремонт в автосервис MOTORLAB онлайн: выберите услугу, дату и время. Подтвердим запись в течение 15 минут в рабочие часы.",
  alternates: { canonical: "/booking" },
};

export const dynamic = "force-dynamic";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; product?: string; qty?: string }>;
}) {
  const { service, product, qty } = await searchParams;
  const parsedQty = Math.floor(Number(qty));
  const initialQty = Number.isFinite(parsedQty) && parsedQty >= 1 && parsedQty <= 99 ? parsedQty : 1;
  const formKey = `${service ?? ""}|${product ?? ""}|${initialQty}`;

  return (
    <>
      <PageHeader
        title="Онлайн-запись"
        lead="Заполните форму — администратор подтвердит время в течение 15 минут в рабочие часы. Оплата только после выполнения работ."
        crumbs={[{ label: "Запись" }]}
      />
      <div className="container-page mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <BookingForm key={formKey} initialService={service} initialProduct={product} initialQty={initialQty} today={getSiteNow().date} />

        <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start" aria-label="Информация о записи">
          <div className="on-dark rounded-[1.75rem] bg-ink p-6 text-white">
            <h2 className="text-lg font-extrabold">Что будет дальше</h2>
            <ol className="mt-4 space-y-4 text-white/80">
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-extrabold text-ink">1</span>
                Мы получим заявку и проверим свободный пост.
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-extrabold text-ink">2</span>
                Администратор позвонит и подтвердит время.
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-extrabold text-ink">3</span>
                Вы приезжаете, мастер проводит осмотр и согласует смету.
              </li>
            </ol>
          </div>

          <ul className="card space-y-4 p-6">
            <li className="flex gap-3">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
              <span>Гарантия до 12 месяцев на выполненные работы</span>
            </li>
            <li className="flex gap-3">
              <Wallet className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
              <span>Цена фиксируется до начала ремонта</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
              <span>
                Пн–Пт {siteConfig.hours[0].open}–{siteConfig.hours[0].close}, Сб {siteConfig.hours[1].open}–
                {siteConfig.hours[1].close}, Вс {siteConfig.hours[2].open}–{siteConfig.hours[2].close}
              </span>
            </li>
          </ul>

          <a href={siteConfig.phone.href} className="btn btn-outline w-full">
            <Phone className="size-5" aria-hidden="true" />
            Позвонить: {siteConfig.phone.display}
          </a>
        </aside>
      </div>
    </>
  );
}
