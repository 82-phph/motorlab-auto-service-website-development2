import { Gauge } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ light = false }: { light?: boolean }) {
  const name = siteConfig.name;
  const split = Math.ceil(name.length / 2);
  return (
    <Link href="/" aria-label={`${name} — на главную`} className="inline-flex items-center gap-2.5">
      <span className="grid size-10 place-items-center rounded-xl bg-accent text-ink">
        <Gauge className="size-6" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className={`font-display text-lg font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        {name.slice(0, split)}
        <span className="text-accent">{name.slice(split)}</span>
      </span>
    </Link>
  );
}
