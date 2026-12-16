"use client";

import { CalendarCheck, CheckCircle2, Loader2, Package, Phone, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import {
  ConsentField,
  HoneypotField,
  PhoneField,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/ui/FormFields";
import { siteConfig } from "@/config/site";
import { getProduct } from "@/data/products";
import { getService, serviceCategories, services } from "@/data/services";
import { formatDate, formatPrice } from "@/lib/format";
import {
  getSlotsForDate,
  validateRequest,
  type FieldErrors,
  type FieldName,
  type RequestInput,
} from "@/lib/request-schema";
import { submitRequest } from "@/lib/submit";

interface BookingFormProps {
  initialService?: string;
  initialProduct?: string;
  initialQty?: number;
  /** Сегодняшняя дата по времени сервиса (YYYY-MM-DD) — минимальная дата записи */
  today: string;
}

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string } | { kind: "success"; id: number };

const FIELD_ORDER: FieldName[] = ["name", "phone", "car", "year", "service", "date", "time", "comment", "consent"];

export function BookingForm({ initialService, initialProduct, initialQty = 1, today }: BookingFormProps) {
  const initialProductItem = initialProduct && getProduct(initialProduct) ? { slug: initialProduct, qty: initialQty } : null;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState("");
  const [year, setYear] = useState("");
  const [service, setService] = useState(initialService && getService(initialService) ? initialService : "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [item, setItem] = useState(initialProductItem);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [done, setDone] = useState<{ id: number; service: string; date: string; time: string; phone: string } | null>(null);

  const slots = useMemo(() => (date ? getSlotsForDate(date) : []), [date]);
  const product = item ? getProduct(item.slug) : undefined;

  function clearError(field: FieldName) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function onDateChange(value: string) {
    setDate(value);
    clearError("date");
    const nextSlots = value ? getSlotsForDate(value) : [];
    if (!nextSlots.includes(time)) setTime("");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload: RequestInput = {
      type: "booking",
      name,
      phone,
      car,
      year,
      service,
      date,
      time,
      comment,
      consent,
      website: trap,
      source: initialProduct ? "product-page" : initialService ? "service-page" : "booking-page",
      items: item ? [item] : undefined,
    };

    const local = validateRequest(payload);
    if (!local.ok) {
      setErrors(local.errors);
      setStatus({ kind: "idle" });
      const first = FIELD_ORDER.find((f) => local.errors[f]);
      if (first) document.getElementById(`booking-${first}`)?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: "loading" });
    const result = await submitRequest(payload);
    if (result.ok) {
      setDone({ id: result.id, service, date, time, phone });
      setStatus({ kind: "success", id: result.id });
    } else {
      setErrors(result.errors ?? {});
      setStatus({ kind: "error", message: result.message });
    }
  }

  if (done) {
    const doneService = getService(done.service);
    return (
      <div className="card p-8 text-center sm:p-12" role="status">
        <CheckCircle2 className="mx-auto size-16 text-ok" aria-hidden="true" />
        <h2 className="h-display mt-5 text-2xl sm:text-3xl">Заявка №{done.id} принята</h2>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted">
          Мы записали вас на «{doneService?.title}» — {formatDate(done.date)}, {done.time}. Администратор свяжется с вами по
          номеру {done.phone}, чтобы подтвердить время.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-dark">
            На главную
          </Link>
          <a href={siteConfig.phone.href} className="btn btn-outline">
            <Phone className="size-5" aria-hidden="true" />
            {siteConfig.phone.display}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative space-y-6 p-5 sm:p-8" aria-label="Форма онлайн-записи">
      <HoneypotField value={trap} onChange={setTrap} />

      {product && item ? (
        <div className="flex items-start gap-3 rounded-2xl bg-sand p-4">
          <Package className="mt-0.5 size-6 shrink-0 text-accent-text" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-muted">Товар для установки</p>
            <p className="font-extrabold leading-snug">{product.name}</p>
            <p className="text-sm text-muted">
              {item.qty} шт. × {formatPrice(product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setItem(null)}
            aria-label="Убрать товар из заявки"
            className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-cream"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <fieldset className="space-y-5">
        <legend className="mb-1 text-lg font-extrabold">Ваши данные</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="booking-name"
            label="Имя"
            required
            autoComplete="name"
            placeholder="Как к вам обращаться"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            error={errors.name}
          />
          <PhoneField
            id="booking-phone"
            label="Телефон"
            required
            value={phone}
            onValueChange={(v) => {
              setPhone(v);
              clearError("phone");
            }}
            error={errors.phone}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-1 text-lg font-extrabold">Автомобиль и услуга</legend>
        <div className="grid gap-5 sm:grid-cols-[1fr_9rem]">
          <TextField
            id="booking-car"
            label="Марка и модель"
            required
            placeholder="Например, Skoda Octavia"
            value={car}
            onChange={(e) => {
              setCar(e.target.value);
              clearError("car");
            }}
            error={errors.car}
          />
          <TextField
            id="booking-year"
            label="Год выпуска"
            required
            inputMode="numeric"
            maxLength={4}
            placeholder="2019"
            value={year}
            onChange={(e) => {
              setYear(e.target.value.replace(/\D/g, ""));
              clearError("year");
            }}
            error={errors.year}
          />
        </div>
        <SelectField
          id="booking-service"
          label="Услуга"
          required
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            clearError("service");
          }}
          error={errors.service}
        >
          <option value="">Выберите услугу</option>
          {serviceCategories.map((cat) => (
            <optgroup key={cat.id} label={cat.label}>
              {services
                .filter((s) => s.category === cat.id)
                .map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title} — от {formatPrice(s.priceFrom)}
                  </option>
                ))}
            </optgroup>
          ))}
        </SelectField>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-1 text-lg font-extrabold">Удобное время</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="booking-date"
            type="date"
            label="Дата визита"
            required
            min={today}
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            error={errors.date}
          />
          <SelectField
            id="booking-time"
            label="Время"
            required
            value={time}
            disabled={!date || slots.length === 0}
            onChange={(e) => {
              setTime(e.target.value);
              clearError("time");
            }}
            error={errors.time}
            hint={!date ? "Сначала выберите дату" : slots.length === 0 ? "На эту дату свободного времени нет" : undefined}
          >
            <option value="">Выберите время</option>
            {slots.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </SelectField>
        </div>
        <TextAreaField
          id="booking-comment"
          label="Комментарий"
          rows={4}
          maxLength={1500}
          placeholder="Опишите симптомы или пожелания: что стучит, когда загорается индикатор…"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          error={errors.comment}
        />
      </fieldset>

      <ConsentField
        id="booking-consent"
        checked={consent}
        onChange={(v) => {
          setConsent(v);
          clearError("consent");
        }}
        error={errors.consent}
      />

      {status.kind === "error" ? (
        <p role="alert" className="rounded-xl bg-[#fdecea] p-4 text-sm font-semibold text-[#8c1d18]">
          {status.message}
        </p>
      ) : null}

      <button type="submit" disabled={status.kind === "loading"} className="btn btn-primary w-full sm:w-auto sm:min-w-64">
        {status.kind === "loading" ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            Отправляем…
          </>
        ) : (
          <>
            <CalendarCheck className="size-5" aria-hidden="true" />
            Записаться
          </>
        )}
      </button>
    </form>
  );
}
