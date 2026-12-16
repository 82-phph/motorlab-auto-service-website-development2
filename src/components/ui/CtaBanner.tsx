import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface CtaBannerProps {
  title?: string;
  text?: string;
  bookingHref?: string;
}

export function CtaBanner({
  title = "Запишитесь на удобное время — и без очередей",
  text = "Оставьте заявку онлайн, и мы подтвердим время в течение 15 минут в рабочие часы. Или позвоните — подскажем по любому вопросу.",
  bookingHref = "/booking",
}: CtaBannerProps) {
  return (
    <section className="container-page mt-24" aria-labelledby="cta-title">
      <div className="relative overflow-hidden rounded-[2rem] bg-accent p-8 text-ink sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="absolute -right-16 -bottom-24 size-96 rounded-full border-[3rem] border-ink/10"
        />
        <div className="relative max-w-2xl">
          <h2 id="cta-title" className="h-display text-2xl sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/80">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={bookingHref} className="btn btn-dark">
              <CalendarCheck className="size-5" aria-hidden="true" />
              Записаться онлайн
            </Link>
            <a href={siteConfig.phone.href} className="btn btn-outline">
              <Phone className="size-5" aria-hidden="true" />
              {siteConfig.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
