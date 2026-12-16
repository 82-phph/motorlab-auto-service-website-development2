import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { ServiceIcon } from "@/components/ui/icons";
import { getServiceCategoryLabel, type Service } from "@/data/services";
import { formatPrice } from "@/lib/format";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/10">
      <SafeImage
        src={service.image}
        alt={`${service.title} — работа мастера в автосервисе`}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        wrapperClassName="aspect-[16/10]"
        className="transition-transform duration-500 group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-accent-text uppercase">
          <ServiceIcon name={service.icon} className="size-4" />
          {getServiceCategoryLabel(service.category)}
        </p>
        <h3 className="mt-2 text-xl font-extrabold leading-snug">
          <Link
            href={`/services/${service.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{service.short}</p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="text-lg font-extrabold">от {formatPrice(service.priceFrom)}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
              <Clock className="size-4" aria-hidden="true" />
              {service.duration}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-accent group-hover:text-ink"
          >
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      </div>
    </article>
  );
}
