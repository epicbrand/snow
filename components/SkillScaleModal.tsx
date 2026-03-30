"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useRef } from "react";

export type SkillLevel = {
  level: string;
  label: string;
  description: string;
};

type SkillScaleModalProps = {
  isOpen: boolean;
  onClose: () => void;
  levels: readonly SkillLevel[];
  title?: string;
  /** Tekst nad listą poziomów (np. wymóg min. poziomu lub „od zera”) */
  intro?: ReactNode;
};

const defaultIntro = (
  <>
    To szkolenie wymaga minimum poziomu <strong>1</strong> w poniższej skali.
  </>
);

export function SkillScaleModal({
  isOpen,
  onClose,
  levels,
  title = "Skala umiejętności",
  intro = defaultIntro,
}: SkillScaleModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(t);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[min(90vh,720px)] w-full max-w-lg flex-col rounded-t-2xl bg-white shadow-2xl sm:max-h-[85vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
          <h2
            id={titleId}
            className="text-lg font-bold text-[#0c1e3d] sm:text-xl"
          >
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
            aria-label="Zamknij opis skali umiejętności"
            onClick={onClose}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden
            >
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          <div className="text-sm text-slate-600">{intro}</div>
          <ul className="mt-5 space-y-4">
            {levels.map((item) => (
              <li
                key={item.level}
                className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3"
              >
                <p className="font-semibold text-[#0c1e3d]">
                  {item.level} — {item.label}
                </p>
                <p className="mt-1 text-sm text-slate-600">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
