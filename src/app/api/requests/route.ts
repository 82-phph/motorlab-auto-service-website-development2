import { sql } from "drizzle-orm";
import { db } from "@/db";
import { requests } from "@/db/schema";
import { validateRequest } from "@/lib/request-schema";

export const dynamic = "force-dynamic";

/** Простейшее ограничение частоты: не более 6 заявок в минуту с одного IP (в памяти процесса) */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const CREATE_TABLE_SQL = sql`
  CREATE TABLE IF NOT EXISTS requests (
    id serial PRIMARY KEY,
    type text NOT NULL,
    name text NOT NULL,
    phone text NOT NULL,
    car text,
    year integer,
    service text,
    preferred_date text,
    preferred_time text,
    comment text,
    items jsonb,
    source text,
    status text NOT NULL DEFAULT 'new',
    created_at timestamptz NOT NULL DEFAULT now()
  )
`;

function hasCode(error: unknown, code: string): boolean {
  if (typeof error !== "object" || error === null) return false;
  const e = error as { code?: unknown; cause?: unknown };
  return e.code === code || hasCode(e.cause, code);
}

type NewRequest = typeof requests.$inferInsert;

async function insertRequest(values: NewRequest): Promise<number> {
  try {
    const [row] = await db.insert(requests).values(values).returning({ id: requests.id });
    return row.id;
  } catch (error) {
    // Таблица ещё не создана (например, не выполнен drizzle-kit push) — создаём и повторяем один раз
    if (!hasCode(error, "42P01")) throw error;
    await db.execute(CREATE_TABLE_SQL);
    const [row] = await db.insert(requests).values(values).returning({ id: requests.id });
    return row.id;
  }
}

/** Необязательная пересылка заявки во внешнюю систему (CRM, Telegram-бот, n8n и т. п.) */
async function forwardToWebhook(payload: Record<string, unknown>): Promise<void> {
  const url = process.env.REQUESTS_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });
  } catch (error) {
    console.error("[requests] Не удалось отправить заявку на webhook", error);
  }
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json(
      { ok: false, message: "Слишком много заявок за короткое время. Попробуйте через минуту или позвоните нам." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Не удалось прочитать данные формы." }, { status: 400 });
  }

  // Бот заполнил скрытое поле — делаем вид, что всё принято, но ничего не сохраняем
  if (typeof body === "object" && body !== null && "website" in body && (body as { website?: unknown }).website) {
    return Response.json({ ok: true, id: 0 });
  }

  const result = validateRequest(body);
  if (!result.ok) {
    return Response.json(
      { ok: false, message: "Проверьте правильность заполнения полей.", errors: result.errors },
      { status: 422 },
    );
  }

  const d = result.data;
  try {
    const id = await insertRequest({
      type: d.type,
      name: d.name,
      phone: d.phone,
      car: d.car,
      year: d.year,
      service: d.service,
      preferredDate: d.date,
      preferredTime: d.time,
      comment: d.comment,
      items: d.items,
      source: d.source,
    });
    await forwardToWebhook({ id, ...d, createdAt: new Date().toISOString() });
    return Response.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    console.error("[requests] Ошибка сохранения заявки", error);
    return Response.json(
      { ok: false, message: "Не удалось сохранить заявку из-за технической ошибки. Позвоните нам — мы всё оформим по телефону." },
      { status: 500 },
    );
  }
}
