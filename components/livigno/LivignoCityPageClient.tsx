"use client";

import { BookingPanel } from "@/components/BookingPanel";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InfoSection } from "@/components/InfoSection";
import { ScheduleModal } from "@/components/ScheduleModal";
import { SkillScaleModal } from "@/components/SkillScaleModal";
import { TrainingDetails } from "@/components/TrainingDetails";
import { TrainingTabs } from "@/components/TrainingTabs";
import { LIVIGNO_TRAININGS } from "@/data/livigno-trainings";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

const trainings = LIVIGNO_TRAININGS;

const MEETING_POINTS = [
  {
    when: "Niedziela i poniedziałek",
    where: "wyciąg nr 17, San Rocco",
  },
  {
    when: "Wtorek–czwartek",
    where: "górna stacja gondoli Mottolino",
  },
  {
    when: "Piątek",
    where: "zawody narciarskie — ponownie San Rocco (wyciąg nr 17)",
  },
] as const;

const FAQ = [
  {
    q: "Czy mogę zapisać dziecko tylko na kilka dni?",
    a: "Grupy tygodniowe sprzedajemy w pakiecie niedziela–piątek. Lekcje indywidualne i VIP mają inną elastyczność — wybierz odpowiednią zakładkę powyżej.",
  },
  {
    q: "Jak wygląda podział na grupy?",
    a: "Dzieci są dzielone według wieku i poziomu. Po pierwszym dniu, w razie potrzeby, korygujemy skład, żeby tempo było bezpieczne i spójne.",
  },
  {
    q: "Czy instruktorzy mówią po polsku?",
    a: "Tak — zajęcia prowadzą polscy instruktorzy z licencjami SITN PZN i uprawnieniami międzynarodowymi.",
  },
  {
    q: "Czy lunch jest w cenie?",
    a: "W pakietach grupowych dziecięcych lunch nie jest wliczony; można dokupić opiekę podczas posiłku (orientacyjnie 18 EUR). Szczegóły w opisie wybranego szkolenia.",
  },
] as const;

const NAVY = "#0c1e3d";

export function LivignoCityPageClient() {
  const [activeId, setActiveId] = useState(trainings[0].id);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [skillOpen, setSkillOpen] = useState(false);

  const active = useMemo(
    () => trainings.find((t) => t.id === activeId) ?? trainings[0],
    [activeId],
  );

  const scrollToMeeting = useCallback(() => {
    document
      .getElementById("miejsce-rozpoczecia")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const scrollToChooser = useCallback(() => {
    document
      .getElementById("wybor-szkolenia")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const tabItems = trainings.map((t) => ({ id: t.id, label: t.tabLabel }));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <ScheduleModal
        isOpen={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        terms={active.terms}
        title={active.scheduleModalTitle}
      />
      <SkillScaleModal
        isOpen={skillOpen}
        onClose={() => setSkillOpen(false)}
        levels={active.skillLevels}
        intro={active.skillModalIntro}
      />

      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav className="text-sm text-slate-600">
            <Link
              href="/lokalizacje"
              className="font-medium hover:text-[#0c1e3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
            >
              Lokalizacje
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <Link
              href="/lokalizacje/wlochy"
              className="font-medium hover:text-[#0c1e3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
            >
              Włochy
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900">Livigno</span>
          </nav>

          <h1
            className="mt-6 max-w-3xl font-sans text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: NAVY }}
          >
            Polska szkoła narciarska w Livigno
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            Bezpieczeństwo i metodyka na pierwszym miejscu — uczą polscy
            instruktorzy z licencjami{" "}
            <strong className="text-slate-800">SITN PZN</strong> oraz
            uprawnieniami międzynarodowymi. Wybierz rodzaj szkolenia, zobacz cenę
            i terminy w panelu obok (na telefonie — pod tym wprowadzeniem).
          </p>
          <button
            type="button"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#E11D48] px-8 text-sm font-semibold text-white shadow-md shadow-[#E11D48]/25 transition hover:bg-[#c91940] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
            onClick={scrollToChooser}
          >
            Wybierz szkolenie
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
        <div className="order-1 lg:order-2 lg:col-span-4">
          <BookingPanel
            key={active.id}
            priceLabel={active.price}
            priceNote={active.priceNote}
            ctaLabel={active.ctaLabel}
            registerUrl={active.registerUrl}
            onOpenSchedule={() => setScheduleOpen(true)}
            onOpenSkillScale={() => setSkillOpen(true)}
            onScrollToMeeting={scrollToMeeting}
          />
        </div>

        <div className="order-2 mt-10 space-y-8 lg:order-1 lg:col-span-8 lg:mt-0 lg:space-y-10">
          <section
            id="wybor-szkolenia"
            className="scroll-mt-28 space-y-6"
            aria-label="Wybór szkolenia w Livigno"
          >
            <TrainingTabs
              tabs={tabItems}
              activeId={activeId}
              onChange={setActiveId}
              ariaLabel="Rodzaj szkolenia w Livigno"
            />
            <TrainingDetails training={active} />
          </section>

          <InfoSection
            id="miejsce-rozpoczecia"
            eyebrow="Zbiórka"
            title="Miejsce rozpoczęcia zajęć"
          >
            <ul className="space-y-4">
              {MEETING_POINTS.map((row) => (
                <li
                  key={row.when}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-[#0c1e3d]">
                    {row.when}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{row.where}</p>
                </li>
              ))}
            </ul>
            <div
              className="mt-6 flex aspect-[16/9] max-h-56 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-100 text-center text-sm text-slate-500"
              role="img"
              aria-label="Placeholder mapy okolicy miejsc startu"
            >
              Mini mapa (placeholder)
            </div>
          </InfoSection>

          <InfoSection eyebrow="Na stoku" title="Skipass">
            <p className="leading-relaxed">
              Karnety uczestnicy kupują we własnym zakresie. Jeśli wiek dziecka
              pozwala na darmowy skipass, należy odebrać go razem z karnetem
              rodzica. Można kupić skipass na miejscu — kasa przy stoku San
              Rocco (wyciąg nr 17b/17a).
            </p>
          </InfoSection>

          <InfoSection eyebrow="Sprzęt" title="Wypożyczalnia sprzętu">
            <p className="leading-relaxed">
              <strong className="text-slate-800">Snow Riders nie wypożycza sprzętu.</strong>{" "}
              Narty, buty i kask — własne lub z wypożyczalni w Livigno. Zalecamy
              kijki przy nauce prawidłowej techniki.
            </p>
          </InfoSection>

          <InfoSection eyebrow="Pobyt" title="Nocleg">
            <p className="leading-relaxed">
              Nie oferujemy noclegu. W Livigno dostępne są hotele i apartamenty
              — chętnie polecimy sprawdzone obiekty po kontakcie.
            </p>
          </InfoSection>

          <InfoSection eyebrow="Pytania" title="Najczęściej zadawane pytania">
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50/50">
              {FAQ.map((item) => (
                <div key={item.q} className="px-4 py-4 sm:px-5">
                  <h3 className="font-semibold text-[#0c1e3d]">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </InfoSection>
        </div>
      </div>

      <Footer />
    </div>
  );
}
