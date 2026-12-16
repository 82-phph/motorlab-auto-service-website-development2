import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone, Send } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contacts/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Контакты и схема проезда",
  description: `Адрес: ${siteConfig.address.full}. Телефон ${siteConfig.phone.display}. График работы, схема проезда, мессенджеры и форма обратной связи автосервиса ${siteConfig.name}.`,
  alternates: { canonical: "/contacts" },
};

function MapPlaceholder() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line bg-sand sm:aspect-[16/10]">
      <svg viewBox="0 0 800 500" className="absolute inset-0 size-full" role="img" aria-label={`Схема расположения: ${siteConfig.address.full}`} preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="500" fill="#ece7db" />
        <g fill="#dcd5c3">
          <rect x="40" y="40" width="200" height="120" rx="14" />
          <rect x="280" y="40" width="160" height="120" rx="14" />
          <rect x="480" y="40" width="280" height="120" rx="14" />
          <rect x="40" y="200" width="200" height="100" rx="14" />
          <rect x="520" y="200" width="240" height="100" rx="14" />
          <rect x="40" y="340" width="260" height="120" rx="14" />
          <rect x="340" y="340" width="180" height="120" rx="14" />
          <rect x="560" y="340" width="200" height="120" rx="14" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path d="M0 180 H800" stroke="#fffdf9" strokeWidth="22" />
          <path d="M260 0 V500" stroke="#fffdf9" strokeWidth="22" />
          <path d="M0 320 H800" stroke="#fffdf9" strokeWidth="14" />
          <path d="M500 0 V500" stroke="#fffdf9" strokeWidth="14" />
          <path d="M260 180 Q 380 250 500 320" stroke="#ff5a1f" strokeWidth="6" strokeDasharray="2 14" />
        </g>
        <g transform="translate(500 320)">
          <circle r="34" fill="#ff5a1f" opacity="0.25" />
          <path d="M0 -34 C-18 -34 -30 -20 -30 -4 C-30 16 0 40 0 40 C0 40 30 16 30 -4 C30 -20 18 -34 0 -34 Z" fill="#14161a" />
          <circle cy="-6" r="10" fill="#ff5a1f" />
        </g>
      </svg>
      <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-paper/95 p-4 shadow-lg sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-xs">
        <p className="flex items-start gap-2 font-extrabold">
          <MapPin className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
          {siteConfig.address.full}
        </p>
        <p className="mt-1 text-sm text-muted">{siteConfig.address.note}</p>
        <a
          href={siteConfig.maps.open}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-accent-text underline underline-offset-4"
        >
          Открыть на Яндекс Картах
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        title="Контакты"
        lead="Приезжайте в любое рабочее время, звоните или пишите в мессенджер — ответим быстро."
        crumbs={[{ label: "Контакты" }]}
      />

      <div className="container-page mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div className="space-y-8">
          <ul className="space-y-6">
            <li className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent">
                <Phone className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-muted">Телефон</p>
                <a href={siteConfig.phone.href} className="text-2xl font-extrabold hover:text-accent-text">
                  {siteConfig.phone.display}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand">
                <MapPin className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-muted">Адрес</p>
                <address className="text-lg font-extrabold not-italic">{siteConfig.address.full}</address>
                <p className="text-sm text-muted">{siteConfig.address.note}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand">
                <Mail className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-muted">Электронная почта</p>
                <a href={`mailto:${siteConfig.email}`} className="text-lg font-extrabold hover:text-accent-text">
                  {siteConfig.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand">
                <Clock className="size-6" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-bold text-muted">График работы</p>
                <dl className="mt-1 max-w-xs divide-y divide-line">
                  {siteConfig.hours.map((h) => (
                    <div key={h.label} className="flex justify-between gap-4 py-1.5">
                      <dt>{h.label}</dt>
                      <dd className="font-extrabold">
                        {h.open}–{h.close}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={siteConfig.phone.href} className="btn btn-primary">
              <Phone className="size-5" aria-hidden="true" />
              Позвонить
            </a>
            <a href={siteConfig.maps.route} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <Navigation className="size-5" aria-hidden="true" />
              Построить маршрут
            </a>
          </div>

          <div>
            <h2 className="text-lg font-extrabold">Напишите нам в мессенджер</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              <li>
                <a href={siteConfig.messengers.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <Send className="size-4" aria-hidden="true" />
                  Telegram
                </a>
              </li>
              <li>
                <a href={siteConfig.messengers.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={siteConfig.messengers.max} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  MAX
                </a>
              </li>
              <li>
                <a href={siteConfig.social.vk} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  ВКонтакте
                </a>
              </li>
            </ul>
          </div>
        </div>

        <MapPlaceholder />
      </div>

      <section className="container-page mt-20" aria-labelledby="directions">
        <h2 id="directions" className="h-display text-2xl sm:text-3xl">
          Как добраться
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {siteConfig.directions.map((d) => (
            <li key={d.title} className="card p-6">
              <h3 className="text-lg font-extrabold">{d.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{d.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14" aria-labelledby="feedback">
        <div>
          <p className="eyebrow">Обратная связь</p>
          <h2 id="feedback" className="h-display mt-4 text-2xl sm:text-3xl">
            Задайте вопрос
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Опишите ситуацию — подскажем, что делать, и сориентируем по цене. Для записи на конкретное время воспользуйтесь{" "}
            <Link href="/booking" className="font-extrabold text-ink underline decoration-accent decoration-2 underline-offset-4">
              онлайн-записью
            </Link>
            .
          </p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
