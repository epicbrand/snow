"use client";

import { NAV_LOCATION_BLOCKS } from "@/data/lokalizacje";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const PRIMARY = "#E11D48";
const NAVY = "#0c1e3d";

const navLinkClass =
  "rounded-md px-2 py-2 text-sm font-medium text-slate-600 outline-none transition hover:text-[var(--nav-navy)] focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2";

function focusRing() {
  return "outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2";
}

/** Kotwice sekcji na stronie głównej — z podstron używaj `/#id`. */
function homeHash(id: string) {
  return `/#${id}`;
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(true);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobilePanelId = useId();
  const locationsPanelId = useId();

  const closeAll = useCallback(() => {
    setMobileOpen(false);
    setLocationsOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !locationsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, locationsOpen, closeAll]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!locationsOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const el = desktopDropdownRef.current;
      if (el && !el.contains(e.target as Node)) setLocationsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [locationsOpen]);

  const onNavLinkClick = () => {
    setMobileOpen(false);
    setLocationsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 shadow-sm shadow-slate-200/40 backdrop-blur-md [--nav-navy:#0c1e3d]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`flex items-center gap-2 rounded-lg ${focusRing()}`}
          onClick={onNavLinkClick}
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
            style={{ backgroundColor: NAVY }}
            aria-hidden
          >
            SR
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-sm font-semibold" style={{ color: NAVY }}>
              Snow Riders
            </p>
            <p className="truncate text-xs text-slate-500">
              Polska szkoła narciarska
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Menu główne"
        >
          <div className="relative" ref={desktopDropdownRef}>
            <button
              type="button"
              id={`trigger-${locationsPanelId}`}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm font-medium text-slate-600 transition hover:text-[#0c1e3d] ${focusRing()}`}
              style={{ color: locationsOpen ? NAVY : undefined }}
              aria-expanded={locationsOpen}
              aria-haspopup="true"
              aria-controls={locationsPanelId}
              onClick={() => setLocationsOpen((v) => !v)}
            >
              Lokalizacje
              <span
                className={`inline-block transition-transform ${locationsOpen ? "rotate-180" : ""}`}
                aria-hidden
              >
                ▼
              </span>
            </button>
            {locationsOpen ? (
              <div
                id={locationsPanelId}
                role="region"
                aria-labelledby={`trigger-${locationsPanelId}`}
                className="absolute left-1/2 top-full z-50 mt-2 w-[min(calc(100vw-2rem),42rem)] -translate-x-1/2 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100"
              >
                <Link
                  href="/lokalizacje"
                  className="mb-4 inline-block text-sm font-semibold hover:underline focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:outline-none"
                  style={{ color: PRIMARY }}
                  onClick={onNavLinkClick}
                >
                  Wszystkie miejscowości →
                </Link>
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Wybierz miejscowość
                </p>
                <div className="grid gap-6 sm:grid-cols-3">
                  {NAV_LOCATION_BLOCKS.map((block) => (
                    <div key={block.country}>
                      <p
                        className="text-sm font-bold"
                        style={{ color: NAVY }}
                      >
                        {block.country}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {block.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block rounded-md py-1 text-sm text-slate-600 transition hover:text-[#E11D48] focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:outline-none"
                              onClick={onNavLinkClick}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <Link
            href={homeHash("oferta")}
            className={navLinkClass}
            onClick={onNavLinkClick}
          >
            Szkolenia
          </Link>
          <Link
            href={homeHash("wydarzenia")}
            className={navLinkClass}
            onClick={onNavLinkClick}
          >
            Kursy i wydarzenia
          </Link>
          <Link
            href={homeHash("instruktorzy")}
            className={navLinkClass}
            onClick={onNavLinkClick}
          >
            Instruktorzy
          </Link>
          <Link href={homeHash("faq")} className={navLinkClass} onClick={onNavLinkClick}>
            FAQ
          </Link>
          <Link
            href={homeHash("kontakt")}
            className={navLinkClass}
            onClick={onNavLinkClick}
          >
            Kontakt
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={homeHash("kontakt")}
            className={`inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 ${focusRing()}`}
            style={{ backgroundColor: PRIMARY, boxShadow: `${PRIMARY}33 0 8px 20px` }}
            onClick={onNavLinkClick}
          >
            Zapisz dziecko
          </Link>
        </div>

        {/* Mobile bar */}
        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0c1e3d] lg:hidden ${focusRing()}`}
          aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={mobileOpen}
          aria-controls={mobilePanelId}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? (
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
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden
            >
              <path
                d="M4 6h16M4 12h16M4 18h16"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile fullscreen panel */}
      <div
        id={mobilePanelId}
        role="dialog"
        aria-modal="true"
        aria-label="Menu nawigacji"
        className={`fixed inset-0 z-[60] bg-white transition-[transform,opacity] duration-300 ease-out lg:pointer-events-none lg:hidden ${
          mobileOpen
            ? "pointer-events-auto translate-x-0 opacity-100"
            : "pointer-events-none translate-x-full opacity-0"
        }`}
        inert={!mobileOpen || undefined}
      >
        <div className="flex h-full flex-col pt-[env(safe-area-inset-top)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <span className="text-sm font-semibold" style={{ color: NAVY }}>
              Menu
            </span>
            <button
              type="button"
              className={`rounded-lg p-2 text-slate-600 ${focusRing()}`}
              aria-label="Zamknij menu"
              onClick={() => setMobileOpen(false)}
            >
              <svg
                className="h-6 w-6"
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

          <nav
            className="flex-1 overflow-y-auto px-4 py-4"
            aria-label="Menu mobilne"
          >
            <div className="border-b border-slate-100 pb-4">
              <button
                type="button"
                className={`flex w-full items-center justify-between rounded-lg px-2 py-3 text-left text-base font-semibold ${focusRing()}`}
                style={{ color: NAVY }}
                aria-expanded={mobileLocationsOpen}
                onClick={() => setMobileLocationsOpen((v) => !v)}
              >
                Lokalizacje
                <span
                  className={`inline-block transition-transform ${mobileLocationsOpen ? "rotate-180" : ""}`}
                  aria-hidden
                >
                  ▼
                </span>
              </button>
              {mobileLocationsOpen ? (
                <div className="mt-1 space-y-4 pl-2">
                  <Link
                    href="/lokalizacje"
                    className="mb-2 block rounded-md py-2 text-sm font-semibold text-[#E11D48] focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:outline-none"
                    onClick={onNavLinkClick}
                  >
                    Hub — wszystkie lokalizacje
                  </Link>
                  {NAV_LOCATION_BLOCKS.map((block) => (
                    <div key={block.country}>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {block.country}
                      </p>
                      <ul className="mt-2 space-y-1">
                        {block.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block rounded-md py-2 text-sm text-slate-700 focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:outline-none"
                              onClick={onNavLinkClick}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <ul className="mt-2 space-y-1">
              {(
                [
                  ["Szkolenia — oferta", homeHash("oferta")],
                  ["Kursy i wydarzenia", homeHash("wydarzenia")],
                  ["Instruktorzy", homeHash("instruktorzy")],
                  ["FAQ", homeHash("faq")],
                  ["Kontakt", homeHash("kontakt")],
                ] as const
              ).map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`block rounded-lg px-2 py-3 text-base font-medium text-slate-800 ${focusRing()}`}
                    onClick={onNavLinkClick}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-slate-100 bg-slate-50/80 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Link
              href={homeHash("kontakt")}
              className={`flex h-14 w-full items-center justify-center rounded-xl text-base font-semibold text-white shadow-lg transition hover:opacity-95 ${focusRing()}`}
              style={{
                backgroundColor: PRIMARY,
                boxShadow: `0 12px 32px ${PRIMARY}40`,
              }}
              onClick={onNavLinkClick}
            >
              Zapisz dziecko
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
