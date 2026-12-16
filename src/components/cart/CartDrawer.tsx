"use client";

import { CheckCircle2, Loader2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { ConsentField, HoneypotField, PhoneField, TextAreaField, TextField } from "@/components/ui/FormFields";
import { Dialog } from "@/components/ui/Dialog";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatPrice, plural } from "@/lib/format";
import { validateRequest, type FieldErrors } from "@/lib/request-schema";
import { submitRequest } from "@/lib/submit";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string } | { kind: "success"; id: number };

export function CartDrawer() {
  const { lines, count, total, isOpen, closeCart, setQty, remove, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = {
      type: "parts" as const,
      name,
      phone,
      comment,
      consent,
      website: trap,
      source: "cart",
      items: lines.map((l) => ({ slug: l.product.slug, qty: l.qty })),
    };
    const local = validateRequest(payload);
    if (!local.ok) {
      setErrors(local.errors);
      setStatus({ kind: "idle" });
      return;
    }
    setErrors({});
    setStatus({ kind: "loading" });
    const result = await submitRequest(payload);
    if (result.ok) {
      clear();
      setComment("");
      setConsent(false);
      setStatus({ kind: "success", id: result.id });
    } else {
      setErrors(result.errors ?? {});
      setStatus({ kind: "error", message: result.message });
    }
  }

  const showSuccess = status.kind === "success" && lines.length === 0;

  return (
    <Dialog open={isOpen} onClose={closeCart} label="Корзина заявки" variant="drawer">
      <header className="border-b border-line px-6 pt-6 pb-4 pr-16">
        <h2 className="h-display text-xl">Корзина заявки</h2>
        <p className="mt-1 text-sm text-muted">
          {count > 0 ? `${count} ${plural(count, ["товар", "товара", "товаров"])} на ${formatPrice(total)}` : "Подберём детали и подтвердим наличие"}
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-4">
        {showSuccess ? (
          <div className="py-10 text-center" role="status">
            <CheckCircle2 className="mx-auto size-14 text-ok" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-extrabold">Запрос №{status.kind === "success" ? status.id : ""} отправлен</h3>
            <p className="mt-2 text-muted">
              Заявка сохранена. Менеджер проверит наличие и свяжется с вами по указанному телефону в рабочее время.
            </p>
            <Link href="/catalog" onClick={closeCart} className="btn btn-dark mt-6">
              Вернуться в каталог
            </Link>
          </div>
        ) : lines.length === 0 ? (
          <div className="py-12 text-center">
            <ShoppingBag className="mx-auto size-12 text-muted" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-extrabold">В заявке пока пусто</h3>
            <p className="mt-1 text-muted">Добавьте запчасти из каталога, и мы подтвердим наличие и итоговую цену.</p>
            <Link href="/catalog" onClick={closeCart} className="btn btn-primary mt-6">
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-line">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-3 py-4">
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    sizes="80px"
                    wrapperClassName="size-20 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/catalog/${product.slug}`}
                      onClick={closeCart}
                      className="line-clamp-2 text-sm font-bold leading-snug hover:text-accent-text"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-muted">{formatPrice(product.price)} / шт.</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-line bg-cream">
                        <button
                          type="button"
                          onClick={() => setQty(product.slug, qty - 1)}
                          disabled={qty <= 1}
                          aria-label={`Уменьшить количество: ${product.name}`}
                          className="grid size-9 place-items-center rounded-l-lg hover:bg-sand disabled:opacity-40"
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm font-extrabold" aria-live="polite">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.slug, qty + 1)}
                          disabled={qty >= 99}
                          aria-label={`Увеличить количество: ${product.name}`}
                          className="grid size-9 place-items-center rounded-r-lg hover:bg-sand disabled:opacity-40"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-extrabold">{formatPrice(product.price * qty)}</span>
                      <button
                        type="button"
                        onClick={() => remove(product.slug)}
                        aria-label={`Удалить из заявки: ${product.name}`}
                        className="grid size-9 place-items-center rounded-lg text-muted hover:bg-sand hover:text-[#b3261e]"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <form onSubmit={onSubmit} noValidate className="relative mt-4 space-y-4 border-t border-line pt-5">
              <h3 className="font-extrabold">Отправить запрос на подбор и наличие</h3>
              <HoneypotField value={trap} onChange={setTrap} />
              <TextField
                id="cart-name"
                label="Ваше имя"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
              />
              <PhoneField id="cart-phone" label="Телефон" required value={phone} onValueChange={setPhone} error={errors.phone} />
              <TextAreaField
                id="cart-comment"
                label="Автомобиль и комментарий"
                placeholder="Марка, модель, год, VIN — подберём точно по вашему автомобилю"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                error={errors.comment}
              />
              <ConsentField id="cart-consent" checked={consent} onChange={setConsent} error={errors.consent} />
              {errors.items ? (
                <p role="alert" className="text-sm font-semibold text-[#b3261e]">
                  {errors.items}
                </p>
              ) : null}
              {status.kind === "error" ? (
                <p role="alert" className="rounded-xl bg-[#fdecea] p-3 text-sm font-semibold text-[#8c1d18]">
                  {status.message}
                </p>
              ) : null}
              <p className="text-xs text-muted">
                Это запрос, а не оплата. Итоговую цену и наличие подтверждает менеджер.
              </p>
              <button type="submit" disabled={status.kind === "loading"} className="btn btn-primary w-full">
                {status.kind === "loading" ? (
                  <>
                    <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                    Отправляем…
                  </>
                ) : (
                  "Отправить запрос"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </Dialog>
  );
}
