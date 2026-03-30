"use client";

type BookingPanelProps = {
  priceLabel: string;
  onOpenSchedule: () => void;
  onScrollToMeeting: () => void;
  onOpenSkillScale: () => void;
  registerUrl: string;
  /** Tekst przycisku CTA (np. „Zapytaj o VIP”) */
  ctaLabel?: string;
  /** Krótki opis pod ceną */
  priceNote?: string;
};

const btnSecondary =
  "flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-[#0c1e3d] shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export function BookingPanel({
  priceLabel,
  onOpenSchedule,
  onScrollToMeeting,
  onOpenSkillScale,
  registerUrl,
  ctaLabel = "Zapisz dziecko",
  priceNote = "Cena za uczestnika",
}: BookingPanelProps) {
  return (
    <aside
      className="lg:sticky lg:top-24 lg:self-start"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Rezerwacja
        </p>
        <p className="mt-2 text-3xl font-bold text-[#0c1e3d]">{priceLabel}</p>
        <p className="mt-1 text-sm text-slate-500">{priceNote}</p>

        <a
          href={registerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-[#E11D48] text-sm font-semibold text-white shadow-md shadow-[#E11D48]/30 transition hover:bg-[#c91940] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
        >
          {ctaLabel}
        </a>
        <p className="mt-3 text-center text-xs leading-relaxed text-slate-600">
          Liczba miejsc ograniczona — decyduje kolejność zgłoszeń.
        </p>

        <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
          <button
            type="button"
            className={btnSecondary}
            aria-label="Pokaż dostępne terminy szkolenia"
            onClick={onOpenSchedule}
          >
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-normal text-slate-500">Terminy</span>
              <span>Pokaż dostępne terminy</span>
            </span>
            <span className="text-slate-400" aria-hidden>
              →
            </span>
          </button>
          <button
            type="button"
            className={btnSecondary}
            aria-label="Sprawdź miejsce startu zajęć"
            onClick={onScrollToMeeting}
          >
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-normal text-slate-500">
                Miejsce rozpoczęcia
              </span>
              <span>Sprawdź miejsce startu</span>
            </span>
            <span className="text-slate-400" aria-hidden>
              ↓
            </span>
          </button>
          <button
            type="button"
            className={btnSecondary}
            aria-label="Zobacz poziomy skali umiejętności"
            onClick={onOpenSkillScale}
          >
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-normal text-slate-500">
                Skala umiejętności
              </span>
              <span>Zobacz poziomy</span>
            </span>
            <span className="text-slate-400" aria-hidden>
              →
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
