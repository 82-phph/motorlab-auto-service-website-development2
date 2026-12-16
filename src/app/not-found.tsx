import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Страница не найдена",
};

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="h-display text-6xl text-accent-text sm:text-8xl">404</p>
      <h1 className="h-display mt-6 text-2xl sm:text-3xl">Такой страницы нет</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">
        Возможно, ссылка устарела или в адресе опечатка. Перейдите на главную или посмотрите наши услуги.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn btn-dark">
          На главную
        </Link>
        <Link href="/services" className="btn btn-outline">
          Услуги
        </Link>
      </div>
    </section>
  );
}
