import { Mail, MapPin, Phone, Send } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { navLinks, siteConfig } from "@/config/site";
import { services } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();
  const footerServices = services.filter((s) => s.popular).slice(0, 5);

  return (
    <footer className="on-dark mt-24 bg-ink text-white/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed">
            {siteConfig.tagline}: диагностика, обслуживание, ремонт и автозапчасти. Честная смета и гарантия до 12 месяцев.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Мессенджеры и соцсети">
            <li>
              <a href={siteConfig.messengers.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-sm">
                <Send className="size-4" aria-hidden="true" />
                Telegram
              </a>
            </li>
            <li>
              <a href={siteConfig.messengers.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-sm">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={siteConfig.social.vk} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-sm">
                ВКонтакте
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Разделы сайта">
          <h2 className="text-sm font-extrabold tracking-widest text-white uppercase">Разделы</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/booking" className="font-bold text-accent hover:underline">
                Онлайн-запись
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Популярные услуги">
          <h2 className="text-sm font-extrabold tracking-widest text-white uppercase">Услуги</h2>
          <ul className="mt-5 space-y-3">
            {footerServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-accent">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-bold text-accent hover:underline">
                Все услуги
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-extrabold tracking-widest text-white uppercase">Контакты</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={siteConfig.phone.href} className="font-extrabold text-white hover:text-accent">
                {siteConfig.phone.display}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-accent">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{siteConfig.address.full}</span>
            </li>
          </ul>
          <dl className="mt-5 space-y-1 text-sm">
            {siteConfig.hours.map((h) => (
              <div key={h.label} className="flex justify-between gap-4 border-b border-white/10 py-1.5">
                <dt>{h.label}</dt>
                <dd className="font-bold text-white">
                  {h.open}–{h.close}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. Все права защищены.
          </p>
          <p>Цены на сайте ориентировочные и не являются публичной офертой.</p>
        </div>
      </div>
    </footer>
  );
}
