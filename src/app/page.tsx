import { ArrowRight, CalendarCheck, Clock, Phone, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ServiceCard } from "@/components/services/ServiceCard";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Faq } from "@/components/ui/Faq";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { advantages, homeFaq, reviews, stats, workSteps } from "@/data/company";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { photos } from "@/lib/images";
import { formatDate, formatPrice } from "@/lib/format";

const popularServices = services.filter((s) => s.popular);
const featuredService = popularServices[0];
const otherServices = popularServices.slice(1, 5);
const popularProducts = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone.display,
  email: siteConfig.email,
  address: { "@type": "PostalAddress", addressLocality: siteConfig.address.city, streetAddress: siteConfig.address.street, addressCountry: "RU" },
  geo: { "@type": "GeoCoordinates", latitude: siteConfig.address.coordinates.lat, longitude: siteConfig.address.coordinates.lon },
  priceRange: "₽₽",
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Главный экран */}
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute -bottom-40 -left-40 size-[32rem] rounded-full bg-accent/15 blur-3xl" />
        <div className="container-page relative grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-20">
          <div className="animate-fade-up">
            <p className="eyebrow">Автосервис в Москве · {siteConfig.name}</p>
            <h1 className="h-display mt-5 text-[2rem] sm:text-5xl lg:text-[3.4rem]">
              Сначала смета — <span className="text-accent">потом ремонт.</span> Без сюрпризов.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Диагностика, ТО, тормоза, подвеска и шиномонтаж. Согласуем цену до начала работ, пришлём фотоотчёт и дадим
              гарантию до 12 месяцев.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/booking" className="btn btn-primary">
                <CalendarCheck className="size-5" aria-hidden="true" />
                Записаться
              </Link>
              <Link href="/services" className="btn btn-outline-light">
                Услуги
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
            <a href={siteConfig.phone.href} className="mt-8 inline-flex items-center gap-3 group">
              <span className="grid size-12 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-accent group-hover:text-ink">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-white/60">Позвоните — ответим сразу</span>
                <span className="block text-xl font-extrabold">{siteConfig.phone.display}</span>
              </span>
            </a>
          </div>

          <div className="relative animate-fade-up [animation-delay:120ms]">
            <SafeImage
              src={photos.hero}
              alt="Автомобиль с открытым капотом в боксе автосервиса MOTORLAB"
              sizes="(min-width: 1024px) 520px, 100vw"
              priority
              wrapperClassName="aspect-[4/4.2] rounded-[2rem] sm:aspect-[4/3] lg:aspect-[4/4.6]"
            />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-paper p-4 text-ink shadow-xl sm:-left-6">
              <span className="grid size-11 place-items-center rounded-xl bg-accent">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-extrabold">Гарантия до 12 месяцев</span>
                <span className="block text-xs text-muted">на все выполненные работы</span>
              </span>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-ink/85 px-3.5 py-2 text-sm font-bold text-white">
              <Star className="size-4 fill-accent text-accent" aria-hidden="true" />
              {averageRating.toFixed(1).replace(".", ",")} по отзывам клиентов
            </div>
          </div>
        </div>

        <dl className="relative border-t border-white/10 bg-graphite">
          <div className="container-page grid grid-cols-2 gap-y-6 py-7 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-0 lg:first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="h-display block text-2xl text-white sm:text-3xl">{s.value}</span>
                  <span className="mt-1 block text-sm text-white/60">{s.label}</span>
                </dd>
              </div>
            ))}
          </div>
        </dl>
      </section>

      {/* Популярные услуги */}
      <section className="container-page mt-20 lg:mt-28" aria-labelledby="popular-services">
        <SectionHeading
          id="popular-services"
          eyebrow="Услуги"
          title="Что делаем чаще всего"
          lead="От быстрой диагностики до комплексного ТО. Цена «от» — окончательную стоимость называем после осмотра."
          action={
            <Link href="/services" className="btn btn-outline">
              Все услуги
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
          <Link
            href={`/services/${featuredService.slug}`}
            className="on-dark group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white sm:p-8"
          >
            <SafeImage
              src={featuredService.image}
              alt={`${featuredService.title} в автосервисе`}
              sizes="(min-width: 1024px) 600px, 100vw"
              wrapperClassName="absolute inset-0"
              className="transition-transform duration-700 group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/0" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-ink uppercase">
                <ServiceIcon name={featuredService.icon} className="size-4" />
                Популярно
              </span>
              <h3 className="h-display mt-4 text-2xl sm:text-3xl">{featuredService.title}</h3>
              <p className="mt-3 max-w-md text-white/80">{featuredService.short}</p>
              <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 font-extrabold">
                <span>от {formatPrice(featuredService.priceFrom)}</span>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-white/70">
                  <Clock className="size-4" aria-hidden="true" />
                  {featuredService.duration}
                </span>
              </p>
            </div>
          </Link>

          <ul className="grid gap-3">
            {otherServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card group flex items-center gap-4 p-4 transition-colors hover:border-ink sm:p-5"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sand text-ink transition-colors group-hover:bg-accent">
                    <ServiceIcon name={s.icon} className="size-7" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-extrabold leading-snug">{s.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">
                      от {formatPrice(s.priceFrom)} · {s.duration}
                    </span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Преимущества */}
      <section className="on-dark mt-20 bg-graphite py-20 text-white lg:mt-28 lg:py-28" aria-labelledby="advantages-title">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Почему MOTORLAB</p>
            <h2 id="advantages-title" className="h-display mt-4 text-[1.65rem] sm:text-3xl lg:text-4xl">
              Автосервис, которому можно доверять
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Мы не продаём лишнего: показываем неисправность на подъёмнике, объясняем, что срочно, а что подождёт, и
              фиксируем всё в документах.
            </p>
            <Link href="/about" className="btn btn-outline-light mt-8">
              О компании
            </Link>
          </div>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {advantages.map((a, i) => (
              <li key={a.title} className="grid gap-x-6 gap-y-2 py-7 sm:grid-cols-[4rem_1fr]">
                <span className="h-display text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-extrabold">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{a.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Популярные товары */}
      <section className="container-page mt-20 lg:mt-28" aria-labelledby="popular-products">
        <SectionHeading
          id="popular-products"
          eyebrow="Автозапчасти"
          title="Расходники и запчасти в наличии"
          lead="Подберём по VIN или марке автомобиля и установим у нас. Добавляйте товары в заявку — менеджер подтвердит наличие."
          action={
            <Link href="/catalog" className="btn btn-outline">
              Весь каталог
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {popularProducts.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* Этапы работы */}
      <section className="container-page mt-20 lg:mt-28" aria-labelledby="steps-title">
        <SectionHeading id="steps-title" eyebrow="Как мы работаем" title="Пять шагов от записи до гарантии" />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {workSteps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink font-display text-xl font-semibold text-accent">
                  {i + 1}
                </span>
                {i < workSteps.length - 1 ? (
                  <span aria-hidden="true" className="hidden h-0.5 flex-1 bg-line lg:block" />
                ) : null}
              </div>
              <h3 className="mt-5 text-lg font-extrabold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Отзывы */}
      <section className="mt-20 bg-sand py-20 lg:mt-28 lg:py-24" aria-labelledby="reviews-title">
        <div className="container-page">
          <SectionHeading
            id="reviews-title"
            eyebrow="Отзывы"
            title="Что говорят клиенты"
            lead={`Средняя оценка — ${averageRating.toFixed(1).replace(".", ",")} из 5 по ${reviews.length} демонстрационным отзывам.`}
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 6).map((r) => (
              <li key={r.id} className="card flex flex-col p-6">
                <div className="flex gap-0.5" role="img" aria-label={`Оценка ${r.rating} из 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`size-5 ${i < r.rating ? "fill-accent text-accent" : "text-line"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 flex-1 leading-relaxed">«{r.text}»</p>
                <footer className="mt-6 border-t border-line pt-4">
                  <p className="font-extrabold">{r.name}</p>
                  <p className="text-sm text-muted">
                    {r.car} · {r.service}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    <time dateTime={r.date}>{formatDate(r.date)}</time>
                  </p>
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Частые вопросы */}
      <section className="container-page mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20" aria-labelledby="faq-title">
        <div>
          <p className="eyebrow">Вопросы и ответы</p>
          <h2 id="faq-title" className="h-display mt-4 text-[1.65rem] sm:text-3xl lg:text-4xl">
            Частые вопросы
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Не нашли ответ? Позвоните по номеру{" "}
            <a href={siteConfig.phone.href} className="font-extrabold text-ink underline decoration-accent decoration-2 underline-offset-4">
              {siteConfig.phone.display}
            </a>{" "}
            или напишите нам в мессенджер.
          </p>
        </div>
        <Faq items={homeFaq} />
      </section>

      <CtaBanner />
    </>
  );
}
