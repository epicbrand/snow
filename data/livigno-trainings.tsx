import type { SkillLevel } from "@/components/SkillScaleModal";
import type { ReactNode } from "react";

export type LivignoTraining = {
  id: string;
  tabLabel: string;
  name: string;
  price: string;
  lead: string;
  paragraphs: readonly [string, string, string];
  dlaKogo: string;
  organizacja: string;
  warunki: string;
  terms: readonly string[];
  skillLevels: readonly SkillLevel[];
  skillModalIntro: ReactNode;
  scheduleModalTitle: string;
  registerUrl: string;
  ctaLabel: string;
  priceNote: string;
};

export const SKILL_SCALE_FULL: readonly SkillLevel[] = [
  { level: "0", label: "Początkujący", description: "pierwsze kroki na śniegu" },
  {
    level: "1",
    label: "Jeżdżący podstawowo",
    description: "hamowanie, skręty na łagodnej trasie",
  },
  {
    level: "2",
    label: "Średniozaawansowany",
    description: "równy rytm, różne trasy",
  },
  {
    level: "3",
    label: "Zaawansowany",
    description: "pewna jazda, carving",
  },
];

export const LIVIGNO_TRAININGS: readonly LivignoTraining[] = [
  {
    id: "dzieci-jezdzace",
    tabLabel: "Dzieci jeżdżące",
    name: "Szkolenie grupowe — dzieci już jeżdżące (Livigno)",
    price: "2190 zł",
    lead: "Tygodniowy pakiet na stoku dla dzieci, które hamują i skręcają samodzielnie. Mała grupa, polska kadra, bezpieczeństwo na pierwszym miejscu.",
    paragraphs: [
      "Program buduje pewność w skrętach i na nieco trudniejszych fragmentach tras — zawsze w granicach komfortu grupy. Instruktorzy komunikują się po polsku i znają specyfikę livińskiego obszaru narciarskiego.",
      "Zajęcia prowadzimy w porze porannej i popołudniowej z przerwą na lunch (organizacja jak w sezonowym harmonogramie szkoły). Dobór grupy uwzględnia wiek i poziom z pierwszego dnia.",
      "Rodzice otrzymują krótkie informacje o postępach; na koniec tygodnia jest okazja do wspólnego zjazdu i podsumowania.",
    ],
    dlaKogo:
      "Dzieci 5–14 lat, które opanowały minimum poziom 1 w naszej skali (hamowanie i skręty). Maksymalnie 9 osób w grupie — skład dopasowujemy po pierwszym kontakcie na śniegu.",
    organizacja:
      "Turnus niedziela–piątek, zajęcia w blokach 10:00–15:30 z przerwą 12:30–13:30 (niedziela–czwartek). Piątek: zawody i zakończenie. Lunch w cenie nie jest wliczony — możliwość dokupienia opieki podczas posiłku (18 EUR).",
    warunki:
      "Rezerwacja po zaliczce i podpisaniu regulaminu szkoły. W razie rezygnacji obowiązują terminy z umowy. Skipass i sprzęt we własnym zakresie — patrz sekcje poniżej.",
    terms: ["5–10 stycznia", "12–17 stycznia", "19–24 stycznia"],
    skillLevels: SKILL_SCALE_FULL,
    skillModalIntro: (
      <>
        Ten turnus wymaga minimum poziomu <strong>1</strong> w poniższej skali.
      </>
    ),
    scheduleModalTitle: "Terminy — dzieci jeżdżące",
    registerUrl: "https://rezerwacje.snowriders.example/livigno-dzieci-jezdzace",
    ctaLabel: "Zapisz dziecko",
    priceNote: "Za uczestnika, pakiet tygodniowy",
  },
  {
    id: "dzieci-poczatkujacy",
    tabLabel: "Dzieci początkujące",
    name: "Szkolenie grupowe — dzieci od zera (Livigno)",
    price: "1990 zł",
    lead: "Pierwsze kroki na nartach w małej grupie: bezpieczeństwo, zabawa i cierpliwa nauka z polskim instruktorem licencjonowanym przez SITN PZN.",
    paragraphs: [
      "Zaczynamy od poznania sprzętu, padów i pierwszych zjazdów na łagodnym terenie. Tempo jest dostosowane do dzieci — bez pośpiechu, z dużą ilością pozytywnych wzmocnień.",
      "Program obejmuje podstawy prowadzenia nart, pierwsze hamowanie i proste skręty w bezpiecznym otoczeniu. Grupy są małe, żeby każdy maluch miał kontakt z instruktorem.",
      "Na koniec tygodnia dzieci pokazują rodzicom krótką „prezentację” postępów — to ważny moment budowania pewności siebie.",
    ],
    dlaKogo:
      "Dzieci 5–12 lat bez doświadczenia lub z bardzo krótkim stażem na śniegu. Grupy do 8 osób. Jeśli dziecko już pewnie jeździ, polecamy zakładkę „Dzieci jeżdżące”.",
    organizacja:
      "Te same ramy czasowe co w pozostałych grupach tygodniowych szkoły (bloki poranne i popołudniowe z przerwą). Szczegóły zbiórek w sekcji „Miejsce rozpoczęcia” na tej stronie.",
    warunki:
      "Zaliczka przy rezerwacji, podpisanie zgód i regulaminu. W razie choroby dziecka stosujemy zasady z umowy. Brak skipassu w cenie — rodzic organizuje odpowiedni karnet.",
    terms: ["5–10 stycznia", "12–17 stycznia", "26–31 stycznia"],
    skillLevels: SKILL_SCALE_FULL,
    skillModalIntro: (
      <>
        Poniższa skala pomaga dobrać grupę startową.{" "}
        <strong>Początkujący</strong> to poziom 0 — od niego zaczynamy w tej
        grupie.
      </>
    ),
    scheduleModalTitle: "Terminy — dzieci początkujące",
    registerUrl: "https://rezerwacje.snowriders.example/livigno-dzieci-poczatkujacy",
    ctaLabel: "Zapisz dziecko",
    priceNote: "Za uczestnika, pakiet tygodniowy",
  },
  {
    id: "indywidualne",
    tabLabel: "Szkolenie indywidualne",
    name: "Lekcje indywidualne — dzieci i dorośli (Livigno)",
    price: "od 320 zł",
    lead: "Godziny 1:1 lub krótkie pakiety dopasowane do Twoich celów: technika, pewność na stoku lub spokojny start po przerwie od nart.",
    paragraphs: [
      "Ustalamy poziom i cel na pierwszej rozmowie — możesz przyjść sam, z dzieckiem lub w parze (dopłata za drugą osobę wg cennika w formularzu).",
      "Instruktor prowadzi Cię po trasach odpowiadających Twoim umiejętnościom, z naciskiem na bezpieczeństwo i ekonomię ruchu.",
      "Terminy lekcji uzależnione od dostępności instruktorów w wybranym tygodniu — potwierdzamy slot po zgłoszeniu.",
    ],
    dlaKogo:
      "Dorośli i dzieci, które wolą pracę indywidualną lub mają specyficzny cel (np. powrót po kontuzji, jazda poza trasą tylko z doświadczonymi klientami po uzgodnieniu).",
    organizacja:
      "Spotkania typowo 2–3 godzinowe bloki; możliwość kilku dni z rzędu. Miejsce startu uzgadniamy mailowo po rezerwacji.",
    warunki:
      "Płatność zgodnie z wybranym pakietem w systemie rezerwacji. Odwołanie lekcji wg terminów w regulaminie. Skipass i sprzęt po stronie uczestnika.",
    terms: [
      "Styczeń — sloty co 2 dni",
      "Luty — pełna dostępność",
      "Marzec — weekendy + wybrane dni",
    ],
    skillLevels: SKILL_SCALE_FULL,
    skillModalIntro: (
      <>
        Skala poniżej pomaga opisać startowy poziom —{" "}
        <strong>nie musisz znać numeru</strong>, w formularzu możesz dopisać
        własnymi słowami.
      </>
    ),
    scheduleModalTitle: "Dostępność — lekcje indywidualne",
    registerUrl: "https://rezerwacje.snowriders.example/livigno-indywidualne",
    ctaLabel: "Umów lekcję",
    priceNote: "Orientacyjnie za blok 2 h — cena końcowa w formularzu",
  },
  {
    id: "vip",
    tabLabel: "Instruktor na wyłączność",
    name: "Instruktor na wyłączność — Livigno",
    price: "od 1890 zł",
    lead: "Cały dzień lub kilka dni z instruktorem tylko dla Twojej rodziny lub małej grupy. Maksymalna elastyczność tras, tempa i przerw.",
    paragraphs: [
      "To opcja dla osób, które cenią prywatność i szybkie decyzje na stoku — bez czekania na dynamikę dużej grupy.",
      "Program ustalamy indywidualnie: od rodzin z dziećmi na różnych poziomach po dorosłych narciarzy szukających intensywnej poprawy techniki.",
      "Dostępność ograniczona liczbą instruktorów uprawnionych do pracy w Livigno — rezerwacja z wyprzedzeniem.",
    ],
    dlaKogo:
      "Rodziny, grupy przyjaciół lub firmy (po wcześniejszej wycenie). Liczba osób i dni wpływa na cenę — szczegóły w zewnętrznym formularzu zgłoszeniowym.",
    organizacja:
      "Start i godziny elastyczne w ramach przepisów ośrodka i warunków pogodowych. Możliwość przerw na lunch w uzgodnionych punktach.",
    warunki:
      "Wymagana zaliczka i podpisanie umowy VIP. Anulowanie wg osobnych zapisów. Skipass dla wszystkich uczestników — osobno.",
    terms: [
      "Styczeń — 3 wolne terminy",
      "Luty — 5 wolnych terminów",
      "Marzec — zapytaj",
    ],
    skillLevels: SKILL_SCALE_FULL,
    skillModalIntro: (
      <>
        Przy VIP dopasowujemy poziom do każdego uczestnika — skala jest
        pomocnicza przy opisie grupy w formularzu.
      </>
    ),
    scheduleModalTitle: "Terminy — instruktor na wyłączność",
    registerUrl: "https://rezerwacje.snowriders.example/livigno-vip",
    ctaLabel: "Zapytaj o VIP",
    priceNote: "Za dzień pracy instruktora — wycena w formularzu",
  },
];
