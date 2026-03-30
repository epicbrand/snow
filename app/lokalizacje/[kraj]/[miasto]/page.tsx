import { CityTrainingSections } from "@/components/lokalizacje/CityTrainingSections";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildCityMetadata, getAllCityParams, getCity } from "@/data/lokalizacje";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ kraj: string; miasto: string }> };

export function generateStaticParams() {
  return getAllCityParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kraj, miasto } = await params;
  const ctx = getCity(kraj, miasto);
  if (!ctx) return {};
  const { title, description } = buildCityMetadata(ctx.city, ctx.country);
  return { title, description };
}

const jumpLink =
  "rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0c1e3d] transition hover:border-[#E11D48]/40 hover:text-[#E11D48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 sm:text-sm";

export default async function MiastoPage({ params }: Props) {
  const { kraj, miasto } = await params;
  const ctx = getCity(kraj, miasto);
  if (!ctx) notFound();

  const { country, city } = ctx;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <nav className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-slate-600">
              <Link
                href="/lokalizacje"
                className="font-medium hover:text-[#0c1e3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
              >
                Lokalizacje
              </Link>
              <span className="text-slate-300">/</span>
              <Link
                href={`/lokalizacje/${country.slug}`}
                className="font-medium hover:text-[#0c1e3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
              >
                {country.name}
              </Link>
              <span className="text-slate-300">/</span>
              <span className="text-slate-900">{city.displayName}</span>
            </nav>

            <h1 className="mt-6 max-w-4xl font-sans text-3xl font-bold tracking-tight text-[#0c1e3d] sm:text-4xl lg:text-5xl">
              Szkolenia narciarskie Snow Riders — {city.displayName}
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-700">
              {country.name}
            </p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
              Jedna strona, pełna oferta: grupy dla dzieci na start i dla już
              jeżdżących, lekcje indywidualne dla dzieci i dorosłych oraz —
              gdy to możliwe — instruktor na wyłączność. Polscy instruktorzy{" "}
              <strong className="text-slate-800">SITN PZN</strong> z
              międzynarodowymi uprawnieniami.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              <a href="#dzieci-poczatkujacy" className={jumpLink}>
                Dzieci początkujące
              </a>
              <a href="#dzieci-jezdzacy" className={jumpLink}>
                Dzieci jeżdżące
              </a>
              <a href="#indywidualne" className={jumpLink}>
                Indywidualne
              </a>
              <a href="#instruktor-wylacznosc" className={jumpLink}>
                Instruktor VIP
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <CityTrainingSections
            cityName={city.displayName}
            countryName={country.name}
            exclusiveInstructorOffered={city.exclusiveInstructorOffered}
          />

          <div className="mt-12 rounded-2xl border border-slate-100 bg-[#0c1e3d] p-8 text-center text-white shadow-lg">
            <p className="text-lg font-semibold">
              Zapytaj o terminy w {city.displayName}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Potwierdzimy dostępność grup i instruktorów.
            </p>
            <Link
              href="/#kontakt"
              className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#E11D48] px-8 text-sm font-semibold text-white shadow-md transition hover:bg-[#c91940] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1e3d]"
            >
              Przejdź do kontaktu
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
