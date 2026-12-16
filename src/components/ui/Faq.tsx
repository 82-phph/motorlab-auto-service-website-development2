import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/services";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-lg font-extrabold leading-snug hover:text-accent-text">
            {item.q}
            <Plus
              className="size-6 shrink-0 text-accent-text transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="pr-10 pb-6 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
