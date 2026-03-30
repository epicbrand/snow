import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const LOCATIONS = [
  {
    country: "Włochy",
    flag: "IT",
    places: [
      "Livigno",
      "Kronplatz",
      "Folgarida",
      "Madonna di Campiglio",
      "Colfosco (Sellaronda / Alta Badia)",
    ],
  },
  {
    country: "Austria",
    flag: "AT",
    places: ["Schladming", "Nassfeld"],
  },
  {
    country: "Szwajcaria",
    flag: "CH",
    places: ["Davos–Jakobshorn"],
  },
] as const;

const OFFER = [
  {
    title: "Szkolenia grupowe dzieci",
    description:
      "Małe grupy, przemyślany program i bezpieczeństwo od pierwszej jazdy. Nauka w atmosferze wsparcia i jasnych zasad.",
    tag: "6–14 lat",
  },
  {
    title: "Szkolenia indywidualne",
    description:
      "Tempo dopasowane do Ciebie: od pierwszych zakrętów po świadomą jazdę na stoku i poza trasą.",
    tag: "Dorośli / dzieci",
  },
  {
    title: "Kursy i szkolenia instruktorskie",
    description:
      "Przygotowanie do egzaminów i rozwoju kariery — z trenerami, którzy znają realia pracy za granicą.",
    tag: "ISIA / IVSI / CTT",
  },
] as const;

const WHY_US = [
  {
    title: "Ponad 15 lat na stoku",
    body: "Od 2009 roku prowadzimy szkolenia w renomowanych ośrodkach — wiemy, jak wygląda sezon od środka.",
  },
  {
    title: "30 000+ zadowolonych klientów",
    body: "Rodziny wracają do nas latami; stawiamy na relację, komunikację i przewidywalną jakość.",
  },
  {
    title: "Licencje A + B i międzynarodowe uprawnienia",
    body: "Zespół z licencjami SITN PZN oraz kwalifikacjami ISIA, IVSI i CTT — zgodnie z wymaganiami ośrodków.",
  },
  {
    title: "Polscy instruktorzy, jasne komunikaty",
    body: "Bezpieczeństwo i metodyka bez barier językowych — dla dzieci i dorosłych.",
  },
] as const;

const EVENTS = [
  {
    title: "Rozpoczęcie sezonu zimowego",
    date: "Grudzień 2025",
    place: "Livigno",
    note: "Pierwsze turnusy i konsultacje poziomów.",
  },
  {
    title: "Ferie zimowe — intensywne grupy",
    date: "Luty 2026",
    place: "Austria i Włochy",
    note: "Małe grupy dziecięce, szybka rekrutacja.",
  },
  {
    title: "Kurs instruktorski — moduł freeride",
    date: "Marzec 2026",
    place: "Davos–Jakobshorn",
    note: "Dla osób z ważnymi uprawnieniami — szczegóły po kontakcie.",
  },
] as const;

const FAQ = [
  {
    q: "Czy prowadzicie szkolenia tylko po polsku?",
    a: "Tak — to nasza przewaga: dzieci i dorośli uczą się z polskojęzycznymi instruktorami, którzy łatwo dogadują się z rodzicami i grupą hotelową.",
  },
  {
    q: "Jak wygląda podział grup dziecięcych?",
    a: "Grupy są małe. Weryfikujemy poziom na starcie i pilnujemy, by tempo i bezpieczeństwo były spójne dla całej grupy.",
  },
  {
    q: "Czy potrzebuję własnego sprzętu?",
    a: "Możesz przyjechać na własnym sprzęcie lub skorzystać z wypożyczalni w ośrodku — doradzimy przy doborze.",
  },
  {
    q: "Jak zarezerwować miejsce?",
    a: "Napisz lub zadzwoń — potwierdzimy lokalizację, termin i rodzaj szkolenia. Na stronie prototypowej rezerwacji jeszcze nie ma.",
  },
] as const;

const CONTACT = {
  email: "kontakt@snowriders.pl",
  phone: "+48 123 456 789",
} as const;

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#0c1e3d] sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{subtitle}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main>
        {/* 1 Hero */}
        <section className="relative overflow-hidden border-b border-slate-200/60 bg-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(220,38,38,0.12),transparent),linear-gradient(180deg,rgba(12,30,61,0.04),transparent)]" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                Bezpieczeństwo • jakość • zaufanie od 2009
              </p>
              <h1 className="mt-6 font-sans text-4xl font-bold tracking-tight text-[#0c1e3d] sm:text-5xl sm:leading-[1.1]">
                Polska szkoła narciarska w Austrii i we Włoszech
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
                Szkoła za granicą z polskimi instruktorami licencjonowanymi przez{" "}
                <span className="font-semibold text-slate-800">SITN PZN</span> —
                ze światowymi uprawnieniami{" "}
                <span className="font-semibold text-slate-800">
                  ISIA / IVSI / CTT
                </span>
                . Uczymy dzieci i dorosłych tak, by pierwsze zakręty były spokojne, a
                postęp — mierzalny.
              </p>
              <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <a
                  href="/lokalizacje"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#0c1e3d] px-8 text-base font-semibold text-white shadow-lg shadow-[#0c1e3d]/25 transition hover:bg-[#132f52]"
                >
                  Zobacz lokalizacje
                </a>
                <a
                  href="#oferta"
                  className="inline-flex h-12 items-center justify-center rounded-full border-2 border-[#0c1e3d]/15 bg-white px-8 text-base font-semibold text-[#0c1e3d] transition hover:border-red-600/40 hover:bg-slate-50"
                >
                  Sprawdź ofertę
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2 Lokalizacje */}
        <section
          id="lokalizacje"
          className="scroll-mt-28 border-b border-slate-200/60 bg-slate-50 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Gdzie jeździmy"
              title="Lokalizacje w trzech krajach"
              subtitle="Szybki wybór regionu — potwierdzimy dostępność terminów po kontakcie."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {LOCATIONS.map((loc) => (
                <article
                  key={loc.country}
                  className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/80 ring-1 ring-slate-100/80 transition hover:shadow-md hover:ring-slate-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-[#0c1e3d]">
                      {loc.country}
                    </h3>
                    <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold uppercase tracking-wide text-slate-600">
                      {loc.flag}
                    </span>
                  </div>
                  <ul className="mt-5 flex flex-col gap-2.5 text-sm text-slate-600">
                    {loc.places.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3 Oferta */}
        <section
          id="oferta"
          className="scroll-mt-28 border-b border-slate-200/60 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Oferta"
              title="Dopasowane szkolenia"
              subtitle="Od pierwszych kroków na śniegu po ścieżki instruktorskie — w jednym, spójnym standardzie Snow Riders."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {OFFER.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-6 shadow-sm shadow-slate-200/70 ring-1 ring-slate-100"
                >
                  <span className="w-fit rounded-full bg-[#0c1e3d] px-3 py-1 text-xs font-semibold text-white">
                    {item.tag}
                  </span>
                  <h3 className="text-xl font-bold text-[#0c1e3d]">
                    {item.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <a
                    href="#kontakt"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    Zapytaj o terminy
                    <span aria-hidden>→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Dlaczego */}
        <section className="border-b border-slate-200/60 bg-[#0c1e3d] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
                Dlaczego Snow Riders
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Zaufanie rodziców budujemy codziennie — na stoku i poza nim
              </h2>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {WHY_US.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/10 backdrop-blur-sm"
                >
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 Terminy / wydarzenia */}
        <section
          id="wydarzenia"
          className="scroll-mt-28 border-b border-slate-200/60 bg-slate-50 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Kalendarz"
              title="Najbliższe terminy i wydarzenia"
              subtitle="Przykładowe ramy sezonu — dokładne daty ustalamy indywidualnie."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {EVENTS.map((ev) => (
                <article
                  key={ev.title}
                  className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/80 ring-1 ring-slate-100"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                    {ev.date}
                  </p>
                  <h3 className="mt-3 text-lg font-bold text-[#0c1e3d]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-slate-700">
                    {ev.place}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {ev.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6 Instruktorzy */}
        <section
          id="instruktorzy"
          className="scroll-mt-28 border-b border-slate-200/60 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-8 shadow-sm shadow-slate-200/80 ring-1 ring-slate-100 sm:p-12 lg:flex lg:items-center lg:gap-12">
              <div className="flex-1">
                <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
                  Kadra
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0c1e3d] sm:text-4xl">
                  Instruktorzy, którzy łączą metodykę z empatią
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
                  Zespół sprawdzony w alpejskich ośrodkach: komunikujemy się po
                  polsku, trzymamy standardy bezpieczeństwa i wiemy, jak pracować z
                  dziećmi w grupie oraz z dorosłymi indywidualnie.
                </p>
                <a
                  href="#kontakt"
                  className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-red-600 px-8 text-base font-semibold text-white shadow-md shadow-red-600/25 transition hover:bg-red-700"
                >
                  Poznaj kadrę
                </a>
              </div>
              <div className="mt-10 flex flex-1 flex-wrap gap-3 lg:mt-0 lg:justify-end">
                {["SITN PZN", "ISIA", "IVSI", "CTT"].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-bold text-[#0c1e3d] shadow-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7 FAQ */}
        <section
          id="faq"
          className="scroll-mt-28 border-b border-slate-200/60 bg-slate-50 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="FAQ"
              title="Najczęstsze pytania"
              subtitle="Krótko i konkretnie — szczegóły dopasujemy do Twojej grupy i lokalizacji."
            />
            <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-100 bg-white shadow-sm shadow-slate-200/80 ring-1 ring-slate-100">
              {FAQ.map((item) => (
                <div key={item.q} className="px-5 py-5 sm:px-6">
                  <h3 className="font-bold text-[#0c1e3d]">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8 Kontakt */}
        <section
          id="kontakt"
          className="scroll-mt-28 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-100 bg-[#0c1e3d] p-8 text-white shadow-xl shadow-[#0c1e3d]/20 sm:p-12">
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Kontakt
                </h2>
                <p className="mt-4 text-slate-300">
                  Napisz lub zadzwoń — ustalimy lokalizację, poziom i termin szkolenia.
                </p>
                <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-12">
                  <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="mt-2 block text-lg font-semibold text-white underline-offset-4 hover:underline"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                  <div className="hidden h-12 w-px bg-white/20 sm:block" />
                  <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
                      Telefon
                    </p>
                    <a
                      href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                      className="mt-2 block text-lg font-semibold text-white underline-offset-4 hover:underline"
                    >
                      {CONTACT.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
