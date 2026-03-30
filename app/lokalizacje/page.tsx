import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { COUNTRIES, cityPath } from "@/data/lokalizacje";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lokalizacje — szkolenia narciarskie w Alpach | Snow Riders",
  description:
    "Snow Riders: polska szkoła narciarska we Włoszech, Austrii i Szwajcarii. Wybierz region i miejscowość — pełna oferta szkoleń na jednej stronie.",
};

export default function LokalizacjeHubPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#E11D48]">
              Lokalizacje
            </p>
            <h1 className="mt-3 max-w-3xl font-sans text-4xl font-bold tracking-tight text-[#0c1e3d] sm:text-5xl">
              Gdzie uczymy jeździć
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Każda miejscowość ma dedykowaną stronę z pełnym opisem oferty:
              grupy dla dzieci (początkujące i jeżdżące), lekcje indywidualne i —
              tam gdzie to możliwe — instruktor na wyłączność. Wybierz kraj albo
              od razu miasto.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                href={`/lokalizacje/${c.slug}`}
                className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/60 ring-1 ring-slate-100 transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
              >
                <h2 className="text-xl font-bold text-[#0c1e3d] group-hover:text-[#E11D48]">
                  {c.name}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {c.cities.length}{" "}
                  {c.cities.length === 1 ? "miejscowość" : "miejscowości"}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#E11D48]">
                  Zobacz region →
                </span>
              </Link>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-bold text-[#0c1e3d]">
            Wszystkie miejscowości
          </h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRIES.map((c) => (
              <div key={c.slug}>
                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                  {c.name}
                </h3>
                <ul className="mt-3 space-y-2">
                  {c.cities.map((city) => (
                    <li key={city.slug}>
                      <Link
                        href={cityPath(c.slug, city.slug)}
                        className="text-base font-medium text-slate-800 underline-offset-4 hover:text-[#E11D48] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
                      >
                        {city.menuLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
