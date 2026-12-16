import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Блог: советы автовладельцам",
  description:
    "Статьи автосервиса MOTORLAB: как часто менять масло, признаки износа тормозов, выбор зимних шин, чек-лист перед поездкой и другие советы.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Блог для автовладельцев"
        lead="Простым языком о том, как обслуживать автомобиль, на что обратить внимание и как не переплатить за ремонт."
        crumbs={[{ label: "Блог" }]}
      />
      <section className="container-page mt-12" aria-label="Статьи">
        <BlogExplorer />
      </section>
      <CtaBanner title="Есть вопрос по вашему автомобилю?" text="Запишитесь на осмотр или позвоните — мастер ответит и подскажет, что нужно сделать в первую очередь." />
    </>
  );
}
