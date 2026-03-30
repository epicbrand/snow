import Link from "next/link";

type CityTrainingSectionsProps = {
  cityName: string;
  countryName: string;
  exclusiveInstructorOffered: boolean;
};

const card =
  "rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/60 ring-1 ring-slate-100 sm:p-8";
const h2 =
  "text-2xl font-bold tracking-tight text-[#0c1e3d] sm:text-3xl";
const lead = "mt-4 text-base leading-relaxed text-slate-600";
const cta =
  "mt-6 inline-flex items-center justify-center rounded-full bg-[#E11D48] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#E11D48]/25 transition hover:bg-[#c91940] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2";

export function CityTrainingSections({
  cityName,
  countryName,
  exclusiveInstructorOffered,
}: CityTrainingSectionsProps) {
  return (
    <div className="space-y-10">
      <section id="dzieci-poczatkujacy" className={`scroll-mt-28 ${card}`}>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#E11D48]">
          Grupy dziecięce
        </p>
        <h2 className={`mt-2 ${h2}`}>
          Szkolenia grupowe — dzieci początkujące
        </h2>
        <p className={lead}>
          W {cityName} prowadzimy małe grupy dla dzieci stawiających pierwsze
          kroki na śniegu. Nauka od podstaw: bezpieczeństwo, sprzęt, pierwsze
          zjazdy. Polscy instruktorzy z licencjami{" "}
          <strong className="text-slate-800">SITN PZN</strong> i uprawnieniami
          międzynarodowymi — bez presji, z jasnym planem dnia dostosowanym do
          wieku.
        </p>
        <Link href="/#kontakt" className={cta}>
          Zapytaj o terminy w {cityName}
        </Link>
      </section>

      <section id="dzieci-jezdzacy" className={`scroll-mt-28 ${card}`}>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#E11D48]">
          Grupy dziecięce
        </p>
        <h2 className={`mt-2 ${h2}`}>
          Szkolenia grupowe — dzieci już jeżdżące
        </h2>
        <p className={lead}>
          Dla dzieci, które hamują i skręcają samodzielnie — rozwijamy technikę,
          pewność na trasie i świadomość na stoku. Grupy dobieramy według
          poziomu, żeby tempo było równe. Turnusy w {cityName} ({countryName})
          prowadzimy w porozumieniu z rodzicami i ośrodkiem.
        </p>
        <Link href="/#kontakt" className={cta}>
          Zapytaj o grupy jeżdżących
        </Link>
      </section>

      <section id="indywidualne" className={`scroll-mt-28 ${card}`}>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#E11D48]">
          1:1 i małe grupy prywatne
        </p>
        <h2 className={`mt-2 ${h2}`}>
          Szkolenia indywidualne — dzieci i dorośli
        </h2>
        <p className={lead}>
          Godziny lub pakiety dopasowane do Ciebie lub dziecka: od poprawy
          podstaw po jazdę w bardziej wymagającym terenie. Ustalamy cel na
          pierwszej rozmowie — język polski, elastyczne godziny w ramach
          dostępności instruktorów w {cityName}.
        </p>
        <Link href="/#kontakt" className={cta}>
          Umów indywidualne lekcje
        </Link>
      </section>

      <section id="instruktor-wylacznosc" className={`scroll-mt-28 ${card}`}>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#E11D48]">
          VIP na stoku
        </p>
        <h2 className={`mt-2 ${h2}`}>Instruktor na wyłączność</h2>
        {exclusiveInstructorOffered ? (
          <>
            <p className={lead}>
              Cały dzień lub kilka dni z instruktorem tylko dla Twojej rodziny
              lub grupy — maksymalna elastyczność tras i tempa. W {cityName}{" "}
              oferujemy ten wariant w wybranych terminach sezonu; potwierdzamy
              dostępność po kontakcie.
            </p>
            <Link href="/#kontakt" className={cta}>
              Zapytaj o instruktora na wyłączność
            </Link>
          </>
        ) : (
          <>
            <p className={lead}>
              W tej lokalizacji instruktor na wyłączność bywa dostępny
              sezonowo — napisz, sprawdzimy kalendarz i damy znać, czy w
              wybranym terminie jest możliwość pełnej opieki VIP.
            </p>
            <Link href="/#kontakt" className={cta}>
              Zapytaj o dostępność
            </Link>
          </>
        )}
      </section>
    </div>
  );
}
