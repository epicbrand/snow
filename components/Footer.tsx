import { FOOTER_LOCATION_BLOCKS } from "@/data/lokalizacje";
import Link from "next/link";

const NAVY = "#0c1e3d";

const FOOTER_TRAINING_LINKS = [
  { label: "Lokalizacje — przegląd", href: "/lokalizacje" },
  { label: "Szkolenia — oferta", href: "/#oferta" },
  { label: "Kursy i wydarzenia", href: "/#wydarzenia" },
  { label: "Instruktorzy", href: "/#instruktorzy" },
  { label: "FAQ", href: "/#faq" },
  { label: "Kontakt", href: "/#kontakt" },
] as const;

const FOOTER_CONTACT = {
  email: "kontakt@snowriders.pl",
  phone: "+48 123 456 789",
} as const;

const SOCIAL_PLACEHOLDERS = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
] as const;

const linkClass =
  "rounded-sm text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1e3d]";

export function Footer() {
  return (
    <footer
      className="border-t border-white/10 text-slate-200"
      style={{ backgroundColor: NAVY }}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* 1 Logo + opis */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className={`inline-flex items-center gap-2 rounded-lg ${linkClass}`}
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-bold text-white ring-1 ring-white/15"
                aria-hidden
              >
                SR
              </span>
              <span className="text-left">
                <span className="block text-base font-semibold text-white">
                  Snow Riders
                </span>
                <span className="block text-xs text-slate-400">
                  Polska szkoła narciarska
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Polscy instruktorzy z licencjami SITN PZN w Alpach — uczymy
              dzieci i dorosłych z naciskiem na bezpieczeństwo i jakość od 2009
              roku.
            </p>
          </div>

          {/* 2 Lokalizacje */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              Lokalizacje
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Oferta szkoleń w wybranym ośrodku — jedna strona na miejscowość.
            </p>
            <ul className="mt-5 space-y-6">
              <li>
                <Link
                  href="/lokalizacje"
                  className={`text-sm font-semibold leading-snug text-white ${linkClass}`}
                >
                  Przegląd wszystkich lokalizacji
                </Link>
              </li>
              {FOOTER_LOCATION_BLOCKS.map((block) => (
                <li key={block.country}>
                  <p className="text-sm font-semibold text-white">
                    {block.country}
                  </p>
                  <ul className="mt-2 space-y-2">
                    {block.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`block text-sm leading-snug text-slate-200 ${linkClass}`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          {/* 3 Szkolenia / kursy */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              Szkolenia i kursy
            </h2>
            <ul className="mt-5 space-y-2">
              {FOOTER_TRAINING_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={`text-sm font-medium ${linkClass}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4 Kontakt */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              Kontakt
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${FOOTER_CONTACT.email}`}
                  className={`block break-all font-medium ${linkClass}`}
                >
                  {FOOTER_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${FOOTER_CONTACT.phone.replace(/\s/g, "")}`}
                  className={`font-medium ${linkClass}`}
                >
                  {FOOTER_CONTACT.phone}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Social media
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              {SOCIAL_PLACEHOLDERS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className={`text-sm underline decoration-white/25 underline-offset-4 hover:decoration-white/60 ${linkClass}`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/15">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-slate-400 sm:text-left">
            © Snow Riders 2009–2026. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}
