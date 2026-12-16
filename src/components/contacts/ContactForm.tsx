"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { ConsentField, HoneypotField, PhoneField, TextAreaField, TextField } from "@/components/ui/FormFields";
import { validateRequest, type FieldErrors, type FieldName } from "@/lib/request-schema";
import { submitRequest } from "@/lib/submit";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string } | { kind: "success"; id: number };

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const clear = (f: FieldName) => setErrors((p) => ({ ...p, [f]: undefined }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = { type: "contact" as const, name, phone, comment, consent, website: trap, source: "contacts-page" };
    const local = validateRequest(payload);
    if (!local.ok) {
      setErrors(local.errors);
      const first = (["name", "phone", "comment", "consent"] as const).find((f) => local.errors[f]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "loading" });
    const result = await submitRequest(payload);
    if (result.ok) {
      setStatus({ kind: "success", id: result.id });
      setName("");
      setPhone("");
      setComment("");
      setConsent(false);
    } else {
      setErrors(result.errors ?? {});
      setStatus({ kind: "error", message: result.message });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative space-y-5 p-5 sm:p-8" aria-label="Форма обратной связи">
      <HoneypotField value={trap} onChange={setTrap} />
      {status.kind === "success" ? (
        <div role="status" className="flex items-start gap-3 rounded-2xl bg-[#e1f3e8] p-4 text-[#14532d]">
          <CheckCircle2 className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
          <p>
            <strong>Сообщение №{status.id} отправлено.</strong> Мы ответим по указанному телефону в рабочее время.
          </p>
        </div>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="contact-name"
          label="Имя"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clear("name");
          }}
          error={errors.name}
        />
        <PhoneField
          id="contact-phone"
          label="Телефон"
          required
          value={phone}
          onValueChange={(v) => {
            setPhone(v);
            clear("phone");
          }}
          error={errors.phone}
        />
      </div>
      <TextAreaField
        id="contact-comment"
        label="Сообщение"
        required
        rows={5}
        maxLength={1500}
        placeholder="Ваш вопрос или пожелание"
        value={comment}
        onChange={(e) => {
          setComment(e.target.value);
          clear("comment");
        }}
        error={errors.comment}
      />
      <ConsentField
        id="contact-consent"
        checked={consent}
        onChange={(v) => {
          setConsent(v);
          clear("consent");
        }}
        error={errors.consent}
      />
      {status.kind === "error" ? (
        <p role="alert" className="rounded-xl bg-[#fdecea] p-4 text-sm font-semibold text-[#8c1d18]">
          {status.message}
        </p>
      ) : null}
      <button type="submit" disabled={status.kind === "loading"} className="btn btn-primary w-full sm:w-auto">
        {status.kind === "loading" ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            Отправляем…
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden="true" />
            Отправить сообщение
          </>
        )}
      </button>
    </form>
  );
}
