import { siteConfig } from "@/config/site";
import { getProduct } from "@/data/products";
import { getService } from "@/data/services";
import type { RequestItem } from "@/db/schema";

export type RequestType = "booking" | "callback" | "contact" | "parts";

export type FieldName =
  | "name"
  | "phone"
  | "car"
  | "year"
  | "service"
  | "date"
  | "time"
  | "comment"
  | "items"
  | "consent";

export type FieldErrors = Partial<Record<FieldName, string>>;

/** Данные формы в том виде, в котором они уходят на сервер */
export interface RequestInput {
  type: RequestType;
  name: string;
  phone: string;
  car?: string;
  year?: string;
  service?: string;
  date?: string;
  time?: string;
  comment?: string;
  items?: { slug: string; qty: number }[];
  consent: boolean;
  source?: string;
  /** Поле-ловушка для ботов: у людей всегда пустое */
  website?: string;
}

export interface ValidRequest {
  type: RequestType;
  name: string;
  phone: string;
  car: string | null;
  year: number | null;
  service: string | null;
  date: string | null;
  time: string | null;
  comment: string | null;
  items: RequestItem[] | null;
  source: string | null;
}

export type ValidationResult = { ok: true; data: ValidRequest } | { ok: false; errors: FieldErrors };

const REQUEST_TYPES: RequestType[] = ["booking", "callback", "contact", "parts"];

/* ---------- Телефон ---------- */

/** Маска российского номера: +7 (999) 123-45-67 */
export function formatPhoneInput(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits[0] === "8") digits = `7${digits.slice(1)}`;
  else if (digits[0] !== "7") digits = `7${digits}`;
  digits = digits.slice(0, 11);
  const p = digits.slice(1);
  let out = "+7";
  if (p.length > 0) out += ` (${p.slice(0, 3)}`;
  if (p.length > 3) out += `) ${p.slice(3, 6)}`;
  if (p.length > 6) out += `-${p.slice(6, 8)}`;
  if (p.length > 8) out += `-${p.slice(8, 10)}`;
  return out;
}

export function isValidPhone(value: string): boolean {
  // Приводим к виду 7XXXXXXXXXX: «8 912…» и «912…» тоже считаются корректными
  const digits = formatPhoneInput(value).replace(/\D/g, "");
  return digits.length === 11 && digits[1] !== "0";
}

/* ---------- Дата и время записи ---------- */

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** Текущие дата и время в часовом поясе сервиса */
export function getSiteNow(now: Date = new Date()): { date: string; time: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: siteConfig.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDateString(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const d = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(value);
}

/** Доступные часы записи на выбранную дату с учётом графика работы и текущего времени */
export function getSlotsForDate(date: string, now: Date = new Date()): string[] {
  if (!isValidDateString(date)) return [];
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  const group = siteConfig.hours.find((h) => (h.days as readonly number[]).includes(weekday));
  if (!group) return [];
  const openHour = Number(group.open.slice(0, 2));
  const closeHour = Number(group.close.slice(0, 2));
  const current = getSiteNow(now);
  const slots: string[] = [];
  for (let h = openHour; h < closeHour; h += 1) {
    const slot = `${pad(h)}:00`;
    if (date === current.date && slot <= current.time) continue;
    slots.push(slot);
  }
  return slots;
}

/* ---------- Валидация ---------- */

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function validateRequest(input: unknown): ValidationResult {
  const errors: FieldErrors = {};
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;

  const type = REQUEST_TYPES.find((t) => t === raw.type);
  if (!type) {
    return { ok: false, errors: { comment: "Неизвестный тип заявки." } };
  }

  const name = str(raw.name, 80);
  if (name.length < 2) errors.name = "Укажите имя — не менее 2 символов.";

  const phone = str(raw.phone, 30);
  if (!phone) errors.phone = "Укажите номер телефона.";
  else if (!isValidPhone(phone)) errors.phone = "Введите номер полностью: +7 (999) 123-45-67.";

  if (raw.consent !== true) errors.consent = "Необходимо согласие на обработку персональных данных.";

  const car = str(raw.car, 80);
  const yearRaw = str(raw.year, 4);
  const serviceSlug = str(raw.service, 80);
  const date = str(raw.date, 10);
  const time = str(raw.time, 5);
  const comment = str(raw.comment, 1500);

  let year: number | null = null;
  if (yearRaw) {
    const y = Number(yearRaw);
    const maxYear = Number(getSiteNow().date.slice(0, 4)) + 1;
    if (!Number.isInteger(y) || y < 1970 || y > maxYear) errors.year = `Укажите год от 1970 до ${maxYear}.`;
    else year = y;
  }

  let service: string | null = null;
  if (serviceSlug) {
    const found = getService(serviceSlug);
    if (!found) errors.service = "Выбранная услуга не найдена.";
    else service = found.slug;
  }

  const items: RequestItem[] = [];
  if (Array.isArray(raw.items)) {
    for (const entry of raw.items.slice(0, 40)) {
      if (typeof entry !== "object" || entry === null) continue;
      const { slug, qty } = entry as { slug?: unknown; qty?: unknown };
      const product = typeof slug === "string" ? getProduct(slug) : undefined;
      const count = Number(qty);
      if (!product || !Number.isInteger(count) || count < 1 || count > 99) continue;
      items.push({ slug: product.slug, name: product.name, sku: product.sku, qty: count, price: product.price });
    }
  }

  if (type === "booking") {
    if (car.length < 2) errors.car = "Укажите марку и модель автомобиля.";
    if (!yearRaw) errors.year = "Укажите год выпуска.";
    if (!service) errors.service ??= "Выберите услугу.";
    if (!date) {
      errors.date = "Выберите дату визита.";
    } else if (!isValidDateString(date)) {
      errors.date = "Некорректная дата.";
    } else if (date < getSiteNow().date) {
      errors.date = "Нельзя выбрать дату в прошлом.";
    } else if (getSlotsForDate(date).length === 0) {
      errors.date = "На эту дату запись недоступна. Выберите другой день.";
    }
    if (!time) errors.time = "Выберите время визита.";
    else if (!errors.date && !getSlotsForDate(date).includes(time)) errors.time = "Это время недоступно. Выберите другое.";
  }

  if (type === "contact" && comment.length < 5) errors.comment = "Напишите ваше сообщение.";
  if (type === "parts" && items.length === 0) errors.items = "Добавьте в заявку хотя бы один товар.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      type,
      name,
      phone: formatPhoneInput(phone),
      car: car || null,
      year,
      service,
      date: type === "booking" ? date : null,
      time: type === "booking" ? time : null,
      comment: comment || null,
      items: items.length > 0 ? items : null,
      source: str(raw.source, 120) || null,
    },
  };
}
