import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { COUNTRIES, cityPath, getCountry } from "@/data/lokalizacje";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ kraj: string }> };

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ kraj: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kraj } = await params;
  const c = getCountry(kraj);
  if (!c) return {};
  return {
    title: `Szkolenia narciarskie — ${c.name} | Snow Riders`,
    description: `Polska szkoła narciarska Snow Riders w ${c.name}: Livigno, ośrodki alpejskie i pełna oferta szkoleń. Wybierz miejscowość.`,
  };
}

export default async function KrajHubPage({ params }: Props) {
  const { kraj } = await params;
  const country = getCountry(kraj);
  if (!country) notFound();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <nav className="text-sm text-slate-600">
              <Link
                href="/lokalizacje"
                className="font-medium hover:text-[#0c1e3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
              >
                Lokalizacje
              </Link>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-900">{country.name}</span>
            </nav>
            <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight text-[#0c1e3d] sm:text-5xl">
              Snow Riders — {country.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Poniżej znajdziesz strony miejscowości z kompletną ofertą: grupy
              dziecięce (początkujące i jeżdżące), szkolenia indywidualne oraz —
              w zależności od terminu — instruktor na wyłączność.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {country.cities.map((city) => (
              <Link
                key={city.slug}
                href={cityPath(country.slug, city.slug)}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/60 ring-1 ring-slate-100 transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
              >
                <h2 className="text-xl font-bold text-[#0c1e3d]">
                  {city.displayName}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Pełna oferta szkoleń — jeden adres URL pod SEO i rezerwacje.
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#E11D48]">
                  Otwórz stronę →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
