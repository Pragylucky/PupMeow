"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "success" | "error" | "info";
export interface ToastAction { label: string; onClick: () => void }
interface ToastItem { id: number; message: string; tone: Tone; action?: ToastAction }

const ToastContext = createContext<{ toast: (message: string, tone?: Tone, action?: ToastAction) => void } | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const counter = useRef(0);

  const dismiss = useCallback((id: number) => setItems((all) => all.filter((t) => t.id !== id)), []);

  const toast = useCallback((message: string, tone: Tone = "success", action?: ToastAction) => {
    const id = ++counter.current;
    setItems((all) => [...all.slice(-2), { id, message, tone, action }]);
    // Toasts with an Undo stay a little longer so there's time to tap it.
    setTimeout(() => dismiss(id), tone === "error" ? 6000 : action ? 7000 : 3500);
  }, [dismiss]);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div aria-live="polite" aria-atomic="false" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4 md:bottom-6">
        {items.map((t) => {
          const Icon = t.tone === "success" ? CheckCircle2 : t.tone === "error" ? AlertTriangle : Info;
          return (
            <div
              key={t.id}
              role={t.tone === "error" ? "alert" : "status"}
              className={cn(
                "pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold shadow-[var(--shadow-lift)] animate-[pm-fade_160ms_ease-out]",
                t.tone === "success" && "bg-ink text-white",
                t.tone === "error" && "bg-danger text-white",
                t.tone === "info" && "bg-surface text-text border border-border",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden />
              <span className="flex-1">{t.message}</span>
              {t.action && (
                <button
                  type="button"
                  onClick={() => { t.action!.onClick(); dismiss(t.id); }}
                  className="-my-1 shrink-0 rounded-full bg-white/20 px-3 py-1.5 text-[0.85rem] font-extrabold hover:bg-white/30"
                >
                  {t.action.label}
                </button>
              )}
              <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss" className="rounded-full p-1 opacity-80 hover:opacity-100">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx.toast;
}
