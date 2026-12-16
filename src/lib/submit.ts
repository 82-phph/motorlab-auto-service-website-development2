import type { FieldErrors, RequestInput } from "@/lib/request-schema";

export type SubmitResult =
  | { ok: true; id: number }
  | { ok: false; message: string; errors?: FieldErrors };

/** Единая отправка всех форм сайта на POST /api/requests */
export async function submitRequest(payload: RequestInput): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as { ok: boolean; id?: number; message?: string; errors?: FieldErrors };
    if (response.ok && data.ok) return { ok: true, id: data.id ?? 0 };
    return { ok: false, message: data.message ?? "Не удалось отправить заявку.", errors: data.errors };
  } catch {
    return { ok: false, message: "Нет соединения с сервером. Проверьте интернет и попробуйте ещё раз." };
  }
}
