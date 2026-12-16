import { BadgeCheck, CalendarCheck, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { advantages, equipment, guarantees, stats, team, workSteps } from "@/data/company";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "О компании",
  description: `${siteConfig.name} — автосервис полного цикла: команда мастеров, современное оборудование, прозрачная смета и гарантия до 12 месяцев.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Автосервис, в котором объясняют, а не навязывают"
        lead={`${siteConfig.name} работает в Москве с 2012 года. Мы начинали с трёх подъёмников, а сегодня обслуживаем более 28 000 автомобилей — и по-прежнему считаем, что клиент должен понимать, за что платит.`}
        crumbs={[{ label: "О компании" }]}
      />

      <section className="container-page mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16" aria-labelledby="approach">
        <SafeImage
          src={photos.workshop}
          alt="Просторный бокс автосервиса с подъёмниками и инструментом"
          sizes="(min-width: 1024px) 600px, 100vw"
          wrapperClassName="aspect-[4/3] rounded-[1.75rem]"
        />
        <div>
          <p className="eyebrow">Наш подход</p>
          <h2 id="approach" className="h-display mt-4 text-2xl sm:text-3xl">
            Диагностика вместо догадок
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/85">
            <p>
              Любой ремонт начинается с проверки. Мы находим причину неисправности и показываем её вам — на подъёмнике, на
              экране сканера или на фото. Только после этого называем стоимость.
            </p>
            <p>
              Мы не заменяем детали «на всякий случай» и честно говорим, что можно отложить. Если сломалось что-то, что мы
              не умеем чинить качественно, — так и скажем и посоветуем коллег.
            </p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="h-display block text-2xl text-accent-text">{s.value}</span>
                  <span className="text-sm text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark mt-20 bg-graphite py-20 text-white lg:py-24" aria-labelledby="values">
        <div className="container-page">
          <p className="eyebrow">Преимущества</p>
          <h2 id="values" className="h-display mt-4 max-w-2xl text-2xl sm:text-3xl lg:text-4xl">
            Что вы получаете, выбирая MOTORLAB
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <li key={a.title} className="bg-graphite p-7">
                <BadgeCheck className="size-8 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-extrabold">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="stages">
        <SectionHeading id="stages" eyebrow="Этапы обслуживания" title="Как проходит ваш визит" lead="Прозрачный процесс без сюрпризов: на каждом шаге вы знаете, что происходит с автомобилем." />
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {workSteps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="h-display text-3xl text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-20" aria-labelledby="team">
        <SectionHeading id="team" eyebrow="Команда" title="Люди, которые работают с вашим автомобилем" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <li key={m.name} className="card p-6">
              <span
                aria-hidden="true"
                className="grid size-16 place-items-center rounded-2xl bg-ink font-display text-xl font-semibold text-accent"
              >
                {m.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <h3 className="mt-5 text-lg font-extrabold">{m.name}</h3>
              <p className="text-sm font-bold text-accent-text">{m.role}</p>
              <p className="mt-0.5 text-sm text-muted">{m.experience}</p>
              <p className="mt-4 text-sm leading-relaxed">{m.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16" aria-labelledby="equipment">
        <div>
          <p className="eyebrow">Оборудование</p>
          <h2 id="equipment" className="h-display mt-4 text-2xl sm:text-3xl">
            Работаем на современном оборудовании
          </h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {equipment.map((e) => (
              <li key={e.title} className="flex gap-4 py-5">
                <Wrench className="mt-1 size-6 shrink-0 text-accent-text" aria-hidden="true" />
                <div>
                  <h3 className="font-extrabold">{e.title}</h3>
                  <p className="mt-1 text-muted">{e.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <SafeImage
          src={photos.mechanic}
          alt="Мастер осматривает автомобиль на подъёмнике"
          sizes="(min-width: 1024px) 480px, 100vw"
          wrapperClassName="aspect-[4/5] rounded-[1.75rem] lg:sticky lg:top-32"
        />
      </section>

      <section className="mt-20 bg-sand py-20" aria-labelledby="guarantees">
        <div className="container-page">
          <p className="eyebrow">Гарантии</p>
          <h2 id="guarantees" className="h-display mt-4 text-2xl sm:text-3xl">
            Отвечаем за результат
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {guarantees.map((g) => (
              <li key={g.title} className="card flex gap-4 p-6">
                <BadgeCheck className="size-7 shrink-0 text-ok" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-extrabold">{g.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{g.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/booking" className="btn btn-dark mt-10">
            <CalendarCheck className="size-5" aria-hidden="true" />
            Записаться на осмотр
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
