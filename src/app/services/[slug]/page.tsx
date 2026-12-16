import { AlertTriangle, CalendarCheck, CheckCircle2, Clock, Phone, Wallet } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Faq } from "@/components/ui/Faq";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteConfig } from "@/config/site";
import { getService, getServiceCategoryLabel, services } from "@/data/services";
import { formatPrice } from "@/lib/format";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Услуга не найдена" };
  return {
    title: `${service.title} в Москве — цена от ${formatPrice(service.priceFrom)}`,
    description: `${service.short} Стоимость от ${formatPrice(service.priceFrom)}, срок: ${service.duration}. Онлайн-запись в ${siteConfig.name}.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map((r) => getService(r)).filter((s) => s !== undefined);
  const bookingHref = `/booking?service=${service.slug}`;

  return (
    <>
      <PageHeader
        title={service.title}
        lead={service.short}
        crumbs={[{ label: "Услуги", href: "/services" }, { label: service.title }]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={bookingHref} className="btn btn-primary">
            <CalendarCheck className="size-5" aria-hidden="true" />
            Записаться на услугу
          </Link>
          <a href={siteConfig.phone.href} className="btn btn-outline-light">
            <Phone className="size-5" aria-hidden="true" />
            {siteConfig.phone.display}
          </a>
        </div>
      </PageHeader>

      <div className="container-page mt-12 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
        <div className="min-w-0 space-y-14">
          <SafeImage
            src={service.image}
            alt={`${service.title}: мастер за работой`}
            sizes="(min-width: 1024px) 760px, 100vw"
            priority
            wrapperClassName="aspect-[16/9] rounded-[1.75rem]"
          />

          <section aria-labelledby="about-service">
            <h2 id="about-service" className="h-display text-2xl sm:text-3xl">
              Об услуге
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/85">{service.description}</p>
          </section>

          <section aria-labelledby="includes">
            <h2 id="includes" className="h-display text-2xl sm:text-3xl">
              Что входит в услугу
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item} className="card flex gap-3 p-4">
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-ok" aria-hidden="true" />
                  <span className="leading-snug font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="symptoms" className="rounded-[1.75rem] bg-sand p-6 sm:p-8">
            <h2 id="symptoms" className="h-display text-2xl sm:text-3xl">
              Когда услуга может понадобиться
            </h2>
            <ul className="mt-6 space-y-4">
              {service.symptoms.map((item) => (
                <li key={item} className="flex gap-3">
                  <AlertTriangle className="mt-0.5 size-6 shrink-0 text-accent-text" aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="service-faq">
            <h2 id="service-faq" className="h-display mb-6 text-2xl sm:text-3xl">
              Вопросы и ответы
            </h2>
            <Faq items={service.faq} />
          </section>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start" aria-label="Стоимость и запись">
          <div className="on-dark rounded-[1.75rem] bg-ink p-6 text-white sm:p-8">
            <p className="text-sm font-bold tracking-wider text-white/60 uppercase">{getServiceCategoryLabel(service.category)}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
              <Wallet className="size-4" aria-hidden="true" />
              Стоимость работ
            </p>
            <p className="h-display mt-1 text-3xl">от {formatPrice(service.priceFrom)}</p>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
              <Clock className="size-4" aria-hidden="true" />
              Примерная длительность
            </p>
            <p className="mt-1 text-xl font-extrabold">{service.duration}</p>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Итоговую цену называем после осмотра и согласуем до начала работ. Запчасти оплачиваются отдельно.
            </p>
            <Link href={bookingHref} className="btn btn-primary mt-6 w-full">
              <CalendarCheck className="size-5" aria-hidden="true" />
              Записаться
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="container-page mt-20" aria-labelledby="related">
          <h2 id="related" className="h-display text-2xl sm:text-3xl">
            Связанные услуги
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="container-page mt-20" aria-label="Запись на услугу">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-accent p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="h-display text-2xl">Записаться на «{service.title}»</h2>
            <p className="mt-2 text-ink/80">Выберите дату и время — услуга уже подставлена в форму.</p>
          </div>
          <Link href={bookingHref} className="btn btn-dark shrink-0">
            <CalendarCheck className="size-5" aria-hidden="true" />
            Записаться
          </Link>
        </div>
      </section>
    </>
  );
}
