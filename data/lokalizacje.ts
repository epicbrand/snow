/**
 * Jedno źródło prawdy dla URL-i SEO: hub → kraj → miasto.
 * Każde miasto = jedna strona z sekcjami typów szkoleń (bez osobnych URL-i na typ).
 */

export type CityDef = {
  slug: string;
  /** Etykieta w menu (Header) */
  menuLabel: string;
  /** Krótka nazwa w treści (H1, nagłówki) */
  displayName: string;
  /** Anchor linku w stopce — treść pod SEO (polski, naturalny) */
  footerAnchorText: string;
  /** Czy pokazywać pełną ofertę „instruktor na wyłączność”; inaczej blok „zapytaj o dostępność” */
  exclusiveInstructorOffered: boolean;
};

export type CountryDef = {
  slug: string;
  name: string;
  cities: CityDef[];
};

export const COUNTRIES: CountryDef[] = [
  {
    slug: "wlochy",
    name: "Włochy",
    cities: [
      {
        slug: "livigno",
        menuLabel: "Livigno",
        displayName: "Livigno",
        footerAnchorText: "Szkolenia narciarskie Livigno",
        exclusiveInstructorOffered: true,
      },
      {
        slug: "kronplatz",
        menuLabel: "Kronplatz",
        displayName: "Kronplatz",
        footerAnchorText: "Szkolenia narciarskie Kronplatz",
        exclusiveInstructorOffered: true,
      },
      {
        slug: "folgarida",
        menuLabel: "Folgarida",
        displayName: "Folgarida",
        footerAnchorText: "Szkolenia narciarskie Folgarida",
        exclusiveInstructorOffered: true,
      },
      {
        slug: "madonna-di-campiglio",
        menuLabel: "Madonna di Campiglio",
        displayName: "Madonna di Campiglio",
        footerAnchorText: "Szkolenia narciarskie Madonna di Campiglio",
        exclusiveInstructorOffered: true,
      },
      {
        slug: "alta-badia-colfosco",
        menuLabel: "Colfosco (Sellaronda / Alta Badia)",
        displayName: "Colfosco — Alta Badia",
        footerAnchorText: "Szkolenia narciarskie Alta Badia – Colfosco",
        exclusiveInstructorOffered: true,
      },
    ],
  },
  {
    slug: "austria",
    name: "Austria",
    cities: [
      {
        slug: "schladming",
        menuLabel: "Schladming",
        displayName: "Schladming",
        footerAnchorText: "Szkolenia narciarskie Schladming",
        exclusiveInstructorOffered: true,
      },
      {
        slug: "nassfeld",
        menuLabel: "Nassfeld",
        displayName: "Nassfeld",
        footerAnchorText: "Szkolenia narciarskie Nassfeld",
        exclusiveInstructorOffered: true,
      },
    ],
  },
  {
    slug: "szwajcaria",
    name: "Szwajcaria",
    cities: [
      {
        slug: "davos-jakobshorn",
        menuLabel: "Davos–Jakobshorn",
        displayName: "Davos–Jakobshorn",
        footerAnchorText: "Szkolenia narciarskie Davos – Jakobshorn",
        exclusiveInstructorOffered: true,
      },
    ],
  },
];

export function getCountry(slug: string): CountryDef | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

export function getCity(
  countrySlug: string,
  citySlug: string,
): { country: CountryDef; city: CityDef } | null {
  const country = getCountry(countrySlug);
  if (!country) return null;
  const city = country.cities.find((x) => x.slug === citySlug);
  if (!city) return null;
  return { country, city };
}

export function getAllCityParams(): { kraj: string; miasto: string }[] {
  return COUNTRIES.flatMap((c) =>
    c.cities
      .filter(
        (city) =>
          !(c.slug === "wlochy" && city.slug === "livigno"),
      )
      .map((city) => ({ kraj: c.slug, miasto: city.slug })),
  );
}

export function cityPath(countrySlug: string, citySlug: string) {
  return `/lokalizacje/${countrySlug}/${citySlug}`;
}

/** Bloki pod menu „Lokalizacje” (Header / mobile) */
export const NAV_LOCATION_BLOCKS = COUNTRIES.map((c) => ({
  country: c.name,
  items: c.cities.map((city) => ({
    label: city.menuLabel,
    href: cityPath(c.slug, city.slug),
  })),
}));

/** Stopka — anchor teksty pod SEO (inne niż krótkie etykiety w menu) */
export const FOOTER_LOCATION_BLOCKS = COUNTRIES.map((c) => ({
  country: c.name,
  items: c.cities.map((city) => ({
    href: cityPath(c.slug, city.slug),
    label: city.footerAnchorText,
  })),
}));

export function buildCityMetadata(city: CityDef, country: CountryDef) {
  const title = `Szkolenia narciarskie ${city.displayName} (${country.name}) | Snow Riders`;
  const description = `Polska szkoła narciarska Snow Riders w ${city.displayName}: szkolenia grupowe dla dzieci, jazda indywidualna i instruktor na wyłączność. Instruktorzy SITN PZN. Zapytaj o terminy.`;
  return { title, description };
}
