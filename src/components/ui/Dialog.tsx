"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Доступное имя окна */
  label: string;
  variant?: "modal" | "drawer";
  children: ReactNode;
}

/**
 * Доступное модальное окно на нативном <dialog>:
 * фокус удерживается внутри, Esc закрывает, фон недоступен для клавиатуры.
 */
export function Dialog({ open, onClose, label, variant = "modal", children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const layout =
    variant === "drawer"
      ? "fixed top-0 right-0 bottom-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md animate-slide-in rounded-none sm:rounded-l-3xl"
      : "m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl animate-pop-in rounded-3xl";

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`${layout} bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/60 open:flex open:flex-col`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Закрыть окно"
        className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-ink hover:text-white"
      >
        <X className="size-5" aria-hidden="true" />
      </button>
      {children}
    </dialog>
  );
}
