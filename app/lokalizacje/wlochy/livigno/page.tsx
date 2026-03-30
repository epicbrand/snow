import { LivignoCityPageClient } from "@/components/livigno/LivignoCityPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Polska szkoła narciarska Livigno | Snow Riders — wybór szkolenia",
  description:
    "Snow Riders w Livigno: dzieci jeżdżące i początkujące, lekcje indywidualne, instruktor na wyłączność. Polscy instruktorzy SITN PZN. Wybierz typ szkolenia, sprawdź terminy i zarezerwuj.",
};

export default function LivignoPage() {
  return <LivignoCityPageClient />;
}
