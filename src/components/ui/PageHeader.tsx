import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}

export function PageHeader({ title, lead, crumbs, children }: PageHeaderProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 size-80 rounded-full bg-accent/20 blur-3xl"
      />
      <div className="container-page relative py-12 lg:py-16">
        <nav aria-label="Хлебные крошки">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link href="/" className="hover:text-accent">
                Главная
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-4" aria-hidden="true" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-accent">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current={i === crumbs.length - 1 ? "page" : undefined} className="text-white">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="h-display mt-6 max-w-4xl animate-fade-up text-[1.75rem] sm:text-4xl lg:text-5xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
