"use client";

import { CalendarCheck, Menu, Phone, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Logo } from "@/components/layout/Logo";
import { navLinks, siteConfig } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/98">
      <div className="hidden bg-ink text-sm text-white/80 lg:block">
        <div className="container-page flex h-9 items-center justify-between">
          <span>{siteConfig.address.full}</span>
          <span>
            Пн–Пт {siteConfig.hours[0].open}–{siteConfig.hours[0].close} · Сб {siteConfig.hours[1].open}–{siteConfig.hours[1].close} · Вс{" "}
            {siteConfig.hours[2].open}–{siteConfig.hours[2].close}
          </span>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav aria-label="Основная навигация" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-[0.95rem] font-bold transition-colors hover:bg-sand ${
                isActive(link.href) ? "text-accent-text" : "text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.phone.href}
            className="hidden items-center gap-2 rounded-lg px-2 py-2 text-[0.95rem] font-extrabold hover:text-accent-text xl:flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {siteConfig.phone.display}
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Корзина заявки, товаров: ${count}`}
            className="relative grid size-11 place-items-center rounded-xl border-2 border-ink/10 bg-paper transition-colors hover:border-ink"
          >
            <ShoppingCart className="size-5" aria-hidden="true" />
            {count > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-extrabold text-ink">
                {count}
              </span>
            ) : null}
          </button>

          <Link href="/booking" className="btn btn-primary btn-sm hidden sm:inline-flex">
            <CalendarCheck className="size-4" aria-hidden="true" />
            Записаться
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            className="grid size-11 place-items-center rounded-xl bg-ink text-white lg:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-30 animate-fade-in overflow-y-auto bg-cream lg:hidden">
          <nav aria-label="Мобильная навигация" className="container-page flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`border-b border-line py-4 font-display text-xl font-semibold ${
                  isActive(link.href) ? "text-accent-text" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 grid gap-3">
              <Link href="/booking" onClick={() => setMenuOpen(false)} className="btn btn-primary">
                <CalendarCheck className="size-5" aria-hidden="true" />
                Записаться онлайн
              </Link>
              <a href={siteConfig.phone.href} className="btn btn-outline">
                <Phone className="size-5" aria-hidden="true" />
                {siteConfig.phone.display}
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">{siteConfig.address.full}</p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
